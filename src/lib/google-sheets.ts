import { createSign } from "node:crypto";

export const DEFAULT_SPREADSHEET_ID =
  "1cxPOe99E8lmpMegcVpT3Ys9KApe_YPaJoDwHSl50wYo";

export interface LeadRecord {
  nome: string;
  whatsapp: string;
  faixa_investimento: string;
  value: number;
  origem: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  campaign_id: string;
  adset_id: string;
  ad_id: string;
  fbclid: string;
  gclid: string;
  landing_page: string;
  data_cadastro: string;
}

export const SHEET_HEADERS = [
  "data_cadastro",
  "nome",
  "whatsapp",
  "faixa_investimento",
  "value",
  "origem",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "campaign_id",
  "adset_id",
  "ad_id",
  "fbclid",
  "gclid",
  "landing_page",
] as const;

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function getGoogleAccessToken(
  clientEmail: string,
  privateKeyRaw: string,
): Promise<string> {
  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);

  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    }),
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  signer.end();
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${unsignedJwt}.${signature}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!tokenRes.ok) {
    throw new Error(`Google OAuth error: HTTP ${tokenRes.status}`);
  }

  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) {
    throw new Error("Google OAuth token missing access_token");
  }
  return tokenData.access_token;
}

export function isGoogleSheetsApiConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() &&
      process.env.GOOGLE_PRIVATE_KEY?.trim(),
  );
}

export async function appendLeadViaGoogleSheetsApi(lead: LeadRecord): Promise<void> {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.trim();
  if (!clientEmail || !privateKey) {
    throw new Error("Google Service Account não configurada.");
  }

  const spreadsheetId =
    process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim() || DEFAULT_SPREADSHEET_ID;
  const accessToken = await getGoogleAccessToken(clientEmail, privateKey);

  let sheetName = process.env.GOOGLE_SHEETS_SHEET_NAME?.trim() || "";
  if (!sheetName) {
    const metaRes = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
        spreadsheetId,
      )}?fields=sheets.properties.title`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (metaRes.ok) {
      const metaJson = (await metaRes.json()) as {
        sheets?: Array<{ properties?: { title?: string } }>;
      };
      const titles = (metaJson.sheets ?? [])
        .map((s) => s.properties?.title)
        .filter((t): t is string => Boolean(t));
      sheetName =
        titles.find((t) => t.toLowerCase() === "leads") || titles[0] || "Leads";
    } else {
      sheetName = "Leads";
    }
  }

  const headerRange = `${sheetName}!A1:Q1`;
  const checkRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId,
    )}/values/${encodeURIComponent(headerRange)}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(8000),
    },
  );

  if (checkRes.ok) {
    const checkJson = (await checkRes.json()) as { values?: string[][] };
    if (!checkJson.values || checkJson.values.length === 0) {
      await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
          spreadsheetId,
        )}/values/${encodeURIComponent(headerRange)}?valueInputOption=USER_ENTERED`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ values: [[...SHEET_HEADERS]] }),
          signal: AbortSignal.timeout(8000),
        },
      );
    }
  }

  const appendRange = `${sheetName}!A:Q`;
  const rowValues = [
    lead.data_cadastro,
    lead.nome,
    lead.whatsapp,
    lead.faixa_investimento,
    lead.value,
    lead.origem,
    lead.utm_source,
    lead.utm_medium,
    lead.utm_campaign,
    lead.utm_content,
    lead.utm_term,
    lead.campaign_id,
    lead.adset_id,
    lead.ad_id,
    lead.fbclid,
    lead.gclid,
    lead.landing_page,
  ];

  const appendRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      spreadsheetId,
    )}/values/${encodeURIComponent(
      appendRange,
    )}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: [rowValues] }),
      signal: AbortSignal.timeout(10000),
    },
  );

  if (!appendRes.ok) {
    throw new Error(`Google Sheets append error: HTTP ${appendRes.status}`);
  }
}

export async function appendLeadViaAppsScript(
  webhookUrl: string,
  lead: LeadRecord,
): Promise<void> {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
    redirect: "follow",
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`Apps Script webhook error: HTTP ${response.status}`);
  }

  const text = await response.text();
  try {
    const parsed = JSON.parse(text) as { ok?: boolean; error?: string };
    if (parsed.ok !== true) {
      throw new Error(parsed.error || "Apps Script returned ok !== true");
    }
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new Error(
        "Resposta inesperada do Google Apps Script (verifique se a implantação está publicada para 'Qualquer pessoa').",
      );
    }
    throw err;
  }
}
