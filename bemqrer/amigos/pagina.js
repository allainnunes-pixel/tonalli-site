(function () {
'use strict';
var d = document, $ = BQ.$, todos = BQ.todos, calmo = BQ.calmo, direto = BQ.direto;
var mao = $('mao'), bafo = $('bafo'), topo = $('topo'), fila = [], ocupado = false;

/* o numero impresso na casa vazia */
todos('.folha li').forEach(function (li) { li.querySelector('.casa').insertAdjacentHTML('afterbegin', '<span class="numero" aria-hidden="true">' + li.dataset.n + '</span>'); });
if (!direto) todos('.folha li .fig').forEach(function (f) { f.classList.add('falta'); });

/* ---------- rasgar o pacote: as figurinhas vao pra mao, e cada uma voa quando a casa dela aparece ---------- */
var olho = 'IntersectionObserver' in window ? new IntersectionObserver(function (e) {
  e.forEach(function (x) { fila.forEach(function (c) { if (c.casa === x.target) c.visivel = x.isIntersecting; }); }); proxima();
}, { threshold: .5 }) : null;
function leque() { fila.forEach(function (c, i) { c.img.style.setProperty('--k', i); c.img.style.setProperty('--t', fila.length); }); }
function meio(r) { return [r.left + r.width / 2, r.top + r.height / 2]; }
function snap() { BQ.toc(190, .07, .4, 'triangle', 95); BQ.chia(.045, .14, 2400); }

todos('.pacote').forEach(function (p) {
  p.onclick = function () {
    var folha = p.closest('.folha'), figs = todos('.fig', folha), de = meio(p.getBoundingClientRect()); p.disabled = true; BQ.chia(.4, .3, 2800, 900);
    folha.querySelector('ol').tabIndex = -1; folha.querySelector('ol').focus({ preventScroll: true });
    if (folha.classList.contains('lances') && !bafo.classList.contains('virou') && !golpes) figs.push(topo.querySelector('.fig'));
    if (calmo || !olho || !mao.animate) { figs.forEach(function (f) { f.classList.remove('falta'); }); return; }
    figs.forEach(function (f, i) {
      var img = f.querySelector('img').cloneNode(); img.alt = ''; img.loading = 'eager'; if (folha.classList.contains('lances') && i < 5) img.className = 'deitada';
      f.classList.add('falta'); mao.appendChild(img); fila.push({ fig: f, casa: f.closest('.casa'), img: img, visivel: false, chegou: false }); });
    leque();
    fila.slice(-figs.length).forEach(function (c, i) {
      var ate = meio(c.img.getBoundingClientRect());
      c.img.animate([{ translate: (de[0] - ate[0]) + 'px ' + (de[1] - ate[1]) + 'px', scale: .5, opacity: 0 }, { translate: (de[0] - ate[0]) * .5 + 'px ' + ((de[1] - ate[1]) * .5 - 50) + 'px', scale: 1.1, opacity: 1, offset: .45 }, { translate: '0 0', scale: 1, opacity: 1 }], { duration: 620, delay: 180 + i * 70, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' }).onfinish = function () { c.chegou = true; olho.observe(c.casa); proxima(); };
    });
  };
});
/* passou da casa sem parar: cola sozinha, pra mao nao tapar o resto da pagina */
function passou() {
  var antes = fila.length;
  fila = fila.filter(function (c) { if (!c.chegou || c.casa.getBoundingClientRect().bottom > 0) return true; olho.unobserve(c.casa); c.img.remove(); c.fig.classList.remove('falta'); return false; });
  if (fila.length !== antes) leque();
}
var tique = 0; addEventListener('scroll', function () { if (fila.length && !tique) tique = requestAnimationFrame(function () { tique = 0; passou(); }); }, { passive: true });
function proxima() {
  if (ocupado) return; var c = fila.filter(function (x) { return x.visivel && x.chegou; })[0]; if (!c) return;
  ocupado = true; olho.unobserve(c.casa); var de = c.img.getBoundingClientRect(), ate = c.casa.getBoundingClientRect(), a = meio(de), b = meio(ate), dx = a[0] - b[0], dy = a[1] - b[1], s = c.img.offsetHeight / ate.height;
  fila.splice(fila.indexOf(c), 1); c.img.remove(); leque(); c.fig.classList.remove('falta'); c.casa.style.zIndex = 16;
  c.fig.animate([{ translate: dx + 'px ' + dy + 'px', scale: s, rotate: '-8deg' }, { translate: dx * .25 + 'px ' + (dy * .25 - 46) + 'px', scale: 1.14, rotate: '7deg', offset: .62 }, { translate: '0 0', scale: 1, rotate: '0deg' }], { duration: 600, easing: 'cubic-bezier(.35,.1,.3,1)' }).onfinish = function () {
    c.casa.style.zIndex = ''; snap(); c.fig.animate([{ scale: 1 }, { scale: .96 }, { scale: 1 }], { duration: 160 });
  };
  setTimeout(function () { ocupado = false; proxima(); }, 330);
}

/* ---------- bafo: tres tapas ---------- */
var golpes = 0, batendo = false, placa = $('placa'), FALAS = ['Só levantou a ponta.', 'Quase. Faz concha com a mão.', 'Virou!'];
function bate() {
  if (batendo || golpes > 2) return; batendo = true; golpes++; var n = golpes;
  topo.querySelector('.fig').classList.remove('falta'); fila = fila.filter(function (c) { if (c.casa === topo.parentNode) { c.img.remove(); return false; } return true; }); leque();
  bafo.classList.remove('b1', 'b2'); void bafo.offsetWidth; bafo.classList.add('b' + n);
  setTimeout(function () { BQ.toc(120, .16, .6, 'sine', 48); BQ.chia(.09, .4, 900, 400); }, calmo ? 0 : 230);
  setTimeout(function () { placa.textContent = FALAS[n - 1]; }, calmo ? 0 : 420);
  setTimeout(function () { batendo = false; if (n === 3) vira(); }, calmo ? 60 : n === 3 ? 1500 : 860);
}
function vira(quieto) {
  bafo.classList.add('virou'); $('resto').hidden = false; if (quieto) return;
  BQ.chia(.3, .15, 1500, 700); var c = d.querySelector('.papelao'); c.tabIndex = -1; c.focus({ preventScroll: true }); BQ.mostra(c, 'start');
}
$('bater').onclick = bate; d.querySelector('.mesa').onclick = bate; $('vira').onclick = function () { vira(); };

/* ---------- segura e grita ---------- */
var gol = $('gol'), grita = $('grita'), eco = $('eco'), oes = 1, voz = 0, volta = 0;
/* a area do grito nao cresce: quanto mais O, menor a letra, e o botao fica parado debaixo do dedo */
function cabe() { var L = oes + 2, W = gol.clientWidth, H = gol.clientHeight, f = Math.min(W / 2.7, H * .9), c = 3; for (; f > 18; f -= 2) { c = Math.min(L, Math.floor(W / (f * .9))); if (c * Math.floor(H / (f * .84)) >= L) break; } gol.style.setProperty('--f', f + 'px'); gol.style.setProperty('--c', c); }
function letras() { gol.classList.add('vai'); gol.insertBefore(d.createElement('span'), gol.lastElementChild).textContent = 'O'; cabe(); }
addEventListener('resize', cabe); cabe();
function comeca() {
  if (voz) return; clearTimeout(volta); eco.classList.remove('vem'); todos('span', gol).slice(2, -1).forEach(function (s) { s.remove(); }); oes = 1; cabe(); grita.classList.add('preso'); BQ.chia(2.4, .2, 600, 1300);
  voz = setInterval(function () { if (oes < 34) { oes++; letras(); if (oes % 9 === 0) BQ.chia(1.4, .16, 700, 1200); } }, 75);
}
function para() {
  if (!voz) return; clearInterval(voz); voz = 0; grita.classList.remove('preso'); gol.classList.remove('vai');
  volta = setTimeout(function () { eco.classList.add('vem'); BQ.mostra(eco, 'center'); BQ.chia(1.6, .22, 800, 1100); [0, 170, 340, 510, 680].forEach(function (t, i) { setTimeout(function () { BQ.toc([330, 440, 392, 523, 294][i], .18, .16, 'square'); }, calmo ? 0 : t); }); }, 2000);
}
grita.addEventListener('pointerdown', function (e) { if (e.button) return; try { grita.setPointerCapture(e.pointerId); } catch (x) {} comeca(); });
['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(function (n) { grita.addEventListener(n, para); });
grita.addEventListener('contextmenu', function (e) { e.preventDefault(); });
grita.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) comeca(); } });
grita.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); para(); } });
/* leitor de tela aciona sem segurar */
grita.addEventListener('click', function (e) { if (e.detail === 0 && !voz) { comeca(); setTimeout(para, 1100); } });

if (direto) vira(true); else $('resto').hidden = true;
})();
