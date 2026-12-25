(function () {
'use strict';
var d = document, $ = BQ.$, todos = BQ.todos, calmo = BQ.calmo;
var grade = $('grade'), secao = $('cruzada'), folha = d.querySelector('.folha'), fala = $('fala'), depois = $('depois'), dicas = $('dicas'), letra = $('letra'), essa = $('essa'), proxima = $('proxima'), todas = $('todas');
/* cada pista vira uma palavra na grade. fixo = letras que ja valem; dig = o que a pessoa esta digitando nas outras */
var P = todos('#pistas>li').map(function (li, i) { return { li: li, i: i, p: li.dataset.p, c: +li.dataset.c, fixo: [], cel: [], dig: '', ok: false }; }), atual = null;

/* ---------- monta a grade: 9 colunas, 6 linhas. A 2a coluna diz CASA e a 5a diz COMIGO ---------- */
grade.innerHTML = P.map(function (w) {
  for (var c = 0, h = ''; c < 9; c++) { var k = c - w.c, onde = ' style="grid-area:' + (w.i + 1) + '/' + (c + 1) + '"'; h += k < 0 || k >= w.p.length ? '<i' + onde + '></i>' : '<i' + onde + ' class="c' + (c === 4 || c === 1 && w.i < 4 ? ' v' : '') + (c === 4 && w.i === 5 ? ' fim-b' : '') + '" aria-hidden="true">' + (k ? '' : '<sup>' + (w.i + 1) + '</sup>') + '<b></b></i>'; }
  return h;
}).join('');
P.forEach(function (w) {
  w.cel = [].slice.call(grade.children, w.i * 9 + w.c, w.i * 9 + w.c + w.p.length);
});
P.forEach(function (w) {
  var e = d.createElement('input'); w.e = e; e.type = 'text'; e.autocomplete = 'off'; e.spellcheck = false; e.setAttribute('autocapitalize', 'characters'); e.setAttribute('autocorrect', 'off'); e.setAttribute('enterkeyhint', 'done');
  e.style.gridArea = (w.i + 1) + '/' + (w.c + 1) + '/auto/span ' + w.p.length; rotulo(w);
  e.addEventListener('focus', function () { mostra(w); }); e.addEventListener('blur', function () { pinta(w); });
  e.addEventListener('input', function () { digita(w); });
  e.addEventListener('keydown', function (k) { if (k.key === 'Enter' && w.ok) segue(); });
  grade.appendChild(e);
});
function rotulo(w) { w.e.setAttribute('aria-label', (w.i + 1) + ' horizontal, ' + w.p.length + ' letras. ' + (w.ok ? w.li.querySelector('.palavra').textContent : w.li.querySelector('.pista').lastChild.textContent.trim())); }
function livres(w) { var n = 0; for (var k = 0; k < w.p.length; k++) if (!w.fixo[k]) n++; return n; }

/* ---------- desenha a palavra a lapis ---------- */
function pinta(w) {
  var j = 0, ativo = d.activeElement === w.e && !w.ok, posto = false;
  w.cel.forEach(function (cel, k) {
    var b = cel.querySelector('b'), l = w.fixo[k] || k < w.volta ? w.p[k] : w.dig[j++] || '';
    if (b.textContent !== l) { b.textContent = l; b.className = l ? 'nova' : ''; }
    cel.classList.toggle('na', w === atual && !w.ok); cel.classList.toggle('dica', w.fixo[k] === 2);
    var vez = ativo && !l && !posto; cel.classList.toggle('cursor', vez); if (vez) posto = true;
  });
}
function mostra(w) {
  var antes = atual; atual = w; if (antes && antes !== w) pinta(antes);
  P.forEach(function (x) { x.li.classList.toggle('na', x === w); }); if (dicas.parentNode !== w.li) w.li.insertBefore(dicas, w.li.querySelector('.lembra')); pinta(w); botoes();
}
function botoes() {
  dicas.hidden = atual.ok; proxima.hidden = !atual.ok;
  proxima.textContent = P.every(function (x) { return x.ok; }) ? 'E as verticais?' : 'Próxima pista';
}

/* ---------- escreve, confere, apaga ---------- */
function digita(w) {
  if (w.ok) return;
  var t = w.e.value.normalize('NFD').replace(/[^A-Za-z]/g, '').toUpperCase(), n = livres(w); w.dig = t.slice(0, n); w.volta = 0; BQ.chia(.07, .06, 3400, 2600);
  if (t.length < n) return pinta(w);
  /* com letra ja no lugar, tem quem escreva so o que falta e tem quem escreva a palavra inteira de novo: valem os dois */
  if (t === w.p) return certo(w);
  if (n < w.p.length && w.p.indexOf(t) === 0 && !fecha(w)) { w.dig = ''; w.volta = t.length; return pinta(w); }
  pinta(w); confere(w);
}
function fecha(w) { var j = 0; return w.cel.every(function (c, k) { return w.fixo[k] || w.dig[j++] === w.p[k]; }); }
function confere(w) {
  var j = 0, erradas = [];
  w.cel.forEach(function (cel, k) { if (w.fixo[k]) return; if (w.dig[j++] === w.p[k]) w.fixo[k] = 1; else erradas.push(cel.querySelector('b')); });
  if (!erradas.length) return certo(w);
  /* o que estava no lugar certo fica; o resto vai na borracha */
  erradas.forEach(function (b) { b.className = 'sai'; }); w.dig = ''; w.e.value = ''; BQ.chia(.35, .1, 900, 500); fala.textContent = 'Passei a borracha no que não era.';
  setTimeout(function () { pinta(w); }, calmo ? 0 : 560);
}
function certo(w, quieto) {
  w.ok = true; w.dig = ''; w.e.value = ''; w.e.readOnly = true; w.e.tabIndex = -1; for (var k = 0; k < w.p.length; k++) w.fixo[k] = w.fixo[k] || 1; rotulo(w); w.li.classList.add('ok');
  pinta(w); if (quieto) return;
  BQ.toc(784, .22, .14, 'triangle'); setTimeout(function () { BQ.toc(1047, .3, .12, 'triangle'); }, 110);
  w.e.blur(); botoes(); fala.textContent = w.li.querySelector('.palavra').textContent + '. ' + w.li.querySelector('.lembra p:last-child').textContent;
  setTimeout(function () { if (!proxima.hidden) proxima.focus({ preventScroll: true }); if (!calmo) BQ.mostra(w.li, 'center'); }, 380);
}
letra.onclick = function () {
  var w = atual, k = 0; while (w.fixo[k]) k++; w.fixo[k] = 2; w.dig = ''; w.e.value = ''; BQ.chia(.1, .08, 3000, 2200);
  livres(w) ? (w.e.focus({ preventScroll: true }), pinta(w)) : certo(w);
};
essa.onclick = function () { for (var w = atual, k = 0; k < w.p.length; k++) w.fixo[k] = w.fixo[k] || 2; certo(w); };
function segue() {
  var falta = P.filter(function (x) { return !x.ok; }); if (!falta.length) return vira();
  var w = falta.filter(function (x) { return x.i > atual.i; })[0] || falta[0]; w.e.focus({ preventScroll: true }); mostra(w); BQ.mostra(folha, 'start');
}
proxima.onclick = segue;

/* ---------- as verticais ---------- */
function vira(quieto) {
  P.forEach(function (w) { w.cel.forEach(function (c) { c.classList.remove('na', 'cursor'); }); });
  grade.insertAdjacentHTML('beforeend', '<span class="risca" aria-hidden="true"></span><span class="risca" aria-hidden="true"></span><svg class="alianca" aria-hidden="true"><use href="#anel"/></svg><span class="duvida" aria-hidden="true">?</span>');
  depois.hidden = false; todas.hidden = dicas.hidden = true;
  if (quieto) { secao.classList.add('leu'); proxima.hidden = true; return; }
  var li = d.createElement('li'); li.className = 'na'; li.id = 'virada'; li.textContent = 'Agora lê de cima pra baixo.'; P.forEach(function (w) { w.li.classList.remove('na'); }); if (secao.classList.contains('tudo')) $('pistas').prepend(li); else $('pistas').appendChild(li);
  proxima.hidden = true; folha.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });
  setTimeout(function () {
    void grade.offsetWidth; secao.classList.add('leu'); BQ.chia(.9, .13, 1300, 800); setTimeout(function () { BQ.chia(1.2, .13, 1300, 700); }, calmo ? 0 : 1250);
    setTimeout(function () { BQ.toc(1568, 1.4, .13, 'sine'); BQ.toc(2349, 1.1, .06, 'sine'); }, calmo ? 0 : 2750);
  }, calmo ? 0 : 700);
  setTimeout(function () {
    fala.textContent = 'Na vertical está escrito: casa comigo?'; proxima.textContent = 'Li.'; proxima.hidden = false; proxima.focus({ preventScroll: true });
    proxima.onclick = function () { depois.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' }); };
  }, calmo ? 60 : 4700);
}

/* quem nao quer jogar ve tudo preenchido */
todas.onclick = function () {
  todas.hidden = dicas.hidden = proxima.hidden = true; if (atual) atual.li.classList.remove('na'); atual = null;
  var fila = []; P.forEach(function (w) { for (var k = 0; k < w.p.length; k++) if (!w.fixo[k]) fila.push([w, k]); w.dig = ''; w.e.value = ''; });
  BQ.mostra(folha, 'start');
  (function anda() {
    var x = fila.shift(); if (x) { x[0].fixo[x[1]] = 2; pinta(x[0]); BQ.chia(.05, .06, 3200, 2400); if (livres(x[0]) === 0) certo(x[0], true); return calmo ? anda() : setTimeout(anda, 75); }
    secao.classList.add('tudo'); setTimeout(vira, calmo ? 0 : 500);
  })();
};

/* ---------- a resposta ---------- */
var primeira = BQ.trilha, depoisDoSim = window.Musica && Musica('trilha2');
todos('#pergunta button').forEach(function (b) {
  b.onclick = function () {
    var g = $('sem-granola'), calma = b.hasAttribute('data-calma'); g.textContent = b.dataset.r || ''; g.hidden = !b.dataset.r;
    /* quem quer responder de viva voz nao ve alianca nem data: a tela so devolve o olhar */
    $('resposta').classList.add('disse'); $('resposta').classList.toggle('olhar', calma);
    (calma ? [523, 659] : [523, 659, 784, 1047]).forEach(function (f, i) { setTimeout(function () { BQ.toc(f, .5, .15, 'triangle'); }, i * 130); });
    if (depoisDoSim) setTimeout(function () { BQ.troca(calma ? primeira : depoisDoSim); }, calma ? 0 : 700);
    var s = $('sim'); s.focus({ preventScroll: true }); s.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: calma ? 'center' : 'start' });
  };
});

if (BQ.direto) { P.forEach(function (w) { certo(w, true); }); secao.classList.add('tudo'); vira(true); }
else { depois.hidden = true; mostra(P[0]); }
})();
