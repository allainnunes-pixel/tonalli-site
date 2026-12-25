(function () {
'use strict';
var d = document, $ = BQ.$, todos = BQ.todos, calmo = BQ.calmo, direto = BQ.direto, NS = 'http://www.w3.org/2000/svg';

/* ---------- enche as gavetas ---------- */
/* metade do tamanho das pecas grandes, para nenhuma sair cortada da gaveta */
var MEIO = { rei: 60, rolo: 50, mangueira: 52, oculos: 62, engrenagem: 40, plugue: 46 };
var CORES = ['#e0b04a', '#c9d0d8', '#c98455', '#e6c878', '#aeb7c2'];
todos('.fundo[data-coisas]').forEach(function (f, n) {
  var r = BQ.sorte(97 * (n + 5)), lista = [];
  f.dataset.coisas.split(' ').forEach(function (c) { var p = c.split(':'), i; if (/@/.test(c)) lista.push(c); else for (i = 0; i < +p[1]; i++) lista.push(p[0]); });   /* nome:quantos, ou nome@esquerda,topo,giro para por no lugar exato */
  if (!/@/.test(f.dataset.coisas)) lista.sort(function () { return r() - .5; });
  var cols = Math.ceil(Math.sqrt(lista.length * 1.7)), lins = Math.ceil(lista.length / cols);
  lista.forEach(function (nome, i) {
    var certo = nome.split('@')[1]; nome = nome.split('@')[0];
    var s = d.createElementNS(NS, 'svg'), u = d.createElementNS(NS, 'use');
    u.setAttribute('href', '#' + nome); s.appendChild(u); s.setAttribute('class', 'coisa ' + (nome === 'botao' ? 'c-botao' : nome)); s.setAttribute('aria-hidden', 'true');
    s.style.color = nome === 'bucha' ? (i % 3 ? '#f0ede4' : '#ff8a4a') : CORES[i % CORES.length]; s.style.setProperty('--i', i); f.appendChild(s);
    s.poe = function (a) { var x = (i % cols + .5 + (a() - .5) * .9) / cols * 88 + 6, y = (Math.floor(i / cols) + .5 + (a() - .5) * .8) / lins * 78 + 13, m = MEIO[nome] || 0, fx = m / 3.2, fy = m / 2;
      s.style.setProperty('--px', Math.max(fx, Math.min(100 - fx, x))); s.style.setProperty('--py', Math.max(fy, Math.min(100 - fy, y)));
      s.style.setProperty('--r', nome === 'rei' ? a() * 40 - 20 : nome === 'oculos' ? a() * 50 - 25 : Math.round(a() * 340 - 170)); };
    if (certo) certo.split(',').forEach(function (v, k) { s.style.setProperty(['--px', '--py', '--r'][k], v); }); else s.poe(r);
  });
  /* mexer na gaveta espalha tudo */
  f.onclick = function () { todos('.coisa', f).forEach(function (s) { s.poe(Math.random); }); tilinta(7); };
});
function tilinta(n) { for (var i = 0; i < n; i++) setTimeout(function () { BQ.toc(1700 + Math.random() * 2600, .05, .045, 'triangle'); }, calmo ? 0 : i * 38 + Math.random() * 30); }

/* ---------- puxar uma gaveta ---------- */
var movel = d.querySelector('.movel'), fora = null, puxa = d.querySelector('.puxa'), RUIDO = { g0: 14, g1: 6, g2: 16, g3: 0, g4: 3, g5: 0 };
function fecha() { if (!fora) return; fora.vao.classList.remove('fora'); fora.botao.setAttribute('aria-expanded', 'false'); fora.caixa.classList.remove('aberta'); fora = null; }
todos('.gav[aria-controls]').forEach(function (b) {
  b.onclick = function () {
    var vao = b.parentNode, caixa = $(b.getAttribute('aria-controls')); if (fora && fora.botao === b) return;
    movel.classList.add('pronto'); fecha(); fora = { vao: vao, botao: b, caixa: caixa }; vao.classList.add('fora', 'vista'); b.setAttribute('aria-expanded', 'true'); if (puxa) puxa.style.visibility = 'hidden';
    void caixa.offsetWidth; caixa.classList.add('aberta'); BQ.chia(.34, .3, 420, 1500); setTimeout(function () { BQ.toc(95, .13, .45, 'sine', 52); tilinta(RUIDO[caixa.id]); }, calmo ? 0 : 330);
    BQ.mostra(caixa, 'end');
  };
});

/* ---------- a de baixo emperra ---------- */
var nao = $('nao'), recado = $('recado'), forca = 0, FALAS = ['Emperrou.', 'Levanta um pouco e puxa.', 'Foi.'];
nao.onclick = function () {
  if (forca > 2) return entra(); forca++; movel.classList.add('pronto'); var v = nao.parentNode; v.classList.remove('e1', 'e2'); void v.offsetWidth; v.classList.add('e' + forca); recado.textContent = FALAS[forca - 1];
  BQ.toc(forca < 3 ? 130 : 80, .11, .5, 'square', 60); BQ.chia(forca < 3 ? .12 : .5, .35, 500, 1500);
  if (forca === 3) setTimeout(entra, calmo ? 0 : 750);
};
function entra() { $('resto').hidden = false; var h = d.querySelector('#dentro h2'); h.focus({ preventScroll: true }); $('dentro').scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' }); $('todas').hidden = true; }
$('todas').onclick = function () { forca = 3; nao.parentNode.classList.add('e3'); entra(); };
if (!direto) $('resto').hidden = true; else todos('.caixa').forEach(function (c) { c.classList.add('aberta'); });

/* ---------- a trena sobe e as marcas aparecem ---------- */
var porta = $('porta'), regua = porta.querySelector('.regua'), n;
for (n = 100; n < 190; n += 10) { var m = d.createElement('b'); m.textContent = n; m.style.bottom = (n - 95) / 95 * 100 + '%'; regua.appendChild(m); }
BQ.aoVer(porta, function () { porta.classList.add('medida'); if (!direto) { BQ.chia(2.2, .07, 1500, 3200); todos('li', porta).forEach(function (l) { setTimeout(function () { BQ.chia(.14, .16, 3600); }, calmo ? 0 : 2400 * l.style.getPropertyValue('--p') + 100); }); } }, .7);

/* ---------- segura a lanterna ---------- */
var lan = $('lanterna'), foto = lan.querySelector('img'), ordem = $('ordem'), px = .24, py = .82, mexeu = false, acerto = 0, ultima = 0, qual = 0, some = 0, vendo = false;
var ORDENS = ['Aí não.', 'Mais pra cá.', 'Tá iluminando o quê?', 'Olha pra onde eu estou olhando.', 'Aqui, ó.', 'Mais pra cima.'];
/* onde o rosto esta na foto, ja contando o corte que ela sofre na tela */
function rosto() {
  var w = lan.clientWidth, h = lan.clientHeight, larga = matchMedia('(min-width:900px)').matches, fw = larga ? 1600 : 1000, fh = larga ? 1067 : 843, e = Math.max(w / fw, h / fh);
  return { x: (larga ? .47 : .49) * fw * e - (fw * e - w) * .5, y: (larga ? .37 : .45) * fh * e - (fh * e - h) * .4, raio: Math.min(w, h) * .2 };
}
function ilumina(x, y) { px = Math.max(0, Math.min(1, x)); py = Math.max(0, Math.min(1, y)); lan.style.setProperty('--x', px * 100 + '%'); lan.style.setProperty('--y', py * 100 + '%'); }
function confere() {
  if (lan.classList.contains('acesa')) return; var a = rosto(), longe = Math.hypot(px * lan.clientWidth - a.x, py * lan.clientHeight - a.y), agora = Date.now();
  if (longe < a.raio) { if (!acerto) { ordem.textContent = 'Aí. Não mexe.'; acerto = setTimeout(acende, 1000); } return; }
  if (acerto) { clearTimeout(acerto); acerto = 0; ordem.textContent = 'Eu falei pra não mexer.'; ultima = agora; return; }
  if (agora - ultima > 1500) { ultima = agora; ordem.textContent = ORDENS[qual++ % ORDENS.length]; }
}
function acende() { clearTimeout(acerto); BQ.toc(1500, .03, .3, 'square', 700); lan.classList.add('acesa'); lan.removeAttribute('tabindex'); }
function dedo(e) { if (lan.classList.contains('acesa')) return; mexeu = true; var r = lan.getBoundingClientRect(); ilumina((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); confere(); }
lan.addEventListener('pointerdown', dedo); lan.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' || e.buttons) dedo(e); });
lan.addEventListener('keydown', function (e) { var k = { ArrowLeft: [-.07, 0], ArrowRight: [.07, 0], ArrowUp: [0, -.07], ArrowDown: [0, .07] }[e.key]; if (!k || lan.classList.contains('acesa')) return; e.preventDefault(); mexeu = true; ilumina(px + k[0], py + k[1]); confere(); });
$('acende').onclick = acende;
if (matchMedia('(hover:hover) and (pointer:fine)').matches) ordem.textContent = 'Ilumina aqui, pai. Passa o mouse.';
/* enquanto ninguem segura, a lanterna passeia sozinha pelos lugares errados */
function passeia(t) { if (mexeu || !vendo || lan.classList.contains('acesa')) { some = 0; return; } ilumina(.5 + .42 * Math.sin(t / 1500), .95 + .05 * Math.cos(t / 1050)); some = requestAnimationFrame(passeia); }
if (direto) lan.classList.add('acesa');
else if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vendo = e[e.length - 1].isIntersecting; if (vendo && !some && !calmo) some = requestAnimationFrame(passeia); }).observe(lan);
ilumina(px, py);

/* ---------- a chave de fenda volta pro lugar ---------- */
BQ.aoVer($('volta').querySelector('.quadro'), function () { $('volta').classList.add('devolvida'); if (!direto) setTimeout(function () { BQ.toc(520, .07, .3, 'triangle', 240); BQ.toc(1900, .05, .08, 'triangle'); }, calmo ? 0 : 640); }, .6);
})();
