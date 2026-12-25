(function () {
'use strict';
var d = document, $ = BQ.$, todos = BQ.todos, calmo = BQ.calmo, sorte = BQ.sorte(1967);
var LINHA = ['3', '22', '42', '60', '64'];
var cartela = $('cartela'), fala = $('fala'), palco = d.querySelector('.palco'), aviso = $('aviso'), girar = $('girar'), todas = $('todas'), avulsa = $('avulsa');
var pedras = todos('#pedras>li[data-n]'), casas = {}, vez = -1, espera = null, rodando = false, bateu = false, relogio = 0;

/* ---------- a gaiola: uma bola de arame com as pedras dentro ---------- */
var gaiola = (function () {
  var cv = d.querySelector('#gaiola canvas'), g, w, h, R, cx, cy, ang = .3, gira = 0, viva = false, ate = 0, ult = 0,
    cores = ['#4f9fd6', '#e887a5', '#f0a81c', '#e8622f', '#7fa93c'], bolas = [], n;
  for (n = 0; n < 17; n++) bolas.push({ x: (sorte() - .5) * 1.1, y: .15 + sorte() * .55, vx: 0, vy: 0, c: cores[n % 5], a: sorte() * 6 });
  function mede() {
    w = cv.parentNode.clientWidth; h = cv.parentNode.clientHeight; if (!w) return; var k = Math.min(devicePixelRatio || 1, 2);
    cv.width = w * k; cv.height = h * k; g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); R = Math.min(w * .345, h * .42); cx = w / 2; cy = (h - R * 2.32) / 2 + R; pinta();
  }
  function passo() {
    var r = .165, i, j, a, b, dx, dy, q, m;
    for (i = 0; i < bolas.length; i++) {
      a = bolas[i]; a.vy += .0042; a.vx *= .992; a.vy *= .992;
      a.x += a.vx; a.y += a.vy; a.a += a.vx * 5;
      for (j = 0; j < i; j++) { b = bolas[j]; dx = a.x - b.x; dy = a.y - b.y; q = Math.hypot(dx, dy) || .001; if (q < r * 2) { m = (r * 2 - q) / 2 / q; a.x += dx * m; a.y += dy * m; b.x -= dx * m; b.y -= dy * m; a.vx += dx * m * .28; a.vy += dy * m * .28; b.vx -= dx * m * .28; b.vy -= dy * m * .28; } }
      q = Math.hypot(a.x, a.y);
      if (q > .985 - r) { dx = a.x / q; dy = a.y / q; a.x = dx * (.985 - r); a.y = dy * (.985 - r); m = a.vx * dx + a.vy * dy; a.vx -= dx * m * 1.45; a.vy -= dy * m * 1.45; a.vx += -dy * gira * .15; a.vy += dx * gira * .15; }
    }
  }
  function arame(frente) {
    g.lineWidth = Math.max(1.6, R * .017); g.strokeStyle = frente ? '#f3cd72' : 'rgba(190,150,70,.55)';
    for (var i = 0; i < 6; i++) { var t = Math.cos(ang + i * Math.PI / 6), lado = Math.sin(ang + i * Math.PI / 6) >= 0; g.beginPath(); g.ellipse(cx, cy, Math.abs(t) * R, R, 0, (t >= 0) === (frente === lado) ? -Math.PI / 2 : Math.PI / 2, (t >= 0) === (frente === lado) ? Math.PI / 2 : Math.PI * 1.5); g.stroke(); }
    for (i = -2; i < 3; i++) { var y = i * .36, x = Math.sqrt(1 - y * y) * R; g.beginPath(); g.ellipse(cx, cy + y * R, x, x * .13, 0, frente ? 0 : Math.PI, frente ? Math.PI : Math.PI * 2); g.stroke(); }
  }
  function pinta() {
    if (!g) return; g.clearRect(0, 0, w, h); var i, b, y = cy + R, pe = cy + R * 1.24;
    g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(cx, pe + R * .07, R * 1.25, 7, 0, 0, 7); g.fill();
    /* o suporte e a manivela */
    g.lineCap = 'round'; g.strokeStyle = '#8a4a22'; g.lineWidth = R * .11; g.beginPath(); g.moveTo(cx - R * 1.1, cy); g.lineTo(cx - R * .82, pe); g.moveTo(cx + R * 1.1, cy); g.lineTo(cx + R * .82, pe); g.stroke();
    g.lineWidth = R * .13; g.beginPath(); g.moveTo(cx - R * 1.02, pe); g.lineTo(cx + R * 1.02, pe); g.stroke();
    g.strokeStyle = '#d7a544'; g.lineWidth = R * .05; g.beginPath(); g.moveTo(cx - R * 1.1, cy); g.lineTo(cx + R * 1.24, cy); var mx = cx + R * 1.24, my = cy + Math.sin(ang * 1.4 + 1) * R * .42; g.lineTo(mx, my); g.stroke();
    g.fillStyle = '#e8622f'; g.beginPath(); g.arc(mx + R * .05, my, R * .1, 0, 7); g.fill();
    arame(false);
    for (i = 0; i < bolas.length; i++) {
      b = bolas[i]; var x = cx + b.x * R, z = cy + b.y * R, q = R * .162;
      g.fillStyle = b.c; g.beginPath(); g.arc(x, z, q, 0, 7); g.fill();
      g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(x + Math.cos(b.a) * q * .16, z + Math.sin(b.a) * q * .16, q * .55, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x - q * .36, z - q * .42, q * .14, 0, 7); g.fill();
      g.strokeStyle = 'rgba(40,10,10,.28)'; g.lineWidth = 1; g.beginPath(); g.arc(x, z, q, .2, 2.2); g.stroke();
    }
    arame(true);
    g.fillStyle = '#d7a544'; g.beginPath(); g.arc(cx, cy - R, R * .06, 0, 7); g.arc(cx, y, R * .06, 0, 7); g.fill();
  }
  function anda(t) {
    if (!viva) return; var f = Math.min(3, Math.max(1, Math.round((t - ult) / 16.7))); ult = t;
    gira += ((t < ate ? .2 : 0) - gira) * .06; while (f--) { ang += gira; passo(); } pinta();
    if (t > ate + 1600) { viva = false; return; } requestAnimationFrame(anda);
  }
  var es; addEventListener('resize', function () { clearTimeout(es); es = setTimeout(mede, 150); });
  for (n = 0; n < 260; n++) passo(); mede();
  return { roda: function (ms) { ate = performance.now() + ms; if (!viva) { viva = true; ult = performance.now(); requestAnimationFrame(anda); } var q = 0, m = setInterval(function () { BQ.chia(.05, .1, 2600 + Math.random() * 1500); if (++q > ms / 85) clearInterval(m); }, 85); } };
})();

/* ---------- a cartela ---------- */
todos('button[data-n]', cartela).forEach(function (b) { casas[b.dataset.n] = b; b.tabIndex = -1; b.onclick = function () { toca(b); }; });
function diz(t) { aviso.textContent = t; }
function entra(li) { todos('#pedras>li.na').forEach(function (x) { x.classList.remove('na'); x.classList.add('ja'); }); if (li) { li.classList.remove('ja'); void li.offsetWidth; li.classList.add('na'); palco.classList.add('fala'); } else palco.classList.remove('fala'); }
function feijao(casa) {
  if (casa.classList.contains('marcada')) return; casa.classList.add('marcada');
  casa.insertAdjacentHTML('beforeend', '<svg class="feijao" viewBox="0 0 48 34" aria-hidden="true" style="--g:' + Math.round(sorte() * 300 - 150) + 'deg"><use href="#feijao"/></svg>');
  casa.setAttribute('aria-label', casa.dataset.n + ', com feijão');
}
function faltam() { return LINHA.filter(function (n) { return !casas[n].classList.contains('marcada'); }).length; }

function canta(sozinha) {
  var li = pedras[++vez], ultima = faltam() === 1; rodando = true; entra(null); girar.setAttribute('aria-disabled', 'true');
  if (sozinha !== true || ultima) diz(ultima ? 'Falta uma. É agora, vó.' : 'Lá vai.'); BQ.mostra(palco, 'start'); if (!calmo) gaiola.roda(1250);
  relogio = setTimeout(function () {
    rodando = false; girar.removeAttribute('aria-disabled'); entra(li); var n = li.dataset.n, casa = casas[n]; fala.textContent = li.querySelector('h3').textContent + '. ' + li.querySelector('.conta').textContent; setTimeout(function () { BQ.toc(170, .12, .4, 'triangle', 90); }, calmo ? 0 : 560);
    if (!casa) { diz('Essa não tem na cartela.'); return; }
    espera = casa; casa.classList.add('chama'); casa.tabIndex = 0; diz('Tem na cartela.'); girar.textContent = 'Pôr o feijão no ' + n;
  }, calmo ? 40 : 1500);
}
function poe() {
  var casa = espera; espera = null; casa.classList.remove('chama'); casa.tabIndex = -1; feijao(casa); setTimeout(function () { BQ.toc(420, .06, .3, 'square', 190); }, calmo ? 0 : 340);
  girar.textContent = 'Girar a gaiola'; var f = faltam(); diz(f === 0 ? 'Fechou a linha.' : f === 1 ? 'Falta uma.' : 'Faltam ' + ['', '', 'duas', 'três', 'quatro'][f] + ' na primeira linha.');
  /* a pessoa ja leu a historia antes de por o feijao: a proxima pedra vem sozinha */
  rodando = true; girar.setAttribute('aria-disabled', 'true');
  relogio = setTimeout(function () { if (vez < pedras.length - 1) return canta(true); rodando = false; girar.removeAttribute('aria-disabled'); bingo(); }, vez < pedras.length - 1 ? 1200 : calmo ? 60 : 900);
}
function bingo(quieto) {
  bateu = true; cartela.classList.add('bateu'); todas.hidden = true; girar.textContent = 'Buscar a prenda'; diz('O resto da cartela também tem apelido. Toca num número.');
  for (var n in casas) { casas[n].tabIndex = 0; }
  if (quieto || calmo) return;
  cartela.classList.add('gritou'); BQ.mostra(cartela, 'center'); [392, 523, 659, 784].forEach(function (f, i) { setTimeout(function () { BQ.toc(f, .35, .22, 'triangle'); }, i * 110); });
  var c = d.createElement('div'), h = '', i; c.className = 'chuva'; c.setAttribute('aria-hidden', 'true');
  for (i = 0; i < 44; i++) h += '<i style="left:' + Math.round(Math.random() * 100) + '%;background:' + ['#f6c3d0', '#8fc6ea', '#f4b62f', '#fff4dd', '#e8622f'][i % 5] + ';--t:' + (2.6 + Math.random() * 2.2).toFixed(2) + 's;--e:' + (Math.random() * .9).toFixed(2) + 's;--x:' + Math.round(Math.random() * 160 - 80) + 'px;--g:' + Math.round(Math.random() * 500 - 250) + 'deg"></i>';
  c.innerHTML = h; d.body.appendChild(c); setTimeout(function () { c.remove(); }, 6200);
}
/* todos os apelidos, na ordem em que a pessoa quiser */
function apelido(b) {
  var n = b.dataset.n, li = pedras.filter(function (p) { return p.dataset.n === n; })[0];
  if ($('pedras').classList.contains('lista')) { if (li) BQ.mostra(li); else { feijao(b); diz(n + ': ' + b.dataset.diz); } return; }
  if (!li) {
    li = avulsa; var l = 'BINGO'[Math.min(4, Math.floor((n - 1) / 15))], p = b.dataset.diz.indexOf('. ');
    li.className = 'l' + l.toLowerCase() + ' ja'; li.querySelector('.placa span').textContent = n; li.querySelector('.bola').innerHTML = '<i>' + l + '</i>' + n;
    li.querySelector('h3').textContent = b.dataset.diz.slice(0, p); li.querySelector('.conta').textContent = b.dataset.diz.slice(p + 2);
  }
  feijao(b); entra(li); BQ.toc(420, .06, .3, 'square', 190); var r = palco.getBoundingClientRect(); if (r.top < -r.height * .4) palco.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });
}
function toca(b) {
  if (b === espera) return poe();
  if (bateu) return apelido(b);
  diz(b.classList.contains('marcada') ? 'Esse já tem feijão.' : 'O ' + b.dataset.n + ' ainda não saiu.');
}
girar.onclick = function () {
  if (bateu) { $('prenda').scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' }); return; }
  if (rodando) return; if (espera) poe(); else canta();
};
/* quem nao quer jogar ve tudo de uma vez */
function tudo() {
  clearTimeout(relogio); rodando = false; girar.removeAttribute('aria-disabled');
  if (espera) { espera.classList.remove('chama'); espera = null; }
  $('pedras').classList.add('lista'); palco.classList.add('tudo'); avulsa.hidden = true; vez = pedras.length - 1;
  pedras.forEach(function (p) { p.classList.remove('na', 'ja'); if (casas[p.dataset.n]) feijao(casas[p.dataset.n]); }); bingo(true);
  if (!BQ.direto) palco.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });
}
todas.onclick = tudo;
if (BQ.direto) tudo();
})();
