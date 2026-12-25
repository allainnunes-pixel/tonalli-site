/* BemQRer, cartao de Ano Novo: doze luzes, doze minutos, meia-noite. Usa o BQ do base.js e o Cartao do dados.js */
(function () {
'use strict';
/* depois do ultimo dia do aviso o cartao continua abrindo, mas ja nao da para pedir outro de graca */
var F = window.BEMQRER || {}, ate = (F.anoNovo || {}).ligado && new Date(F.anoNovo.ate + 'T23:59:59-03:00'), mandar = document.getElementById('mandar');
if (!(ate > new Date())) { mandar.textContent = 'Conhecer o BemQRer'; mandar.href = '../index.html'; }
if (!Cartao.atual) return;

var $ = BQ.$, raiz = BQ.raiz, palco = $('virada'), dica = $('dica'), relogio = $('hora'), folha = $('folha'), luzes = [], reflexos = [], casas = [], acesas = 0, NS = 'http://www.w3.org/2000/svg',
/* feriados conferidos no calendario de 2027 */
MESES = [['jan', 'Janeiro', 'Chinelo no pé.'], ['fev', 'Fevereiro', 'Carnaval é dia 9.'], ['mar', 'Março', 'Agora o ano começa.'], ['abr', 'Abril', 'Ovo de Páscoa pela metade do preço.'], ['mai', 'Maio', 'O primeiro friozinho.'], ['jun', 'Junho', 'Bandeirinha e milho cozido.'],
  ['jul', 'Julho', 'Cobertor no sofá.'], ['ago', 'Agosto', 'Aquele mês que não acaba.'], ['set', 'Setembro', 'O dia 7 cai na terça. Dá pra emendar.'], ['out', 'Outubro', 'Já tem panetone no mercado.'], ['nov', 'Novembro', 'O dia 15 cai na segunda.'], ['dez', 'Dezembro', 'A uva-passa volta.']],
/* cada fio: altura das duas pontas e a barriga, em % da altura dele */
FIOS = [[2, 15, 62], [15, 2, 64]], NOTAS = [392, 440, 494, 523, 587, 659, 698, 784, 880, 988, 1047, 1175];

function hora(t) {
  var antes = relogio.textContent; relogio.textContent = '';
  t.split('').forEach(function (c, i) { var e = document.createElement(c === ':' ? 'i' : 'b'); e.textContent = c; if (antes[i] !== c) e.className = 'muda'; relogio.appendChild(e); });
}
function monta() {
  var sorte = BQ.sorte(2027), orla = $('orla');
  FIOS.forEach(function (f, n) {
    var c = document.createElement('div'), k;
    c.className = 'corda'; c.innerHTML = '<svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ' + f[0] + 'Q300 ' + f[2] + ' 600 ' + f[1] + '"/></svg>';
    for (k = 0; k < 6; k++) (function (i, t) {
      var b = document.createElement('button'), y = (1 - t) * (1 - t) * f[0] + 2 * t * (1 - t) * f[2] + t * t * f[1], r = document.createElement('i'), g = document.createElementNS(NS, 'g'), j, o, x;
      b.type = 'button'; b.className = 'lamp'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', MESES[i][1]);
      b.style.cssText = '--x:' + (t * 100).toFixed(1) + '%;--y:' + y.toFixed(1) + '%;--r:' + (sorte() * 10 - 5).toFixed(1) + 'deg';
      b.innerHTML = '<svg aria-hidden="true"><use href="#lampada"/></svg><span aria-hidden="true">' + MESES[i][0] + '</span>'; b.onclick = function () { acende(i); }; c.appendChild(b); luzes[i] = b;
      /* cada luz tem um brilho na agua e umas janelas la na outra ponta da praia */
      r.style.cssText = '--x:' + ((i + .5) / 12 * 100 + sorte() * 4 - 2).toFixed(1) + '%;--h:' + (46 + sorte() * 50).toFixed(0) + '%;--a:' + (-sorte() * 3).toFixed(1) + 's'; $('brilhos').appendChild(r); reflexos[i] = r;
      for (j = 0; j < 7; j++) { o = document.createElementNS(NS, 'circle'); x = sorte() < .5 ? 20 + sorte() * 330 : 850 + sorte() * 330; o.setAttribute('cx', x.toFixed(0)); o.setAttribute('cy', (x < 600 ? 88 - sorte() * (x < 80 || x > 280 ? 22 : 44) : 88 - sorte() * (x < 930 ? 26 : 46)).toFixed(0)); o.setAttribute('r', (1.1 + sorte() * 1.1).toFixed(1)); g.appendChild(o); }
      orla.appendChild(g); casas[i] = g;
    })(n * 6 + k, (k + .5) / 6);
    $('cordas').appendChild(c);
  });
}

function acende(i, calada) {
  var b = luzes[i], m = MESES[i]; if (!raiz.classList.contains('virou') && !calada) dica.textContent = m[1] + '. ' + m[2];
  if (b.classList.contains('on')) return;
  acesas++; [b, reflexos[i], casas[i]].forEach(function (e) { e.classList.add('on'); }); b.setAttribute('aria-pressed', 'true'); $('cordas').classList.remove('convida');
  palco.style.setProperty('--n', (acesas / 12).toFixed(2));
  var f = NOTAS[acesas - 1]; BQ.toc(f, .9, .2); BQ.toc(f * 2, .5, .07); BQ.toc(f * 3, .22, .03);
  hora(acesas === 12 ? '00:00' : '23:' + (48 + acesas));
  if (acesas === 12) vira();
}
/* quem nao quer ir de uma em uma */
$('tudo').onclick = function () {
  var falta = luzes.filter(function (b) { return !b.classList.contains('on'); }), n = 0; this.disabled = true; dica.textContent = '';
  (function vai() { var b = falta[n++]; if (!b) return; acende(luzes.indexOf(b), true); setTimeout(vai, BQ.calmo ? 0 : 150); })();
};

function vira() {
  var nome = 'Feliz ano novo, ' + Cartao.atual.para + '!'; raiz.classList.add('zerou'); dica.textContent = 'Meia-noite. ' + nome;
  if (BQ.calmo) { hora('2027'); raiz.classList.add('virou'); festa(); return fogos(true); }
  [523, 659, 784, 1047].forEach(function (f, i) { setTimeout(function () { BQ.toc(f, 1.6, .13); }, 130 + i * 45); });
  setTimeout(fogos, 300);
  setTimeout(function () { hora('2027'); raiz.classList.add('virou'); }, 1500);
  setTimeout(festa, 3100);
}
/* depois da virada as luzes ficam atras do lencol: saem do caminho de quem usa o teclado */
function recolhe() { var c = $('cordas'), aqui = c.contains(document.activeElement); c.inert = true; if (aqui) $('ler').focus({ preventScroll: true }); }
/* o lencol cai com o tocador, e a musica comeca porque ele apareceu */
function festa() {
  raiz.classList.add('festa'); recolhe(); BQ.mostra(document.querySelector('.m-tela'), 'nearest');
  BQ.aoVer(folha, function () { folha.classList.add('in'); }, .35);
}
$('ler').onclick = function () { var l = $('leitura'); l.focus({ preventScroll: true }); l.scrollIntoView({ behavior: BQ.calmo ? 'auto' : 'smooth', block: 'start' }); };
$('de-novo').onclick = function () { scrollTo(0, 0); location.reload(); };

/* fogos: cada estouro e um punhado de faiscas que caem e se apagam. A agua repete, de cabeca para baixo */
function fogos(parado) {
  var c = $('fogos'), x = c.getContext('2d'), k = Math.min(window.devicePixelRatio || 1, 1.5), CORES = ['#ffdf94', '#fff3d0', '#f7b84a', '#ff9fae', '#a8c9ff'], pontos = [], sobe = [], L, A, mar, antes = performance.now(), comeco = antes, fim = antes + 8600, prox = 0, n = 0;
  function mede() { L = palco.clientWidth; A = palco.clientHeight; mar = $('mar').offsetTop; c.width = L * k; c.height = A * k; }
  function estoura(px, py) {
    var cor = CORES[n++ % 5], q = 60 + Math.random() * 26 | 0, f = Math.max(230, Math.min(L * .72, 560)) * (.72 + Math.random() * .5), i, a, v;
    for (i = 0; i < q; i++) { a = (i + Math.random() * .6) / q * 6.283; v = f * (i % 3 ? .82 + Math.random() * .22 : .34 + Math.random() * .3); pontos.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, i: 0, v: 1.1 + Math.random() * .9, c: i % 7 ? cor : '#fffdf4' }); }
    if (!parado) { BQ.chia(.6, .13, 420, 60); BQ.toc(92, .45, .2, 'sine', 36); }
  }
  function anda(dt) { var s = Math.pow(.13, dt); pontos = pontos.filter(function (p) { p.i += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= s; p.vy = p.vy * s + 62 * dt; return p.i < p.v; }); }
  function pinta() {
    x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, L, A); x.lineCap = 'round'; x.globalCompositeOperation = 'lighter';
    sobe.forEach(function (s) { var y = mar + (s.y - mar) * (1 - Math.pow(1 - s.t, 2)); x.strokeStyle = '#ffe3a1'; x.globalAlpha = .75 * (1 - s.t * .6); x.lineWidth = 2; x.beginPath(); x.moveTo(s.x, Math.min(mar, y + 26 * (1 - s.t))); x.lineTo(s.x, y); x.stroke(); });
    pontos.forEach(function (p) {
      var a = 1 - Math.pow(p.i / p.v, 2.2), r = .11 * (1 - p.i / p.v * .6), y2 = p.y - p.vy * r; x.strokeStyle = p.c;
      if (p.y < mar) { x.beginPath(); x.moveTo(p.x - p.vx * r, y2); x.lineTo(p.x, p.y); x.globalAlpha = a * .22; x.lineWidth = 7 * Math.min(1, p.i * 8); x.stroke(); x.globalAlpha = a; x.lineWidth = 2.500; x.stroke(); }
      x.globalAlpha = a * .2; x.lineWidth = 4; x.beginPath(); x.moveTo(p.x - 5, mar + (mar - p.y) * .42); x.lineTo(p.x + 5, mar + (mar - p.y) * .42); x.stroke();
    });
    x.globalAlpha = 1;
  }
  mede(); addEventListener('resize', mede);
  /* sem movimento: quatro estouros abertos, parados no ceu */
  if (parado) { [[.18, .3], [.78, .24], [.5, .52], [.9, .62]].forEach(function (p) { estoura(L * p[0], mar * p[1]); anda(.12); }); anda(.3); return pinta(); }
  requestAnimationFrame(function quadro(t) {
    var dt = Math.min(.04, Math.max(0, (t - antes) / 1000)); antes = t;
    /* o foguete sobe da agua e so entao abre */
    if (t < fim && t > prox) { sobe.push({ x: L * (.1 + Math.random() * .8), y: mar * (.14 + Math.random() * .5), t: 0 }); prox = t + (t - comeco < 2600 ? 130 + Math.random() * 230 : 260 + Math.random() * 420); }
    sobe = sobe.filter(function (s) { s.t += dt / .55; if (s.t < 1) return true; estoura(s.x, s.y); });
    anda(dt); pinta(); if (pontos.length || sobe.length || t < fim) requestAnimationFrame(quadro);
  });
}

/* a frase vai aparecendo, palavra por palavra */
function solta(p, i) { var l = p.textContent.split(' '); p.textContent = ''; l.forEach(function (w) { var s = document.createElement('span'); s.style.setProperty('--i', i++); s.textContent = w; p.append(s, ' '); }); return i + 4; }

monta(); solta($('assina'), solta($('recado'), 0)); if (!BQ.calmo && !BQ.direto) raiz.classList.add('escreve');
if (BQ.direto) { luzes.concat(reflexos, casas).forEach(function (e) { e.classList.add('on'); }); luzes.forEach(function (b) { b.setAttribute('aria-pressed', 'true'); }); palco.style.setProperty('--n', 1); raiz.classList.add('zerou', 'virou', 'festa'); hora('2027'); recolhe(); return; }
hora('23:48'); $('pagina').inert = true;
BQ.aoAbrir(function () { $('pagina').inert = false; $('pagina').focus({ preventScroll: true }); $('cordas').classList.add('convida'); dica.textContent = 'Cada luz é um mês de 2027. Acende uma.'; });
})();
