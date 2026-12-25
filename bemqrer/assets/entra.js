/* BemQRer: as pecas entram pelos lados e se encaixam quando aparecem na tela, e saem quando somem.
   data-vem="esq|dir|baixo|cai|gira|cresce"  de onde a peca vem.
   data-lados         em volta de varias pecas: uma vem da esquerda, a outra da direita. data-lados="baixo" manda todas virem de baixo.
   data-cena          grupo que fica parado: o css mexe nos filhos quando ele ganha a classe "in".
   data-fila="3"      as pecas de dentro chegam uma depois da outra, de 3 em 3.
   data-espera="1400" na capa: quantos milissegundos ela leva para sair da frente.
   Sem script, ou com "menos movimento" ligado no aparelho, nada se esconde. */
(function () {
'use strict';
var h = document.documentElement;
if (!('IntersectionObserver' in window) || !window.CSS || !CSS.supports('translate', '1px') || /\b(calmo|direto)\b/.test(h.className) || /[?&]quieto\b/.test(location.search)) return;
h.classList.add('move');

function todos(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
function arruma() {
  todos('[data-lados]').forEach(function (c) {
    var n = 0, um = c.dataset.lados;
    [].forEach.call(c.children, function (f) { if (!f.hasAttribute('data-vem') && !f.hasAttribute('data-cena') && !f.hasAttribute('data-parado')) f.dataset.vem = um || (n++ % 2 ? 'dir' : 'esq'); });
  });
  todos('[data-fila]').forEach(function (f) { var n = +f.dataset.fila || 99; todos('[data-vem]', f).forEach(function (p, i) { p.style.setProperty('--d', i % n); }); });
}
function olha() {
  function mexe(lista) {
    lista.forEach(function (e) {
      var p = e.target;
      if (e.isIntersecting) p.classList.add('in');
      /* quem vem de cima ou de baixo so se recolhe la embaixo da tela, senao ficaria piscando na borda */
      else if (e.boundingClientRect.top > innerHeight * .5 || /^(esq|dir)$/.test(p.dataset.vem || '')) p.classList.remove('in');
    });
  }
  /* a peca solta entra assim que aponta na tela; a cena espera aparecer um pedaco dela */
  var solta = new IntersectionObserver(mexe, { rootMargin: '60px 0px 0px 0px' }), cena = new IntersectionObserver(mexe, { rootMargin: '60px 0px -12% 0px' });
  todos('[data-vem]').forEach(function (p) { solta.observe(p); });
  todos('[data-cena]').forEach(function (p) { cena.observe(p); });
}
/* nos presentes, tudo espera a capa abrir */
function comeca() {
  var capa = document.getElementById('capa'); arruma();
  if (!capa || h.classList.contains('aberto')) return olha();
  var m = new MutationObserver(function () { if (h.classList.contains('aberto')) { m.disconnect(); setTimeout(olha, +capa.dataset.espera || 0); } });
  m.observe(h, { attributes: true, attributeFilter: ['class'] });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', comeca); else comeca();
})();
