import { NextRequest, NextResponse } from "next/server";
import {
  getLeadValueByInvestment,
  INVESTMENT_OPTIONS,
} from "@/data/landing-content";
import {
  appendLeadViaAppsScript,
  appendLeadViaGoogleSheetsApi,
  isGoogleSheetsApiConfigured,
  type LeadRecord,
} from "@/lib/google-sheets";
import { isValidBrazilianPhone, normalizePhoneDigits } from "@/lib/phone";

const ALLOWED_INVESTMENT_VALUES = new Set<string>(
  INVESTMENT_OPTIONS.map((opt) => opt.value),
);

// Proteção em memória contra envios duplicados consecutivos e spam em rajada
const recentSubmissionsByPhone = new Map<string, number>();
const rateLimitByIp = new Map<string, { count: number; resetAt: number }>();

const DUPLICATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutos
const IP_WINDOW_MS = 15 * 60 * 1000;
const IP_MAX_ATTEMPTS = 12;

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function cleanupOldEntries(now: number) {
  if (recentSubmissionsByPhone.size > 500) {
    for (const [key, ts] of recentSubmissionsByPhone.entries()) {
      if (now - ts > DUPLICATE_WINDOW_MS) recentSubmissionsByPhone.delete(key);
    }
  }
  if (rateLimitByIp.size > 500) {
    for (const [key, entry] of rateLimitByIp.entries()) {
      if (now > entry.resetAt) rateLimitByIp.delete(key);
    }
  }
}

async function sendMetaCapiLead(params: {
  eventId: string;
  eventSourceUrl: string;
  leadValue: number;
  clientIp: string;
  userAgent: string;
  fbp?: string;
  fbc?: string;
}) {
  // Otimiza campanhas exclusivamente para leads >= R$ 8 mil (value > 0)
  if (params.leadValue <= 0) return;

  const pixelId = process.env.META_PIXEL_ID?.trim() || "1588570222874753";
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();
  if (!pixelId || !accessToken) return;

  // Privacidade estrita: NÃO transmite dados pessoais (nome/telefone) nem informações de saúde.
  const userData: Record<string, string> = {};
  if (params.clientIp && params.clientIp !== "unknown") {
    userData.client_ip_address = params.clientIp;
  }
  if (params.userAgent) {
    userData.client_user_agent = params.userAgent;
  }
  if (params.fbp) userData.fbp = params.fbp;
  if (params.fbc) userData.fbc = params.fbc;

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: params.eventId,
        action_source: "website",
        event_source_url: params.eventSourceUrl,
        user_data: userData,
        custom_data: {
          content_name: "Programa Paciente Modelo",
          value: params.leadValue,
          currency: "BRL",
        },
      },
    ],
  };

  const testCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();
  if (testCode) {
    body.test_event_code = testCode;
  }

  try {
    const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(
      pixelId,
    )}/events?access_token=${encodeURIComponent(accessToken)}`;

    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Falha assíncrona na CAPI não invalida o cadastro confirmado
  }
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  cleanupOldEntries(now);

  const clientIp = getClientIp(request);

  let rawBody: Record<string, unknown>;
  try {
    rawBody = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Formato de solicitação inválido." },
      { status: 400 },
    );
  }

  // 1. Proteção anti-spam (honeypot)
  const honeypot =
    typeof rawBody.company_website === "string" ? rawBody.company_website.trim() : "";
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, message: "Solicitação recusada pela verificação de segurança." },
      { status: 400 },
    );
  }

  // 2. Rate limiting por IP
  const ipState = rateLimitByIp.get(clientIp);
  if (ipState && now < ipState.resetAt) {
    if (ipState.count >= IP_MAX_ATTEMPTS) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Muitas tentativas recentes a partir desta conexão. Aguarde alguns minutos e tente novamente.",
        },
        { status: 429 },
      );
    }
    ipState.count += 1;
  } else {
    rateLimitByIp.set(clientIp, { count: 1, resetAt: now + IP_WINDOW_MS });
  }

  // 3. Validação estrita dos campos obrigatórios
  const nome =
    typeof rawBody.nome === "string" ? rawBody.nome.trim().replace(/\s+/g, " ") : "";
  const whatsappRaw = typeof rawBody.whatsapp === "string" ? rawBody.whatsapp : "";
  const whatsappDigits = normalizePhoneDigits(whatsappRaw);
  const faixaInvestimento =
    typeof rawBody.faixa_investimento === "string"
      ? rawBody.faixa_investimento.trim()
      : "";

  const errors: Record<string, string> = {};

  const nameParts = nome.split(" ").filter((p) => p.length >= 2);
  if (nome.length < 4 || nameParts.length < 2 || nome.length > 140) {
    errors.nome = "Informe seu nome e sobrenome completos.";
  }

  if (!isValidBrazilianPhone(whatsappDigits)) {
    errors.whatsapp = "Informe um número de WhatsApp válido com DDD.";
  }

  if (!ALLOWED_INVESTMENT_VALUES.has(faixaInvestimento)) {
    errors.faixa_investimento = "Selecione uma faixa de investimento válida.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Verifique os campos destacados antes de continuar.",
        errors,
      },
      { status: 400 },
    );
  }

  // 4. Prevenção de cadastros duplicados no servidor
  const previousTs = recentSubmissionsByPhone.get(whatsappDigits);
  if (previousTs && now - previousTs < DUPLICATE_WINDOW_MS) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Já identificamos um cadastro recente para este WhatsApp. Nossa equipe já recebeu sua candidatura.",
      },
      { status: 409 },
    );
  }

  // 5. Verifica destinos configurados (Google Sheets Webhook / Google Sheets API / CRM Webhook)
  const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  const sheetsApiReady = isGoogleSheetsApiConfigured();
  const crmWebhookUrl = process.env.CRM_WEBHOOK_URL?.trim();

  if (!sheetsWebhookUrl && !sheetsApiReady && !crmWebhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "A conexão com a planilha do Google Sheets ainda não foi finalizada no servidor (configure GOOGLE_SHEETS_WEBHOOK_URL ou as credenciais da Google Sheets API em .env.local). Seus dados foram preservados.",
      },
      { status: 503 },
    );
  }

  const sanitizeStr = (val: unknown, maxLen = 250) =>
    typeof val === "string" ? val.trim().slice(0, maxLen) : "";

  const leadValue = getLeadValueByInvestment(faixaInvestimento);

  const leadPayload: LeadRecord = {
    nome,
    whatsapp: whatsappDigits,
    faixa_investimento: faixaInvestimento,
    value: leadValue,
    origem: sanitizeStr(rawBody.origem, 100) || "landing_page_paciente_modelo",
    utm_source: sanitizeStr(rawBody.utm_source, 150),
    utm_medium: sanitizeStr(rawBody.utm_medium, 150),
    utm_campaign: sanitizeStr(rawBody.utm_campaign, 150),
    utm_content: sanitizeStr(rawBody.utm_content, 150),
    utm_term: sanitizeStr(rawBody.utm_term, 150),
    campaign_id: sanitizeStr(rawBody.campaign_id, 120),
    adset_id: sanitizeStr(rawBody.adset_id, 120),
    ad_id: sanitizeStr(rawBody.ad_id, 120),
    fbclid: sanitizeStr(rawBody.fbclid, 200),
    gclid: sanitizeStr(rawBody.gclid, 200),
    landing_page: sanitizeStr(rawBody.landing_page, 500),
    data_cadastro: new Date().toISOString(),
  };

  try {
    const tasks: Promise<void>[] = [];

    if (sheetsApiReady) {
      tasks.push(appendLeadViaGoogleSheetsApi(leadPayload));
    }

    if (sheetsWebhookUrl) {
      tasks.push(appendLeadViaAppsScript(sheetsWebhookUrl, leadPayload));
    }

    if (crmWebhookUrl) {
      const webhookHeaders: Record<string, string> = {
        "Content-Type": "application/json",
      };
      const webhookSecret = process.env.CRM_WEBHOOK_SECRET?.trim();
      if (webhookSecret) {
        webhookHeaders["X-Bodincision-Webhook-Secret"] = webhookSecret;
      }

      tasks.push(
        fetch(crmWebhookUrl, {
          method: "POST",
          headers: webhookHeaders,
          body: JSON.stringify(leadPayload),
          signal: AbortSignal.timeout(10000),
        }).then((res) => {
          if (!res.ok) {
            throw new Error(`CRM webhook error: HTTP ${res.status}`);
          }
        }),
      );
    }

    await Promise.all(tasks);
    recentSubmissionsByPhone.set(whatsappDigits, now);

    // Dispara CAPI deduplicada com o mesmo event_id e value somente se leadValue > 0
    const eventId = sanitizeStr(rawBody.event_id, 100);
    if (eventId) {
      await sendMetaCapiLead({
        eventId,
        eventSourceUrl: leadPayload.landing_page || request.url,
        leadValue,
        clientIp,
        userAgent: request.headers.get("user-agent") || "",
        fbp: sanitizeStr(rawBody.fbp, 150) || undefined,
        fbc: sanitizeStr(rawBody.fbc, 150) || undefined,
      });
    }

    return NextResponse.json(
      { ok: true, message: "Candidatura registrada com sucesso." },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Não foi possível registrar sua candidatura na planilha no momento. Seus dados foram preservados; tente novamente em instantes.",
      },
      { status: 502 },
    );
  }
}
