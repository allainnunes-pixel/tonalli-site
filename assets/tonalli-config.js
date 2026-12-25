/* TONALLI — configuração de leads + analytics.
   Para ativar, preencher os dois valores abaixo:
   1) GA4_ID: o "G-XXXX" da propriedade GA4 de tonalli.com.br.
   2) LEADS_ENDPOINT: a URL /exec do Apps Script da planilha de leads.
   3) TURNSTILE_SITEKEY (opcional): chave pública do Cloudflare Turnstile.
      Com ela, cada lead leva um token anti-robô que o Apps Script confere.
   Enquanto estiverem vazios, nada é carregado nem enviado. */
window.TONALLI_CONFIG = {
  GA4_ID: "",
  TURNSTILE_SITEKEY: "0x4AAAAAAGsxyVdAr4J_E4j5",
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
    var enviar = function () {
      try {
        fetch(url, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(lead),
          keepalive: true
        }).catch(function () {});
      } catch (e) {}
    };
    if (!turnstileLigado) { enviar(); return true; }
    pedirToken(function (tok) { lead.cf_token = tok || ""; enviar(); });
    return true;
  };

  /* Turnstile (Cloudflare, grátis): só aparece se o Cloudflare desconfiar
     (appearance "interaction-only"). O token vale uma vez; depois de usado,
     o widget é reiniciado. */
  var turnstileLigado = /^0x[A-Za-z0-9_-]+$/.test(cfg.TURNSTILE_SITEKEY || "");
  var widgetId = null, tokenAtual = "", esperando = [];
  function entregar(tok) {
    var fila = esperando; esperando = [];
    fila.forEach(function (f) { f(tok); });
  }
  function pedirToken(cb) {
    if (tokenAtual) { var t = tokenAtual; tokenAtual = ""; cb(t); if (window.turnstile && widgetId !== null) turnstile.reset(widgetId); return; }
    esperando.push(function (tok) { tokenAtual = ""; cb(tok); if (window.turnstile && widgetId !== null) turnstile.reset(widgetId); });
    setTimeout(function () { if (esperando.length) entregar(""); }, 8000);
  }
  if (turnstileLigado) {
    window.tonalliTurnstilePronto = function () {
      var box = document.createElement("div");
      box.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:9999";
      document.body.appendChild(box);
      widgetId = turnstile.render(box, {
        sitekey: cfg.TURNSTILE_SITEKEY,
        appearance: "interaction-only",
        callback: function (tok) { tokenAtual = tok; if (esperando.length) { tokenAtual = ""; entregar(tok); } },
        "expired-callback": function () { tokenAtual = ""; }
      });
    };
    var ts = document.createElement("script");
    ts.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=tonalliTurnstilePronto&render=explicit";
    ts.async = true; ts.defer = true;
    (document.head || document.documentElement).appendChild(ts);
  }
})();
