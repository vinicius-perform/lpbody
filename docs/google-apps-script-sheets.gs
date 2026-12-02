/**
 * Google Apps Script para conectar a landing page Bodyincision diretamente à planilha:
 * https://docs.google.com/spreadsheets/d/1cxPOe99E8lmpMegcVpT3Ys9KApe_YPaJoDwHSl50wYo/edit
 *
 * Como ativar (leva ~1 minuto):
 * 1. Abra a planilha acima e clique em: Extensões > Apps Script.
 * 2. Cole todo este código no editor (substituindo o conteúdo padrão) e salve.
 * 3. Clique em: Implantar > Nova implantação > Tipo: App da Web.
 *    - Executar como: Eu (sua conta Google)
 *    - Quem pode acessar: Qualquer pessoa
 * 4. Copie a URL gerada (/exec) e adicione no arquivo .env.local (e na Vercel):
 *    GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 */

const SPREADSHEET_ID = "1cxPOe99E8lmpMegcVpT3Ys9KApe_YPaJoDwHSl50wYo";
const SHEET_NAME = "Leads";

const HEADERS = [
  "data_cadastro",
  "nome",
  "whatsapp",
  "faixa_investimento",
  "consentimento_contato",
  "origem",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
  "landing_page",
];

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: "Bodyincision Sheets Webhook" })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }

    sheet.appendRow([
      payload.data_cadastro || new Date().toISOString(),
      payload.nome || "",
      payload.whatsapp || "",
      payload.faixa_investimento || "",
      payload.consentimento_contato ? "Sim" : "Não",
      payload.origem || "",
      payload.utm_source || "",
      payload.utm_medium || "",
      payload.utm_campaign || "",
      payload.utm_content || "",
      payload.utm_term || "",
      payload.fbclid || "",
      payload.gclid || "",
      payload.landing_page || "",
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
