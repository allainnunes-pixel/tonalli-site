/* TONALLI — configuração de leads + analytics.
   Para ativar, preencher os dois valores abaixo:
   1) GA4_ID: o "G-XXXX" da propriedade GA4 de tonalli.com.br.
   2) LEADS_ENDPOINT: a URL /exec do Apps Script da planilha de leads.
   Enquanto estiverem vazios, nada é carregado nem enviado. */
window.TONALLI_CONFIG = {
  GA4_ID: "",
  LEADS_ENDPOINT: "https://script.google.com/macros/s/AKfycbz1oCmGsqYV0FAaRO4RwITET2SnWM6UbtIpNuyEBnUzgijjfEbRfXsRGXC3aEWVFryz_Q/exec"
};

(function () {
  var cfg = window.TONALLI_CONFIG;
  window.dataLayer = window.dataLayer || [];

  /* GA4: só carrega com ID válido; encaminha os eventos que o site
     já empurra no dataLayer (page_view, quiz_start, quiz_complete,
     lead_submit) para o gtag. */
  if (/^G-[A-Z0-9]+$/i.test(cfg.GA4_ID || "")) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.GA4_ID);
    document.head.appendChild(s);
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", cfg.GA4_ID, { send_page_view: false });
    var pushOriginal = window.dataLayer.push.bind(window.dataLayer);
    window.dataLayer.push = function () {
      for (var i = 0; i < arguments.length; i++) {
        var item = arguments[i];
        if (item && typeof item === "object" && item.event) {
          var params = {};
          for (var k in item) { if (k !== "event") params[k] = item[k]; }
          window.gtag("event", item.event, params);
        }
      }
      return pushOriginal.apply(null, arguments);
    };
  }

  /* Leads: envia o registro do quiz para a planilha (Apps Script).
     text/plain evita preflight de CORS; no-cors porque a resposta
     do Apps Script é opaca para o navegador. Sem endpoint válido
     ou sem aceite LGPD, não envia nada. */
  var jaEnviados = {};
  var T0 = Date.now();
  window.tonalliEnviarLead = function (lead) {
    var url = cfg.LEADS_ENDPOINT || "";
    if (!/^https:\/\/script\.google\.com\//.test(url)) return false;
    if (!lead || lead.consentimento_lgpd !== "sim") return false;
    var chave = [lead.email, lead.whatsapp, lead.timestamp].join("|");
    var assinatura = [lead.email, lead.whatsapp, lead.q1_descoberta, lead.q6_maior_valor].join("|");
    if (jaEnviados[assinatura]) return false;
    jaEnviados[assinatura] = chave;
    lead.t_ms = Date.now() - T0; /* tempo na página: o script descarta envio rápido demais (robô) */
    try {
      fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(lead),
        keepalive: true
      }).catch(function () {});
      return true;
    } catch (e) { return false; }
  };
})();
