/* BemQRer, cartao de Ano Novo: o que vai escrito no link e como se le.
   O cartao inteiro mora depois do # do endereco: [para quem, recado, quem assina, musica]. O navegador nao manda essa parte para servidor nenhum,
   e por isso cada cartao novo sai na hora, sem publicar nada. As regras estao so aqui: valem para o cartao, para a pagina de montar (fazer/) e para o gerador de casa (oficina\cartao_ano_novo.html). */
var Cartao = (function () {
'use strict';
var ATE = { para: 24, recado: 240, de: 30 }, FALTA = { para: 'Falta o nome de quem vai receber.', recado: 'Falta o recado.', de: 'Falta quem assina.' },
    EXEMPLO = { para: 'Bia', recado: 'Em 2026 a gente marcou onze cafés e tomou dois. Em 2027 eu passo aí com o pão de queijo, e você só precisa abrir a porta.', de: 'Tati', musica: 'rBrd_3VMC3c' };
/* e recado de uma pessoa para outra: link, telefone, @ e dinheiro nao entram, para ninguem usar o nosso endereco para golpe */
var NAO = [[/https?:|www\.|[a-z0-9]\.(com|net|org|br)(?![a-zà-ú])|[a-z0-9]\.(me|io|co|ly|gl|app|link|site|online|shop|store)\//i, 'um link'], [/@/, 'um @'], [/(\d[\s().-]*){9,}/, 'um número comprido, tipo telefone'], [/R\$|\bpix\b|\bboleto\b/i, 'dinheiro']];

/* tira espaco sobrando e letra invisivel. Emoji fica */
function limpa(t) { return String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b\u200c\u200e\u200f\u2028-\u202e\u2060-\u2069\ufeff]+/g, ' ').replace(/\s+/g, ' ').trim(); }
function conta(t) { return Array.from(limpa(t)).length; }
/* o que impede este campo de entrar no cartao, em uma frase. Vazio quando esta tudo certo */
function problema(campo, t) {
  var n = conta(t), i; if (!n) return FALTA[campo];
  if (n > ATE[campo]) return 'Passou do tamanho: cabem ' + ATE[campo] + ' letras, e aqui tem ' + n + '.';
  for (i = 0; i < NAO.length; i++) if (NAO[i][0].test(limpa(t))) return 'Aqui não pode ter ' + NAO[i][1] + '.';
  return '';
}
/* so toca musica da nossa lista (assets/cancoes.js), que aparece para escolher separada assim */
var GRUPOS = { ano: 'Ano Novo', todos: 'Serve pra todo mundo', amigos: 'Amigos', amor: 'Namorados', casar: 'Casamento', mae: 'Mãe', pai: 'Pai', avos: 'Avós', bicho: 'Bicho' };
function enche(s) {
  Object.keys(GRUPOS).forEach(function (g) { var o = document.createElement('optgroup'); o.label = GRUPOS[g]; CANCOES[g].forEach(function (m) { o.appendChild(new Option(m.nome + ', ' + m.de, m.id)); }); s.appendChild(o); });
  s.value = EXEMPLO.musica;
}
function musica(id) { var g, i; for (g in CANCOES) for (i = 0; i < CANCOES[g].length; i++) if (CANCOES[g][i].id === id) return CANCOES[g][i]; return null; }

function escreve(o) {
  var b = new TextEncoder().encode(JSON.stringify([limpa(o.para), limpa(o.recado), limpa(o.de), o.musica])), t = '';
  b.forEach(function (x) { t += String.fromCharCode(x); }); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
/* devolve o cartao, ou null se o link veio cortado ou mexido */
function le(s) {
  try {
    var t = atob(s.replace(/^#/, '').replace(/[^\w-].*$/, '').replace(/-/g, '+').replace(/_/g, '/')), b = new Uint8Array(t.length), i, l;
    for (i = 0; i < t.length; i++) b[i] = t.charCodeAt(i);
    l = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(b));
    var o = { para: limpa(l[0]), recado: limpa(l[1]), de: limpa(l[2]), musica: musica(l[3]) ? l[3] : EXEMPLO.musica };
    return problema('para', o.para) || problema('recado', o.recado) || problema('de', o.de) ? null : o;
  } catch (e) { return null; }
}
/* ?c marca o cartao de verdade: se o que vem depois do # se perder no caminho, a pagina avisa em vez de mostrar o exemplo */
function endereco(site, o) { return site + 'ano-novo/?c#' + escreve(o); }

/* o cartao nao fica guardado em lugar nenhum: para tirar um do ar, o codigo dele entra em anoNovo.tirados, no config.js. Vale para o texto, com qualquer musica */
function codigo(o) { var s = [o.para, o.recado, o.de].map(limpa).join('\n').toLowerCase(), n = 5381, i; for (i = 0; i < s.length; i++) n = (n * 33 ^ s.charCodeAt(i)) >>> 0; return n.toString(36); }

/* quem montou o cartao e veio ver como ficou ganha o caminho de volta. So a aba dele sabe disso: o link que ele manda e igual para todo mundo */
var GAVETA = 'bemqrer-cartao';
function meu(o) { try { return codigo(JSON.parse(sessionStorage.getItem(GAVETA))[0]) === codigo(o); } catch (e) { return false; } }

/* poe o cartao na pagina, antes de o tocador ler qual e a musica */
function poe() {
  var d = document, raiz = d.documentElement, real = /[?&]c(?=[=&]|$)/.test(location.search) || location.hash.length > 1, o = real ? le(location.hash) : EXEMPLO, m, f, p;
  if (real && o && BEMQRER.anoNovo.tirados.indexOf(codigo(o)) >= 0) { o = null; p = d.querySelectorAll('.cortado p'); p[0].textContent = 'Este cartão saiu do ar.'; p[1].remove(); }
  raiz.classList.add(!real ? 'exemplo-aberto' : o ? 'cartao-aberto' : 'link-cortado'); eu.atual = o; if (!real || !o) return;
  [].forEach.call(d.querySelectorAll('[data-para]'), function (e) { e.textContent = o.para; });
  d.getElementById('recado').textContent = o.recado; d.getElementById('assina').textContent = o.de;
  m = musica(o.musica); f = d.querySelector('.musica'); p = f.querySelector('.m-play');
  f.dataset.yt = m.id; f.dataset.nome = m.nome + ', ' + m.de; p.href = 'https://www.youtube.com/watch?v=' + m.id; p.setAttribute('aria-label', f.dataset.nome + '. Tocar pelo YouTube');
  p.querySelector('b').textContent = m.nome; p.querySelector('span').textContent = m.de; d.getElementById('qual').textContent = f.dataset.nome;
  if (!meu(o)) return; raiz.classList.add('cartao-meu'); p = d.querySelector('.exemplo'); p.firstChild.data = 'O seu cartão '; p = [p.querySelector('a'), d.getElementById('mandar')];
  p[0].textContent = 'Voltar pra mandar'; p[1].textContent = 'Voltar e mandar'; p[0].href = p[1].href = 'fazer/index.html';
}
var eu = { ATE: ATE, EXEMPLO: EXEMPLO, conta: conta, problema: problema, musica: musica, enche: enche, escreve: escreve, le: le, codigo: codigo, endereco: endereco, GAVETA: GAVETA, poe: poe, atual: null };
return eu;
})();
