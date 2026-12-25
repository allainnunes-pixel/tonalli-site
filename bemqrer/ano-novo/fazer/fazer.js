/* BemQRer, montar o proprio cartao de Ano Novo. Nada do que se escreve aqui sai do aparelho: o cartao inteiro vira um link, com as regras do ../dados.js */
(function () {
'use strict';
var d = document, raiz = d.documentElement; if (raiz.classList.contains('acabou')) return;
var $ = function (i) { return d.getElementById(i); }, f = $('f'), CAMPOS = ['para', 'recado', 'de'], luzes = [], tentou = false, pronto = false, link = '', espera = 0, i,
    /* o link sai com o endereco por onde a pessoa entrou */
    site = /^http/.test(location.protocol) ? new URL('../../', location.href).href : BEMQRER.endereco;

for (i = 0; i < 12; i++) (function (t) {
  var e = d.createElement('i'), y = 2 * (1 - t) * (1 - t) + 220 * t * (1 - t) + 4 * t * t;
  e.style.cssText = '--x:' + (t * 100).toFixed(1) + '%;--y:' + y.toFixed(1) + '%;--r:' + ((luzes.length * 37 % 11) - 5) + 'deg'; e.innerHTML = '<svg><use href="#lampada"/></svg>'; $('varal').appendChild(e); luzes.push(e);
})((i + .5) / 12);

function cartao() { return { para: f.para.value, recado: f.recado.value, de: f.de.value, musica: f.musica.value }; }
function erra(c) { return Cartao.problema(c, f[c].value); }
function olha() {
  var o = cartao(), n = Cartao.conta(o.recado), acesas;
  CAMPOS.forEach(function (c) {
    /* quem ainda nao tentou montar so ouve reclamacao do que ja escreveu */
    var p = tentou || Cartao.conta(o[c]) ? erra(c) : '', a = $('e-' + c); if (a.textContent !== p) a.textContent = p; f[c].setAttribute('aria-invalid', String(!!p));
  });
  $('n-recado').textContent = n ? n + ' de ' + Cartao.ATE.recado : 'até ' + Cartao.ATE.recado + ' letras';
  f.recado.style.height = 'auto'; f.recado.style.height = f.recado.scrollHeight + 'px';
  var m = Cartao.musica(o.musica); $('ouvir').href = 'https://www.youtube.com/watch?v=' + m.id; $('ouvir').setAttribute('aria-label', 'Ouvir ' + m.nome + ' no YouTube, em outra aba');
  acesas = pronto ? 12 : (erra('para') ? 0 : 3) + (erra('recado') ? 0 : Math.min(6, Math.ceil(n / 12))) + (erra('de') ? 0 : 3);
  luzes.forEach(function (e, k) { e.classList.toggle('on', k < acesas); }); $('monta').style.setProperty('--n', (acesas / 12).toFixed(2));
  try { sessionStorage.setItem(Cartao.GAVETA, JSON.stringify([o, pronto])); } catch (e) {}
}
/* poe o link nos botoes. Depois de montado, cada letra trocada na folha refaz o link */
function liga() {
  var ok = !CAMPOS.some(erra), o; pronto = pronto && ok; $('pronto').hidden = !pronto; if (!pronto) return;
  o = cartao(); link = Cartao.endereco(site, o); o = Cartao.le(Cartao.escreve(o)); $('nome').textContent = o.para;
  $('ver').href = '../index.html?c#' + Cartao.escreve(o); $('na-mao').hidden = true; $('feito').textContent = '';
  $('zap').href = 'https://wa.me/?text=' + encodeURIComponent(o.para + ', tem um cartão de Ano Novo aqui pra você. Abre com som.\n\n' + link);
}
f.addEventListener('submit', function (e) {
  e.preventDefault(); tentou = true; var ruim = CAMPOS.filter(erra)[0]; pronto = !ruim; liga(); olha();
  if (ruim) return f[ruim].focus();
  $('t-pronto').focus({ preventScroll: true }); $('pronto').scrollIntoView({ behavior: raiz.classList.contains('calmo') ? 'auto' : 'smooth', block: 'start' });
});
f.addEventListener('input', function () { liga(); olha(); });
/* no nome, o "ir" do teclado leva para o recado */
f.para.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); f.recado.focus(); } });

function avisa(t) { $('feito').textContent = t; clearTimeout(espera); espera = setTimeout(function () { $('feito').textContent = ''; }, 5000); }
function naMao() { $('feito').textContent = 'Não deu pra copiar sozinho. Segura o dedo no link e copia:'; $('na-mao').textContent = link; $('na-mao').hidden = false; }
function antigo() { var a = d.createElement('textarea'), ok = false; a.value = link; a.style.cssText = 'position:fixed;top:0;opacity:0'; d.body.appendChild(a); a.select(); try { ok = d.execCommand('copy'); } catch (e) {} a.remove(); $('copiar').focus({ preventScroll: true }); ok ? avisa('Link copiado.') : naMao(); }
$('copiar').onclick = function () { navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(link).then(function () { avisa('Link copiado.'); }, antigo) : antigo(); };

/* quem foi ver como ficou e voltou acha a folha como deixou. Fica so nesta aba, e some quando ela fecha */
Cartao.enche(f.musica);
try { var v = JSON.parse(sessionStorage.getItem(Cartao.GAVETA)); if (v) { CAMPOS.concat('musica').forEach(function (c) { if (v[0][c]) f[c].value = v[0][c]; }); pronto = tentou = v[1]; } } catch (e) {}
if (!Cartao.musica(f.musica.value)) f.musica.value = Cartao.EXEMPLO.musica;
liga(); olha(); if (d.fonts) d.fonts.ready.then(olha);
})();
