/**
 * Google Apps Script para conectar a landing page Bodyincision diretamente à planilha:
 * https://docs.google.com/spreadsheets/d/1cxPOe99E8lmpMegcVpT3Ys9KApe_YPaJoDwHSl50wYo/edit
 *
 * Como atualizar:
 * 1. Cole todo este código no editor do Apps Script e salve (Ctrl + S).
 * 2. Se já tinha colunas antigas na aba "Leads", limpe as linhas antigas da aba para
 *    que o novo cabeçalho de 17 colunas seja criado automaticamente na linha 1.
 * 3. Clique em: Implantar > Gerenciar implantações > Editar (lápis)
 *    - Versão: Nova versão
 *    - Executar como: Eu
 *    - Quem pode acessar: Qualquer pessoa
 *    - Clique em Implantar.
 */

const SPREADSHEET_ID = "1cxPOe99E8lmpMegcVpT3Ys9KApe_YPaJoDwHSl50wYo";
const SHEET_NAME = "Leads";

const HEADERS = [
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
];

function resolveLeadValue_(payload) {
  if (typeof payload.value === "number") return payload.value;
  const faixa = String(payload.faixa_investimento || "");
  if (faixa === "Acima de R$ 12 mil") return 3000;
  if (faixa === "De R$ 8 mil a R$ 12 mil") return 1000;
  return 0;
}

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
    resolveLeadValue_(payload),
    payload.origem || "",
    payload.utm_source || "",
    payload.utm_medium || "",
    payload.utm_campaign || "",
    payload.utm_content || "",
    payload.utm_term || "",
    payload.campaign_id || "",
    payload.adset_id || "",
    payload.ad_id || "",
    payload.fbclid || "",
    payload.gclid || "",
    payload.landing_page || "",
  ]);
}

function testarPlanilha() {
  appendLeadRow_({
    data_cadastro: new Date().toISOString(),
    nome: "Teste Atualizado Bodyincision",
    whatsapp: "11999999999",
    faixa_investimento: "Acima de R$ 12 mil",
    value: 3000,
    origem: "teste_editor_apps_script",
    utm_source: "meta",
    campaign_id: "120210000000001",
    adset_id: "120210000000002",
    ad_id: "120210000000003",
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
