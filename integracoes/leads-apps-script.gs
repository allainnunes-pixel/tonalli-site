/**
 * TONALLI — recebe os leads do quiz Multiverso Fiscal (tonalli.com.br)
 * e grava na planilha "TONALLI — Leads do Quiz Multiverso" (aba Leads),
 * avisando por e-mail a cada lead novo.
 *
 * Como publicar: ver LEIA-ME-ativacao.md nesta mesma pasta.
 */
var PLANILHA_ID = "1xrfaC7IBwSGruBMyr4-lw8SvOuQZMsCe9vJBk9diGRQ";
var ABA = "Leads";
var EMAIL_AVISO = "allainduarte.tonalli@gmail.com";

function doGet() {
  return resposta_({ ok: true, servico: "tonalli-leads" });
}

function doPost(e) {
  try {
    var lead = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (lead.consentimento_lgpd !== "sim") return resposta_({ ok: false, erro: "sem aceite LGPD" });
    if (!lead.nome && !lead.email && !lead.whatsapp) return resposta_({ ok: false, erro: "sem contato" });

    var comOutro = function (resposta, outro) {
      var txt = String(resposta || "");
      if (outro) txt += (txt ? " | " : "") + "Outro: " + outro;
      return txt;
    };
    var origem = [lead.origem, lead.utm_source, lead.utm_medium, lead.utm_campaign]
      .filter(function (v) { return v; }).join(" · ");
    if (lead.referrer) origem += (origem ? " · " : "") + lead.referrer;
    var concorre = lead.nome && lead.empresa && lead.whatsapp && lead.email ? "Sim" : "Não (contato incompleto)";

    var linha = [
      lead.timestamp || new Date().toISOString(),          // Data/hora
      lead.nome || "",                                     // Nome
      lead.empresa || "",                                  // Empresa
      lead.whatsapp || "",                                 // WhatsApp
      lead.email || "",                                    // E-mail
      comOutro(lead.q1_descoberta, lead.q1_outro),         // Descobre rejeição
      comOutro(lead.q2_tempo_prefeitura, lead.q2_outro),   // Tempo perdido
      comOutro(lead.q3_maior_dor, lead.q3_outro),          // Maior dor
      comOutro(lead.q4_preparo_reforma, lead.q4_outro),    // Preparo Reforma
      comOutro(lead.q5_volume_notas, lead.q5_outro),       // Volume notas/mês
      comOutro(lead.q6_maior_valor, lead.q6_outro),        // O que agregaria
      lead.opiniao_final || "",                            // Outros/opinião
      origem,                                              // Origem/UTM
      "Sim" + (lead.consentimento_em ? " em " + lead.consentimento_em : ""), // Aceite LGPD
      (lead.diagnostico || "") + (lead.prioridade ? " (prioridade: " + lead.prioridade + ")" : ""), // Diagnóstico
      concorre,                                            // Prêmio
      "Novo",                                              // Status contato
      ""                                                   // Observações
    ];

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      SpreadsheetApp.openById(PLANILHA_ID).getSheetByName(ABA).appendRow(linha);
    } finally {
      lock.releaseLock();
    }

    MailApp.sendEmail({
      to: EMAIL_AVISO,
      subject: "Novo lead do quiz TONALLI — " + (lead.nome || "sem nome") + (lead.empresa ? " (" + lead.empresa + ")" : ""),
      body: "Nome: " + (lead.nome || "-") + "\nEmpresa: " + (lead.empresa || "-") +
        "\nWhatsApp: " + (lead.whatsapp || "-") + "\nE-mail: " + (lead.email || "-") +
        "\nOrigem: " + (origem || "-") + "\nDiagnóstico: " + (lead.diagnostico || "-") +
        "\n\nPlanilha: https://docs.google.com/spreadsheets/d/" + PLANILHA_ID + "/edit"
    });

    return resposta_({ ok: true });
  } catch (err) {
    return resposta_({ ok: false, erro: String(err) });
  }
}

function resposta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
