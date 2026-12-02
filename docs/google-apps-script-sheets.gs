/**
 * Google Apps Script para conectar a landing page Bodyincision diretamente à planilha:
 * https://docs.google.com/spreadsheets/d/1cxPOe99E8lmpMegcVpT3Ys9KApe_YPaJoDwHSl50wYo/edit
 *
 * Como ativar:
 * 1. Cole todo este código no editor do Apps Script e salve (Ctrl + S).
 * 2. No menu superior do editor, selecione "testarPlanilha" (ao lado de Depuração)
 *    e clique em "Executar" para autorizar o acesso à planilha.
 * 3. Depois, clique em: Implantar > Gerenciar implantações > Editar (lápis)
 *    (ou Implantar > Nova implantação > Tipo: App da Web):
 *    - Versão: Nova versão
 *    - Executar como: Eu (sua conta Google)
 *    - Quem pode acessar: Qualquer pessoa
 * 4. Se for gerada uma nova URL (/exec), copie e me envie.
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

function appendLeadRow_(payload) {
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
}

function testarPlanilha() {
  appendLeadRow_({
    data_cadastro: new Date().toISOString(),
    nome: "Teste Autorizacao Apps Script",
    whatsapp: "11999999999",
    faixa_investimento: "De R$ 8 mil a R$ 12 mil",
    consentimento_contato: true,
    origem: "teste_editor_apps_script",
  });
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: "Bodyincision Sheets Webhook" })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const raw =
      e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const payload = JSON.parse(raw);
    appendLeadRow_(payload);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    Logger.log(err);
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
