(function () {
'use strict';
var d = document, raiz = d.documentElement, $ = function (i) { return d.getElementById(i); }, todos = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
var direto = raiz.classList.contains('direto'), calmo = raiz.classList.contains('calmo'), trilha = window.Musica ? Musica('trilha') : $('trilha'), som = $('som'), capa = $('capa'), foto = $('foto-capa');

/* ---------- som ---------- */
var voltar = false;
function marca() { som.setAttribute('aria-pressed', String(!trilha.paused)); }
function toca(ja) { trilha.volume = .8; var p = trilha.play(ja); if (p && p.catch) p.catch(marca); marca(); }
trilha.addEventListener('play', marca); trilha.addEventListener('pause', marca);
som.onclick = function () { if (trilha.paused) toca(true); else { trilha.pause(); marca(); } };
d.addEventListener('visibilitychange', function () { if (d.hidden) { voltar = !trilha.paused; trilha.pause(); } else if (voltar) toca(); });

/* ---------- capa: as lampadas estao na foto, aqui so vem o brilho ---------- */
var LUZES = { cel: [[.0089, .0611], [.1439, .0857], [.3067, .0909], [.4633, .0992], [.6447, .0813], [.8993, .074]], pc: [[.0894, .068], [.1504, .1069], [.2569, .1685], [.3152, .1868], [.3866, .2019], [.4734, .2301], [.5714, .2328], [.6651, .2418], [.7694, .2159], [.916, .1994]] };
/* onde cai um ponto da foto quando ela cobre a caixa */
function cobre(im) {
  var W = im.clientWidth, H = im.clientHeight, w = im.naturalWidth || 1, h = im.naturalHeight || 1, k = Math.max(W / w, H / h), p = getComputedStyle(im).objectPosition.split(' ').map(parseFloat);
  return function (f) { return [im.offsetLeft + (W - w * k) * p[0] / 100 + f[0] * w * k, im.offsetTop + (H - h * k) * p[1] / 100 + f[1] * h * k, w * k]; };
}
function lampadas() {
  if (!foto.naturalWidth) return; var onde = cobre(foto), l = LUZES[foto.naturalWidth > foto.naturalHeight ? 'pc' : 'cel'], acesas = raiz.classList.contains('pronta') || direto;
  $('lampadas').innerHTML = l.map(function (f) { var p = onde(f); return '<i' + (acesas ? ' class="on"' : '') + ' style="left:' + p[0].toFixed(1) + 'px;top:' + p[1].toFixed(1) + 'px;--r:' + (p[2] * (l.length > 6 ? .0072 : .0125)).toFixed(1) + 'px"></i>'; }).join('');
}
if (foto.complete) lampadas(); foto.addEventListener('load', lampadas);
$('abrir').onclick = function () {
  toca(); raiz.classList.add('aberto'); lampadas(); var l = todos('#lampadas i'), n = l.length, passo = calmo ? 0 : 1500 / n;
  foto.style.setProperty('--b', calmo ? 1 : .1);
  l.forEach(function (x, i) { setTimeout(function () { x.classList.add('on'); foto.style.setProperty('--b', (.1 + .9 * (i + 1) / n).toFixed(2)); foto.style.setProperty('--s', (.35 + .65 * (i + 1) / n).toFixed(2)); }, 350 * !calmo + i * passo); });
  setTimeout(function () { raiz.classList.add('pronta'); $('pagina').focus({ preventScroll: true }); }, calmo ? 0 : 350 + n * passo + 300);
};
if (direto) raiz.classList.add('pronta');

/* ---------- o poste: a camera anda ate a luz do fundo ---------- */
var poste = $('poste'), fp = $('foto-poste'), luz = d.querySelector('.luz-do-poste'), palco = d.querySelector('.palco'), LUZ = [.6565, .6159];
function suave(x, a, b) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
function camera() {
  if (calmo) return; var W = palco.clientWidth, H = palco.clientHeight, r = poste.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / (r.height - H) * 1.28)); if (r.bottom < -50 || r.top > H + 50) return;
  var e = suave(p, .16, .72), alt = Math.max(H, W / 1.498), larg = alt * 1.498, zoom = 1 + e * (W < H ? 1.1 : 1.7), fx = (W < H ? .275 : .42) + e * (LUZ[0] - (W < H ? .275 : .42)), fy = .42 + e * (LUZ[1] - .42), x = W / 2 - fx * larg * zoom, y = H * (.42 + .02 * e) - fy * alt * zoom;
  x = Math.min(0, Math.max(W - larg * zoom, x)); y = Math.min(0, Math.max(H - alt * zoom, y));
  fp.style.width = larg + 'px'; fp.style.height = alt + 'px'; fp.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + zoom.toFixed(4) + ')';
  luz.style.left = x + LUZ[0] * larg * zoom + 'px'; luz.style.top = y + LUZ[1] * alt * zoom + 'px'; luz.style.setProperty('--z', suave(p, .5, .78).toFixed(3));
  palco.style.setProperty('--t1', (1 - suave(p, .2, .42)).toFixed(3)); palco.style.setProperty('--t2', suave(p, .68, .8).toFixed(3));
}
if (calmo) { palco.style.setProperty('--t2', 1); }
var pedido = 0; addEventListener('scroll', function () { if (!pedido) pedido = requestAnimationFrame(function () { pedido = 0; camera(); }); }, { passive: true });

/* ---------- varal: cada foto virada acende o fio dela ---------- */
todos('#fotos li').forEach(function (li, i) {
  var c = li.querySelector('.cartao'), leg = li.querySelector('.frente p').textContent, v = li.querySelector('.verso'), b = d.createElement('button'), h = '<defs><radialGradient id="h' + i + '"><stop offset="0" stop-color="#fff3cf" stop-opacity=".95"/><stop offset=".16" stop-color="#ffdf97" stop-opacity=".55"/><stop offset=".5" stop-color="#ffc95c" stop-opacity=".14"/><stop offset="1" stop-color="#ffc95c" stop-opacity="0"/></radialGradient></defs><path d="M-5 14C110 58 290 58 405 14"/>';
  [.06, .2, .35, .65, .8, .94].forEach(function (t, n) { var u = 1 - t, x = -5 * u * u * u + 330 * u * u * t + 870 * u * t * t + 405 * t * t * t, y = 14 * u * u * u + 174 * u * u * t + 174 * u * t * t + 14 * t * t * t; h += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" style="--i:' + n + '"><circle class="halo" cy="9" r="38" fill="url(#h' + i + ')"/><path class="soq" d="M-2.500-2h5v7h-5z"/><path class="vid" d="M-2.300 4C-6 7-6.200 15 0 15.300C6.200 15 6 7 2.300 4z"/></g>'; });
  li.insertAdjacentHTML('afterbegin', '<svg class="arame" viewBox="0 0 400 92" preserveAspectRatio="xMidYMin slice" aria-hidden="true">' + h + '</svg>');
  c.insertAdjacentHTML('beforeend', '<svg class="prega" viewBox="0 0 9 25" aria-hidden="true"><path d="M1.100 0h3.200v25H2L.5 8z" fill="#dcab6c"/><path d="M7.900 0H4.700v25H7L8.500 8z" fill="#c8935a"/><path d="M0 8.300h9M0 10h9" stroke="#8b95a6"/></svg>');
  v.setAttribute('aria-hidden', 'true'); b.type = 'button'; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-label', 'Virar a foto: ' + leg);
  b.onclick = function () { var s = li.classList.toggle('virada'); b.setAttribute('aria-expanded', String(s)); v.setAttribute('aria-hidden', String(!s)); li.querySelector('.frente').setAttribute('aria-hidden', String(s)); }; c.appendChild(b);
});

/* ---------- desde a noite do poste, no relogio de Brasilia ---------- */
function conta() {
  var a = new Date(Date.now() - 108e5), r = [a.getUTCFullYear() - 2023, a.getUTCMonth() - 7, a.getUTCDate() - 19, a.getUTCHours() - 21, a.getUTCMinutes() - 40, a.getUTCSeconds()];
  if (r[4] < 0) { r[4] += 60; r[3]--; } if (r[3] < 0) { r[3] += 24; r[2]--; } if (r[2] < 0) { r[1]--; r[2] += new Date(Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), 0)).getUTCDate(); } if (r[1] < 0) { r[1] += 12; r[0]--; }
  $('conta').innerHTML = [[r[0], 'ano', 'anos'], [r[1], 'mês', 'meses'], [r[2], 'dia', 'dias']].filter(function (x) { return x[0]; }).map(function (x) { return '<b>' + x[0] + '<span>' + (x[0] === 1 ? x[1] : x[2]) + '</span></b>'; }).join('') + '<small>' + r[3] + ' h ' + ('0' + r[4]).slice(-2) + ' min ' + ('0' + r[5]).slice(-2) + ' s</small>';
}
conta(); setInterval(conta, 1000);

/* ---------- acha Saturno: conta de verdade, em ../assets/ceu.js ---------- */
var roda = $('roda'), mapa = $('mapa'), fala = $('palpite'), erros = 0, achou = false, RAIO = .9, ceu = Ceu.ve({ data: '2023-08-19', hora: '21:40', lat: -19.1106, lon: -43.6717, fuso: 'America/Sao_Paulo' }), sat = ceu.planetas.filter(function (p) { return p.nome === 'Saturno'; })[0];
function lugar() { var t = roda.clientWidth; return [t / 2 + sat.x * t / 2 * RAIO, t / 2 + sat.y * t / 2 * RAIO]; }
function pinta() { var t = roda.clientWidth; if (!t) return; Ceu.desenha(mapa, ceu, { tamanho: t, raio: RAIO, nomes: achou, anel: 50 }); var q = lugar(); $('alvo').style.left = q[0] + 'px'; $('alvo').style.top = q[1] + 'px'; }
var ERROS = ['Não. Isso aí é um poste.', 'Outro poste.', 'Poste.', 'Caio. Poste.', 'Tenta mais pro lado do L.', 'Quase. Uma amarela, parada, mais pra esquerda do meio.'];
function acha(sozinho) { if (achou) return; achou = true; roda.classList.add('achou'); pinta(); $('desisto').hidden = true; fala.textContent = sozinho ? 'Esse. Estava ali o tempo todo, do lado do poste.' : 'Esse aqui. Estava ali o tempo todo, do lado do poste.'; }
roda.addEventListener('click', function (e) {
  if (achou) return; var r = roda.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, q = lugar(), t = r.width / 2; if (Math.hypot(x - t, y - t) > t) return;
  if (Math.hypot(x - q[0], y - q[1]) < Math.max(28, t * .1)) { acha(true); return; }
  fala.textContent = ERROS[Math.min(erros++, ERROS.length - 1)]; var m = d.createElement('i'); m.className = 'erro'; m.style.left = x + 'px'; m.style.top = y + 'px'; roda.appendChild(m); setTimeout(function () { m.remove(); }, 1400);
});
$('desisto').onclick = function () { acha(false); };

/* ---------- boa noite ---------- */
$('apagar').onclick = function () { raiz.classList.add('apagou'); $('tchau').textContent = 'Boa noite, Caio.'; $('tchau').tabIndex = -1; $('tchau').focus({ preventScroll: true }); if (!trilha.paused) { var v = setInterval(function () { if (trilha.volume > .06) trilha.volume -= .05; else { clearInterval(v); trilha.pause(); marca(); } }, 140); } };

function arruma() { lampadas(); camera(); pinta(); }
var espera; addEventListener('resize', function () { clearTimeout(espera); espera = setTimeout(arruma, 120); }); addEventListener('load', arruma); arruma();
if ('ResizeObserver' in window) new ResizeObserver(pinta).observe(roda);
if (d.fonts && d.fonts.ready) d.fonts.ready.then(pinta);
if (location.protocol === 'file:') todos('a[href$="/"]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href') + 'index.html'); });
})();
