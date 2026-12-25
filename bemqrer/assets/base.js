/* BemQRer: o que todo presente tem igual. Som, capa, barulhinhos e sorteio.
   Entra no fim da pagina, antes do pagina.js, que usa tudo pelo nome BQ:
   BQ.$('id')  BQ.todos('.x')  BQ.aoAbrir(f)  BQ.aoVer(peca, f)  BQ.toc(...)  BQ.chia(...)  BQ.mostra(peca) */
var BQ = (function () {
'use strict';
var d = document, raiz = d.documentElement, calmo = raiz.classList.contains('calmo'), direto = raiz.classList.contains('direto');
function $(i) { return d.getElementById(i); }
function todos(s, r) { return [].slice.call((r || d).querySelectorAll(s)); }

/* ---------- trilha ---------- */
var trilha = $('trilha'), som = $('som'), ligado = false, rampa = 0, ctx = null;
function volume(alvo, tempo, fim) {
  clearInterval(rampa); var de = trilha.volume, p = 0, n = Math.max(1, tempo / 60);
  rampa = setInterval(function () { p++; try { trilha.volume = Math.max(0, Math.min(1, de + (alvo - de) * p / n)); } catch (e) {} if (p >= n) { clearInterval(rampa); if (fim) fim(); } }, 60);
}
function tocar() {
  ligado = true; som.setAttribute('aria-pressed', 'true'); try { trilha.volume = 0; } catch (e) {}
  var p = trilha.play(); if (p && p.catch) p.catch(function () {}); volume(.75, 1800);
}
function calar() { ligado = false; som.setAttribute('aria-pressed', 'false'); volume(0, 500, function () { trilha.pause(); }); }
som.onclick = function () { ligado ? calar() : tocar(); };
d.addEventListener('visibilitychange', function () { if (!ligado) return; d.hidden ? trilha.pause() : trilha.play().catch(function () {}); });

/* ---------- barulhinhos: feitos na hora, so com o som ligado ---------- */
function mesa() {
  if (!ligado) return null;
  try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; } catch (e) { return null; }
}
/* uma nota curta, que pode escorregar ate outra */
function toc(freq, dura, forca, forma, ate) {
  var c = mesa(); if (!c) return; var t = c.currentTime, o = c.createOscillator(), g = c.createGain();
  o.type = forma || 'sine'; o.frequency.setValueAtTime(freq, t); if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dura);
  g.gain.setValueAtTime(forca || .3, t); g.gain.exponentialRampToValueAtTime(.001, t + dura); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dura + .03);
}
/* papel, lata, gaveta: um chiado filtrado */
function chia(dura, forca, freq, ate) {
  var c = mesa(); if (!c) return; var n = Math.ceil(c.sampleRate * dura), b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0), i;
  for (i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
  var t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = b; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(freq || 1800, t); if (ate) f.frequency.exponentialRampToValueAtTime(ate, t + dura);
  g.gain.setValueAtTime(forca || .2, t); g.gain.exponentialRampToValueAtTime(.001, t + dura); s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
}

/* ---------- capa ---------- */
var fila = [], capa = $('capa');
function aoAbrir(f) { raiz.classList.contains('aberto') ? f() : fila.push(f); }
$('abrir').onclick = function () {
  if (raiz.classList.contains('aberto')) return;
  tocar(); raiz.classList.add('aberto'); scrollTo(0, 0); $('pagina').focus({ preventScroll: true });
  setTimeout(function () { capa.classList.add('foi'); }, calmo ? 60 : +capa.dataset.some || 2400);
  fila.forEach(function (f) { f(); });
};
/* chama f uma vez so, quando a peca aparece na tela, com a capa ja aberta */
function aoVer(el, f, parte) {
  if (direto || !('IntersectionObserver' in window)) return f();
  aoAbrir(function () {
    setTimeout(function () {
      new IntersectionObserver(function (e, o) { if (e.some(function (x) { return x.isIntersecting; })) { o.disconnect(); f(); } }, { threshold: parte || .4 }).observe(el);
    }, calmo ? 0 : +capa.dataset.espera || 0);
  });
}
/* leva a tela ate a peca, so se ela nao estiver inteira a vista */
function mostra(el, onde) {
  var r = el.getBoundingClientRect(); if (r.top >= 0 && r.bottom <= innerHeight) return;
  el.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: onde || 'center' });
}
/* sorteio que da sempre o mesmo resultado para a mesma semente */
function sorte(s) { return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }

/* aberto com dois cliques no computador, "pasta/" precisa virar "pasta/index.html" */
if (location.protocol === 'file:') todos('a[href$="/"]').forEach(function (a) { a.href += 'index.html'; });

return { $: $, todos: todos, raiz: raiz, calmo: calmo, direto: direto, toc: toc, chia: chia, aoAbrir: aoAbrir, aoVer: aoVer, mostra: mostra, sorte: sorte };
})();
