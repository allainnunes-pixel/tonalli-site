/* BemQRer: pagina principal. O celular vem de presente.js, o ceu de ceu.js e o QR de qr.js */
(function () {
'use strict';
var d = document, $ = function (i) { return d.getElementById(i); }, todos = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
var F = window.BEMQRER || {}, calmo = Presente.calmo, G = Presente.gente;
function aoVer(el, fn, limite) { if (!('IntersectionObserver' in window)) { fn(true); return; } new IntersectionObserver(function (e) { fn(e[e.length - 1].isIntersecting); }, { threshold: limite || .2 }).observe(el); }

/* ---------- QR Codes: endereco certo onde quer que a pasta esteja ---------- */
/* o da margarida tem os quadradinhos de canto redondo. Os tres olhos ficam retos: com eles redondos o leitor falha */
function redondo(texto, nivel, rotulo) {
  var m = BemQR.matriz(texto, nivel), n = m.length, d = '', x, y;
  function c(x, y) { return x >= 0 && y >= 0 && x < n && y < n && m[y][x]; }
  for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
    if (!c(x, y)) continue;
    var olho = (x < 7 || x > n - 8) && y < 7 || x < 7 && y > n - 8, e = c(x - 1, y), r = c(x + 1, y), t = c(x, y - 1), b = c(x, y + 1), k = olho ? 0 : 0.5;
    var A = e || t ? 0 : k, B = r || t ? 0 : k, C = r || b ? 0 : k, D = e || b ? 0 : k, f = function (q, dx, dy) { return q ? 'a' + q + ' ' + q + ' 0 0 1 ' + dx * q + ' ' + dy * q : ''; };
    d += 'M' + (x + A) + ' ' + y + 'H' + (x + 1 - B) + f(B, 1, 1) + 'V' + (y + 1 - C) + f(C, -1, 1) + 'H' + (x + D) + f(D, -1, -1) + 'V' + (y + A) + f(A, 1, -1) + 'z';
  }
  return '<svg viewBox="0 0 ' + n + ' ' + n + '" role="img" aria-label="' + rotulo + '"><path fill="#4a0f2b" stroke="#4a0f2b" stroke-width=".03" d="' + d + '"/></svg>';
}
todos('[data-qr]').forEach(function (q) { q.innerHTML = 'redondo' in q.dataset ? redondo(BemQR.endereco(q.dataset.qr), q.dataset.nivel, q.dataset.rotulo) : BemQR.svg(BemQR.endereco(q.dataset.qr), { nivel: q.dataset.nivel || 'M', margem: +(q.dataset.margem || 4), fundo: 'nenhum', cor: '#4a0f2b', rotulo: q.dataset.rotulo || 'QR Code que abre o exemplo do Caio' }); });
if ($('onde') && F.endereco) $('onde').textContent = F.endereco.replace(/^https?:\/\//, '').replace(/\/$/, '');
/* o QR Code do cartao se monta sozinho: os quadradinhos chegam voando, cada um pro seu lugar */
(function () {
  var q = d.querySelector('.cartao-qr .qr'), foi = false; if (!q || !d.documentElement.classList.contains('move')) return;
  q.classList.add('montando');
  aoVer(q, function (v) {
    if (!v || foi) return; foi = true;
    var m = BemQR.matriz(BemQR.endereco(q.dataset.qr), 'M'), n = m.length, L = q.clientWidth, k = L / (n + 8), z = Math.min(2, window.devicePixelRatio || 1), c = d.createElement('canvas'), g = c.getContext('2d'), P = [], t0 = 0;
    c.className = 'voa'; c.width = c.height = Math.round(L * 3 * z); q.appendChild(c);
    m.forEach(function (l, y) { l.forEach(function (cheio, x) { if (!cheio) return; var a = Math.random() * 6.283, r = L * (.55 + Math.random() * .85); P.push([L + (x + 4) * k, L + (y + 4) * k, L * 1.5 + Math.cos(a) * r, L * 1.5 + Math.sin(a) * r, Math.random() * 650]); }); });
    function quadro(t) {
      if (!t0) t0 = t + 500; var falta = false; g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, L * 3, L * 3);
      P.forEach(function (p) {
        var u = Math.max(0, Math.min(1, (t - t0 - p[4]) / 950)), e = 1 - Math.pow(1 - u, 4); if (u < 1) falta = true; if (!u) return;
        g.globalAlpha = Math.min(1, u * 5); g.fillStyle = 'rgb(' + Math.round(255 - 181 * e) + ',' + Math.round(140 - 125 * e) + ',' + Math.round(166 - 123 * e) + ')';
        g.fillRect(p[2] + (p[0] - p[2]) * e, p[3] + (p[1] - p[3]) * e, k + .4, k + .4);
      });
      if (falta) requestAnimationFrame(quadro); else { q.classList.remove('montando'); q.removeChild(c); }
    }
    requestAnimationFrame(quadro);
  }, .5);
})();
/* aberto direto do PC (dois cliques), pasta nao abre sozinha */
if (location.protocol === 'file:') todos('a[href$="/"]').forEach(function (a) { a.setAttribute('href', a.getAttribute('href') + 'index.html'); });

/* ---------- a musica: a lista de famosas e o tocador do YouTube. Cada musica tem uma lampada, e acende a que esta no tocador ---------- */
var BULBO = '<svg class="bulbo" viewBox="0 -2 4 4" aria-hidden="true"><circle class="halo" cx="2" r="3.200" fill="url(#halo)"/><g transform="rotate(-90)"><path class="soq" d="M-.5-.4h1V1h-1z"/><path class="vid" d="M-.46.85C-1.200 1.450-1.250 3.100 0 3.150C1.250 3.100 1.200 1.450.46.850z"/></g></svg>';
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function cancao(m) { return m.nome + (m.de ? ', ' + m.de : ''); }
function Radio(caixa, op) {
  var quadro = caixa.querySelector('.musica'), lista = caixa.querySelector('.cordao'), capa = quadro.querySelector('.m-play'), som = Musica.nova(quadro, null), r = { som: som, atual: null, ouviu: false };
  function acende() { todos('li', lista).forEach(function (l) { var esta = !!r.atual && r.atual.id === l.dataset.id; l.classList.toggle('esta', esta); l.firstChild.setAttribute('aria-pressed', String(esta)); }); }
  function linha(m) { return '<li data-id="' + m.id + '"><button class="toca" type="button" aria-pressed="false">' + BULBO + '<span><b>' + esc(m.nome) + '</b>' + (m.de ? '<small>' + esc(m.de) + '</small>' : '') + '</span></button>' + (op.quero ? '<a class="quero-essa" href="#pedir">Quero essa</a>' : '') + '</li>'; }
  /* o que esta escrito no lencol, antes de tocar e para quem ouve a tela */
  r.poe = function (m) {
    r.atual = m; quadro.classList.toggle('vazia', !m); if (m) { capa.querySelector('b').textContent = m.nome; capa.querySelector('span').textContent = (m.de ? m.de + ', ' : '') + 'no YouTube'; capa.setAttribute('aria-label', cancao(m) + '. Tocar pelo YouTube'); som.troca(m.id, cancao(m)); }
    acende(); if (op.aoPor) op.aoPor(m); return r;
  };
  r.mostra = function (ms) { r.lista = ms; lista.innerHTML = ms.map(linha).join(''); acende(); return r; };
  /* a do link colado entra perto de onde a pessoa colou: no fim da lista no celular, no alto dela no computador */
  r.junta = function (m) { var outras = r.lista.filter(function (x) { return x.id !== m.id; }); return r.mostra(matchMedia('(min-width:960px)').matches ? [m].concat(outras) : outras.concat(m)); };
  r.para = function () { if (!som.paused) { som.pause(); barras(); } return r; };
  r.toca = function (m) {
    if (r.atual && r.atual.id === m.id && !som.paused) return r.para();
    if (!r.atual || r.atual.id !== m.id) r.poe(m); r.ouviu = true;
    var q = som.tela.getBoundingClientRect(); if (q.top < 62 || q.bottom > innerHeight) op.aVista ? op.aVista() : quadro.scrollIntoView({ block: 'center', behavior: calmo ? 'auto' : 'smooth' });
    som.play('vista'); return r;
  };
  lista.addEventListener('click', function (e) {
    var l = e.target.closest('li'), m = l && r.lista.filter(function (x) { return x.id === l.dataset.id; })[0]; if (!m) return;
    if (e.target.closest('.quero-essa')) op.quero(m); else r.toca(m);
  });
  som.addEventListener('play', function () { r.ouviu = true; barras(); }); som.addEventListener('pause', barras);
  som.addEventListener('erro', function (n) {
    barras(); if (r.atual && r.atual.colada) som.diz(n === 101 || n === 150 ? 'O YouTube não deixou esse vídeo tocar aqui. Tenta outra gravação da mesma música.' : n === 2 || n === 100 ? 'Não achei esse vídeo. Confere o link.' : 'Esse vídeo não abriu aqui.', true);
    else som.diz('Essa não abriu aqui. Tenta outra.', true);
  });
  return r;
}
function barras() { [hero, teste].forEach(function (p) { if (p) p.barra(); }); }
function tocando(r) { return function (m) { return !!(m && r.atual && r.atual.id === m.id && !r.som.paused); }; }
var hero, teste, grupo = 'amor', radio = Radio($('radio'), {
  quero: function (m) { radio.para(); pedida = m; form.elements.musica.value = cancao(m); mostra(); },
  aVista: function () { $('radio').scrollIntoView({ block: 'start', behavior: calmo ? 'auto' : 'smooth' }); }
});
function abreGrupo(g) {
  grupo = g; todos('[data-grupo]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.grupo === g)); }); radio.mostra(CANCOES[g]); if (!radio.ouviu) radio.poe(CANCOES[g][0]);
}
todos('[data-grupo]').forEach(function (b) { b.onclick = function () { abreGrupo(b.dataset.grupo); }; });
abreGrupo('amor');
/* saiu da parte das musicas, para de tocar: som sem botao a vista ninguem sabe desligar */
aoVer($('musicas'), function (v) { if (!v) radio.para(); }, .05);

/* ---------- abertura: o celular e o varal que passa por tras dele ---------- */
var fone1 = $('fone1'), pausa = $('pausa'), parado = calmo, naTela = true, ordem = ['amor', 'mae', 'bicho'], agora = 'amor';
hero = Presente(fone1, G.amor, { ouve: function (m) { if (tocando(radio)(m)) return radio.para(); abreGrupo(agora); radio.toca(m); }, tocando: tocando(radio), aoTocar: function () { para(true); }, aoAcabar: function () { gente(ordem[(ordem.indexOf(agora) + 1) % 3]); } });
d.documentElement.classList.add('vivo');
function para(sim) { parado = sim; pausa.setAttribute('aria-pressed', String(sim)); pausa.setAttribute('aria-label', sim ? 'Continuar o celular' : 'Pausar o celular'); hero.passeia(!sim && naTela); }
function gente(q) { agora = q; $('abre-este').href = { amor: 'casal/', mae: 'mae/', bicho: 'pet/' }[q] + (location.protocol === 'file:' ? 'index.html' : ''); todos('[data-quem]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.quem === q)); }); hero.apaga().troca(G[q]); setTimeout(function () { hero.acende().passeia(!parado && naTela); }, 420); }
todos('[data-quem]').forEach(function (b) { b.onclick = function () { gente(b.dataset.quem); }; });
pausa.onclick = function () { para(!parado); };
para(parado);

/* onde a peca fica depois de entrar: desconta o quanto ela ainda esta de lado */
function lugar(el) { var r = el.getBoundingClientRect(), t = (getComputedStyle(el).translate || '').split(' '), x = parseFloat(t[0]) || 0, y = parseFloat(t[1]) || 0; return { left: r.left - x, top: r.top - y, width: r.width, dx: x }; }
function ponto(p, t) { var u = 1 - t; return [0, 1].map(function (k) { return u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]; }); }
function fio(p, ts, ra, rb, i, grosso) {
  return '<path class="arame" fill="none" stroke-width="' + grosso + '" d="M' + p[0] + 'C' + p[1] + ' ' + p[2] + ' ' + p[3] + '"/>' + ts.map(function (t, n) { var q = ponto(p, t); return Presente.pende('noite', q[0], q[1], ra + (rb - ra) * t, i + n); }).join('');
}
/* no computador, o fio vai se esticando ate nenhuma lampada encostar na primeira linha do titulo */
function semTapar(s, W, x0, y, fim, ts) {
  var h = d.querySelector('h1'), r = d.createRange(), l, topo = lugar(h).top - s.top - 4, k = 1, p, xa = W * .14, xb = x0 - W * .16;
  function reta(x) { return 58 + (fim - 58) * (x + 30) / (x0 + 36); }
  function livre(t) { var q = ponto(p, t); return q[0] > l || q[1] + 3.6 * (9.5 - 5.3 * t) < topo; }
  r.selectNodeContents(h); l = r.getClientRects()[0].right - lugar(h).dx - s.left + 14;
  do { p = [[-30, 58], [xa, reta(xa) + (168 - reta(xa)) * k], [xb, reta(xb) + (y + 118 - reta(xb)) * k], [x0 + 6, fim]]; k -= .05; } while (k > 0 && !ts.every(livre));
  return p;
}
var varal = $('fio-grande'), antes = 0, LUZES = [.055, .175, .3, .425, .55, .675, .8, .915];
function estica() {
  var s = varal.parentNode.getBoundingClientRect(), f = lugar(fone1), W = s.width, em = f.width / 21.24, x0 = f.left - s.left, x1 = x0 + f.width, y = f.top - s.top + .62 * em, h;
  if (!W || !f.width) return;
  varal.setAttribute('viewBox', '0 0 ' + W + ' ' + s.height);
  if (innerWidth >= 960) {
    antes = 8; h = fio(semTapar(s, W, x0, y, y + 1.83 * em, LUZES), LUZES, 9.5, 4.2, 0, 2.6) +
      fio([[x1 - 6, y + 2.15 * em], [x1 + (W - x1) * .35, y + 3.6 * em], [x1 + (W - x1) * .7, y + 2.6 * em], [W + 30, y - 40]], [.22, .5, .78], 4.6, 8, 14, 2.6);
  } else {
    antes = 5; h = fio([[-12, 56], [W * .3, 84], [W * .7, 84], [W + 12, 54]], [.09, .3, .5, .7, .91], 4.4, 4.4, 0, 2) + fio([[-12, y - 18], [x0 * .4, y + 8], [x0 * .7, y + 20], [x0 + 5, y + 1.83 * em]], [], 1, 1, 0, 2) + fio([[x1 - 5, y + 2.15 * em], [x1 + 8, y + 2.2 * em], [x1 + 16, y + 20], [W + 12, y - 10]], [], 1, 1, 0, 2);
  }
  varal.innerHTML = h;
}
estica(); addEventListener('load', estica); if (d.fonts && d.fonts.ready) d.fonts.ready.then(estica);
var espera; addEventListener('resize', function () { clearTimeout(espera); espera = setTimeout(function () { estica(); hero.refaz(); teste.refaz(); ceuPeca(); }, 160); });
setTimeout(function () { varal.classList.add('aceso'); setTimeout(function () { hero.acende().passeia(!parado); }, calmo ? 0 : antes * 110); }, calmo ? 0 : 800);
aoVer(fone1, function (v) { naTela = v; hero.passeia(v && !parado); });
(function () { var t = d.querySelector('.topo'), f = function () { t.classList.toggle('desceu', scrollY > 24 + d.querySelector('.previa').offsetHeight + $('faixa-ano').offsetHeight); }; addEventListener('scroll', f, { passive: true }); f(); })();

/* ---------- o link que a pessoa cola ---------- */
function idDoYouTube(t) { var m = t.match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:\S*?&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})(?![\w-])/i); return m ? m[1] : ''; }
$('colar').onsubmit = function (e) {
  e.preventDefault(); var x = $('c-link').value.trim(), id = idDoYouTube(x), n = $('n-colar'), a; n.textContent = ''; n.classList.toggle('ruim', !id);
  if (id) { $('c-link').value = ''; $('c-link').blur(); folhaVolta(); if (radio.atual && radio.atual.id === id && !radio.som.paused) return; var m = radio.lista.filter(function (y) { return y.id === id; })[0] || { id: id, nome: 'A música do seu link', de: '', colada: true }; if (m.colada) radio.junta(m); radio.toca(m); return; }
  if (!x) { n.textContent = 'Falta o link. No YouTube, toca em Compartilhar e depois em Copiar link.'; return; }
  n.textContent = (/spotify|deezer|apple\.com/i.test(x) ? 'Aqui só toca do YouTube. Procura a mesma música lá' : 'Isso não parece link do YouTube. Lá, toca em Compartilhar e depois em Copiar link') + '. Se preferir, '; a = d.createElement('a'); a.href = '#pedir'; a.textContent = 'escreve o nome no pedido'; n.append(a, '.');
  a.onclick = function () { pedida = null; form.elements.musica.value = x.slice(0, 160); mostra(); };
};
/* enquanto a pessoa escreve, o lencol solta do alto da tela: no celular o teclado ja ocupa metade */
/* enquanto a pessoa cola, a folha do tocador sai da frente. So volta quando o toque termina: antes disso ela cobriria o botao Tocar no celular baixo */
var voltaFolha = 0;
function folhaVolta() { clearTimeout(voltaFolha); $('radio').classList.remove('colando'); }
$('colar').addEventListener('focusin', function () { clearTimeout(voltaFolha); $('radio').classList.add('colando'); });
$('colar').addEventListener('focusout', function () { clearTimeout(voltaFolha); voltaFolha = setTimeout(folhaVolta, 400); });
/* o nome verdadeiro do video so da pra saber depois que ele abre */
radio.som.addEventListener('play', function () { var m = radio.atual, t = m && m.colada && radio.som.titulo; if (t && t !== m.nome) { m.nome = t; radio.mostra(radio.lista); } });

/* ---------- agora com voces ---------- */
var CAPITAIS = 'Aracaju,-10.91,-37.07,Maceio;Belém,-1.46,-48.49,Belem;Belo Horizonte,-19.92,-43.94;Boa Vista,2.82,-60.67,Boa_Vista;Brasília,-15.79,-47.88;Campo Grande,-20.47,-54.62,Campo_Grande;Cuiabá,-15.6,-56.1,Cuiaba;Curitiba,-25.43,-49.27;Florianópolis,-27.59,-48.55;Fortaleza,-3.73,-38.52,Fortaleza;Goiânia,-16.69,-49.25;João Pessoa,-7.12,-34.86,Fortaleza;Macapá,.03,-51.07,Belem;Maceió,-9.67,-35.74,Maceio;Manaus,-3.12,-60.02,Manaus;Natal,-5.79,-35.21,Fortaleza;Palmas,-10.18,-48.33,Araguaina;Porto Alegre,-30.03,-51.23;Porto Velho,-8.76,-63.9,Porto_Velho;Recife,-8.05,-34.88,Recife;Rio Branco,-9.97,-67.81,Rio_Branco;Rio de Janeiro,-22.91,-43.17;Salvador,-12.97,-38.5,Bahia;São Luís,-2.53,-44.3,Fortaleza;São Paulo,-23.55,-46.63;Teresina,-5.09,-42.8,Fortaleza;Vitória,-20.32,-40.34'.split(';').map(function (c) { c = c.split(','); return [c[0], +c[1], +c[2], 'America/' + (c[3] || 'Sao_Paulo')]; });
var NOITE = 'O céu daquela noite', NASCI = 'O céu do dia em que eu nasci';
/* o que aparece no celular enquanto a pessoa nao poe a foto dela */
var CENARIO = {
  noite: { foto: 'n', luz: { capa: 1, conta: 1, fim: 1 }, vaga: 'duas cadeiras e uma fogueira', alt: ['Duas cadeiras de acampamento vazias em volta de uma fogueira, debaixo de um varal de lâmpadas.', 'Fogueira acesa.', 'Varal de lâmpadas entre as árvores.'] },
  mesa: { foto: 'c', luz: {}, vaga: 'a mesa já está posta', alt: ['Uma mesa de cozinha com um prato de pastéis, farinha e um vaso azul.', 'Rodelas de massa abertas numa tábua.', 'Farinha e um rolo de massa em cima da mesa.'] },
  cafe: { foto: 'p', luz: { conta: 1, fim: 1 }, vaga: 'o café já está pronto', alt: ['Uma cafeteira e uma caneca de café em cima de um toco, perto da fogueira.', 'Fogueira acesa.', 'Varal de lâmpadas entre as árvores.'] },
  quintal: { foto: 'g', luz: {}, vaga: 'alguém passou por aqui', alt: ['Pegadas acesas num gramado.', 'Duas pegadas acesas no gramado.', 'Uma pegada acesa no gramado.'] }
};
var TIPOS = {
  amor: { rotulo: 'Juntos há', data: 'Desde quando vocês estão juntos?', para: 'Nome do seu amor', ceuFrase: NOITE, fim: 'Agora olha pra mim.', pedido: 'quem eu namoro',
    ideias: ['Você conta a mesma história toda festa. Eu rio toda vez, e não é por educação.', 'Você dorme em dois minutos e eu fico ali, ouvindo. É a parte mais calma do meu dia.', 'Eu finjo que não sei fazer o café só pra você levantar primeiro.'] },
  mae: { cena: 'mesa', rotulo: 'Minha mãe há', data: 'Que dia você nasceu?', para: 'Nome dela', ceuFrase: NASCI, fim: 'Agora me liga, mãe.', pedido: 'minha mãe', saudacao: 'Mãe,',
    ideias: ['Eu ligo pra perguntar da receita. A receita eu já sei.', 'Eu ainda levo casaco quando a senhora manda. Mesmo no calor. Mesmo longe.', 'Toda vez que eu dobro uma toalha, dobro do seu jeito.'] },
  pai: { cena: 'cafe', rotulo: 'Meu pai há', data: 'Que dia você nasceu?', para: 'Nome dele', ceuFrase: NASCI, fim: 'Agora me liga, pai.', pedido: 'meu pai', saudacao: 'Pai,',
    ideias: ['Toda vez que eu confiro se o gás está fechado, sou você.', 'Você nunca falou que tinha orgulho. Falou que o carro estava sem óleo e trocou pra mim.', 'Eu guardei aquele parafuso que você disse que um dia ia servir. Serviu.'] },
  amigo: { rotulo: 'Amigos há', data: 'Desde quando vocês se conhecem?', para: 'Nome do amigo ou da amiga', ceuFrase: NOITE, fim: 'Agora responde a minha mensagem.', pedido: 'um amigo',
    ideias: ['A gente some três meses e volta no meio da frase.', 'Você foi me buscar às quatro da manhã e só perguntou se eu tinha jantado.', 'Metade das minhas histórias boas começa com você tendo uma ideia ruim.'] },
  bicho: { cena: 'quintal', rotulo: 'Em casa há', data: 'Que dia chegou em casa?', para: 'Nome do bicho', ceuFrase: NOITE, fim: 'Isso merece um petisco.', pedido: 'meu bicho',
    ideias: ['Você ronca mais alto que a televisão. Eu abaixo a televisão.', 'Eu comprei a caminha mais cara da loja. Você gostou da caixa.', 'Tem pelo seu numa roupa que eu comprei ontem e nem tirei da sacola.'] },
  outra: { rotulo: 'Faz', data: 'Qual foi o dia importante?', para: 'Nome de quem vai ganhar', ceuFrase: NOITE, fim: 'Era isso que eu queria te falar.', pedido: 'outra pessoa',
    ideias: ['Eu podia ter mandado um áudio. Achei pouco.', 'Você fez uma coisa por mim e nem lembra. Eu lembro o dia e a roupa.', 'Tem gente que muda a semana da gente num cafezinho. Foi numa quinta.'] }
};
var ft = $('teste'), PASSOS = ['quem', 'nomes', 'data', 'fotos', 'frase', 'musica', 'pronto'], ULTIMO = PASSOS.length - 1, passo = 0, vazio = { quem: 'amor', foto: 'n', luz: CENARIO.noite.luz, alt: CENARIO.noite.alt, titulo: 'Faltam vocês.', sub: CENARIO.noite.vaga, rotulo: 'Juntos há', desde: '2023-08-19', hora: '00:00', horaCeu: '21:00', lugar: Presente.BH, legendas: ['uma sua aqui', 'outra aqui', 'e a preferida aqui'], carta: '', fim: 'Era isso.' };
var radioT = Radio($('tmusica'), { aoPor: function (m) { $('testar').classList.toggle('com-musica', !!m); if (teste) teste.leve({ musica: m }); } }), grupoT = '';
teste = Presente($('fone2'), vazio, { ouve: function (m) { radioT.toca(m); }, tocando: tocando(radioT), aoTocar: function () { teste.passeia(false); }, aoFechar: function () { teste.passeia(true); $('cheia').focus(); } }).acende();
/* as famosas mudam com a pessoa. Trocou de pessoa, a musica escolhida cai fora */
function famosas() { var g = { amigo: 'amigos', outra: 'todos' }[valor('tquem')] || valor('tquem') || 'amor'; if (g === grupoT) return; grupoT = g; radioT.para().poe(null).mostra(CANCOES[g].slice(0, 6)); }
aoVer($('testar'), function (v) { if (!v) radioT.para(); }, .05);
function campo(n) { return ft.elements[n]; }
function valor(n) { return campo(n).value.trim(); }
function tipo() { return TIPOS[valor('tquem')] || TIPOS.amor; }
function cenario() { return CENARIO[tipo().cena || 'noite']; }
function lampadas(svg, n, i0) { svg.innerHTML = fio([[-6, 8], [130, 30], [270, 30], [406, 6]], Array.apply(0, { length: n }).map(function (_, i) { return .1 + i * .8 / (n - 1); }), 5.6, 5.6, i0 || 0, 2); }
lampadas($('luzes'), ULTIMO);
todos('#luzes .lamp').forEach(function (l) { l.style.setProperty('--i', 0); });
$('tlugar').innerHTML = CAPITAIS.map(function (c, i) { return '<option value="' + i + '"' + (c[0] === 'Belo Horizonte' ? ' selected' : '') + '>' + c[0] + '</option>'; }).join('');
campo('tdata').max = new Date(Date.now() - 108e5).toISOString().slice(0, 10);

function textos() {
  var q = valor('tquem') || 'amor', t = tipo(), de = valor('tde'), pa = valor('tpara'), dt = campo('tdata').value, duplo = q === 'amor' || q === 'amigo', x = { quem: q, rotulo: t.rotulo, de: de, para: pa, ceuFrase: t.ceuFrase, fim: t.fim, saudacao: t.saudacao || '' };
  if (!de && !pa) { x.titulo = q === 'mae' ? 'Mãe,' : q === 'pai' ? 'Pai,' : 'Faltam vocês.'; x.sub = cenario().vaga; }
  else if (duplo) { x.titulo = [de || 'Você', pa || '...']; x.sub = dt ? 'desde ' + Presente.extenso(dt) : 'falta o dia'; }
  else { x.titulo = t.saudacao || pa || '...'; x.sub = de ? 'feito por ' + de : 'tem uma coisa aqui'; }
  x.carta = valor('tfrase'); return x;
}
function pessoa() {
  var t = textos(), c = cenario(); if ((teste.dados.fotos || []).length || teste.dados.foto === c.foto) return teste.leve(t, 'capa');
  t.foto = c.foto; t.luz = c.luz; t.alt = c.alt; teste.muda(t, 'capa');
}
function erro(p, t) { var n = p.querySelector('.nota'); if (!n.dataset.antes) n.dataset.antes = n.textContent; n.textContent = t || n.dataset.antes; n.classList.toggle('ruim', !!t); }
function mostraPasso(n, foco) {
  passo = n; var p = PASSOS[n]; todos('[data-passo]', ft).forEach(function (f) { f.hidden = f.dataset.passo.split(' ').indexOf(p) < 0; }); if (p === 'musica') famosas(); else if (p !== 'pronto') radioT.para(); if (p === 'pronto' && !radioT.atual) $('tmusica').hidden = true;
  $('testar').classList.toggle('na-musica', p === 'musica'); $('testar').classList.toggle('no-pronto', p === 'pronto');
  todos('#luzes .lamp').forEach(function (l, i) { l.parentNode === $('luzes') && l.classList.toggle('ligada', i < n); });
  $('quantas').textContent = n === 0 ? 'Nenhuma luz acesa ainda' : n === 1 ? '1 luz acesa, faltam ' + (ULTIMO - 1) : n < ULTIMO ? n + ' luzes acesas, falta' + (n === ULTIMO - 1 ? ' 1' : 'm ' + (ULTIMO - n)) : 'As ' + ULTIMO + ' luzes acesas';
  $('tvolta').hidden = n === 0; $('tvolta').textContent = n === ULTIMO ? 'Mudar alguma coisa' : 'Voltar'; $('tsegue').hidden = n === ULTIMO; $('tsegue').textContent = n === ULTIMO - 1 ? 'Acender' : 'Próxima';
  if (foco) naPergunta();
}
/* no celular a tela para com o presente em cima e a pergunta embaixo; no computador desce so o bastante pra aparecerem os botoes */
function naPergunta(vem) {
  var q = ft.querySelector('[data-passo="' + PASSOS[passo] + '"]'), alvo = q.querySelector('legend,h3') || q, y = d.querySelector('.bancada').getBoundingClientRect().top; alvo.tabIndex = -1; alvo.focus({ preventScroll: true });
  if (innerWidth < 960) { if (Math.abs(y - 78) > (vem ? 4 : 30)) scrollTo({ top: scrollY + y - 78, behavior: calmo ? 'auto' : 'smooth' }); return; }
  var alto = alvo.getBoundingClientRect().top - 96, falta = $('anda').getBoundingClientRect().bottom + 22 - innerHeight, k = alto < 0 ? alto : Math.max(0, Math.min(alto, falta));
  if (k) scrollBy({ top: k, behavior: calmo ? 'auto' : 'smooth' });
}
todos('a[href="#testar"]').forEach(function (a) { a.addEventListener('click', function (e) { if (innerWidth < 960) { e.preventDefault(); naPergunta(true); } }); });
if (location.hash === '#testar') addEventListener('load', function () { setTimeout(function () { naPergunta(true); }, 60); });
function segue() {
  var p = PASSOS[passo], caixa = ft.querySelector('[data-passo="' + p + '"]');
  if (p === 'quem') { if (!valor('tquem')) { campo('tquem')[0].checked = true; } $('r-data').textContent = tipo().data; $('r-para').textContent = tipo().para; pessoa(); }
  if (p === 'nomes') teste.leve(textos(), 'capa');
  if (p === 'data') { var x = campo('tdata').value; if (!x) return erro(caixa, 'Falta o dia. Se não lembrar, chuta: dá pra mudar depois.'); if (x > campo('tdata').max || x < '1920-01-01') return erro(caixa, 'Essa data não deu certo. Confere o ano.'); erro(caixa); doDia('ceu'); }
  if (p === 'fotos') teste.vai('carta');
  if (p === 'musica') { teste.passeia(false).apaga().vai('capa'); setTimeout(function () { teste.acende().passeia(true); }, calmo ? 0 : 650); }
  mostraPasso(passo + 1, true);
}
function doDia(cena) { var x = campo('tdata').value; if (!x || x > campo('tdata').max || x < '1920-01-01') return; var t = textos(); t.desde = x; t.lugar = CAPITAIS[+valor('tlugar')]; teste.leve(t, cena); if (cena === 'ceu') teste.vai('ceu'); }
ft.onsubmit = function (e) { e.preventDefault(); if (passo < ULTIMO) segue(); };
$('tvolta').onclick = function () { teste.passeia(false).acende(); if (passo === ULTIMO) teste.vai('capa'); mostraPasso(passo === ULTIMO ? 0 : passo - 1, true); };
todos('.fichas label', ft.querySelector('[data-passo=quem]')).forEach(function (l) { l.addEventListener('click', function (e) { if (e.target.tagName !== 'INPUT' || e.detail) setTimeout(function () { if (passo === 0) segue(); }, 180); }); });
campo('tquem').forEach(function (r) { r.addEventListener('change', pessoa); });
['tde', 'tpara'].forEach(function (n) { campo(n).addEventListener('input', function () { teste.leve(textos(), 'capa'); }); });
campo('tdata').addEventListener('change', function () { erro(ft.querySelector('[data-passo=data]')); doDia('conta'); });
campo('tlugar').addEventListener('change', function () { doDia('ceu'); });
campo('tfrase').addEventListener('input', function () { teste.leve(textos(), 'carta'); });
var nIdeia = 0; $('ideia').onclick = function () { var l = tipo().ideias; campo('tfrase').value = l[nIdeia++ % l.length]; this.textContent = 'Me dá outra'; teste.leve(textos(), 'carta'); };
/* as fotos ficam no aparelho: so diminui e mostra */
function encolhe(arq) {
  return new Promise(function (ok, ruim) {
    var u = URL.createObjectURL(arq), im = new Image();
    im.onload = function () { var k = Math.min(1, 1100 / Math.max(im.naturalWidth, im.naturalHeight)), c = d.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(function (b) { if (b) ok({ u: URL.createObjectURL(b), r: c.width / c.height }); else ruim(); }, 'image/jpeg', .86); };
    im.onerror = function () { URL.revokeObjectURL(u); ruim(); }; im.src = u;
  });
}
$('tfotos').onchange = function () {
  var arqs = [].slice.call(this.files, 0, 3), n = $('n-fotos'), boas = []; if (!arqs.length) return; n.classList.remove('ruim'); n.textContent = 'Pendurando...';
  arqs.reduce(function (p, a) { return p.then(function () { return encolhe(a).then(function (u) { boas.push(u); }, function () {}); }); }, Promise.resolve()).then(function () {
    /* a mais em pe vira capa, a mais larga vai na revelada grande */
    boas.sort(function (a, b) { return a.r - b.r; });
    if (!boas.length) { n.classList.add('ruim'); n.textContent = 'Essa foto não abriu aqui. Tenta outra, em JPG ou PNG.'; return; }
    (teste.dados.fotos || []).forEach(function (u) { URL.revokeObjectURL(u); });
    n.textContent = (boas.length === 1 ? '1 foto pendurada' : boas.length + ' fotos penduradas') + (boas.length < arqs.length ? ' (uma não abriu)' : '') + '. Elas não saíram deste aparelho.';
    var t = textos(); t.fotos = boas.map(function (x) { return x.u; }); t.razao = boas.map(function (x) { return x.r; }); t.legendas = ['essa aqui', boas[1] ? 'e essa' : 'uma sua aqui', boas[2] ? 'a minha preferida' : 'e a preferida aqui']; t.alt = ['Sua foto', 'Sua foto', 'Sua foto']; teste.muda(t, 'varal');
  });
};
todos('[name=tvaral]').forEach(function (r) { r.onchange = function () { teste.passeia(false).muda({ varal: r.value }, 'capa'); teste.passeia(true); }; });
$('cheia').onclick = function () { teste.cheia(true); };
d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('fone2').classList.contains('cheia')) teste.cheia(false); });
aoVer($('fone2'), function (v) { if (passo === ULTIMO && !$('fone2').classList.contains('cheia')) teste.passeia(v); });

/* ---------- exemplos: cada celular mostra as tres telas uma vez quando aparece. So troca para foto que ja chegou, senao a tela ficaria preta na internet lenta ---------- */
todos('.vitrine:not(.abajur)').forEach(function (v) {
  var relogios = [], viu = false, fotos = v.querySelectorAll('img');
  function roda() { relogios.forEach(clearTimeout); relogios = []; if (calmo) return; fotos.forEach(function (f) { f.loading = 'eager'; }); [1, 2, 0].forEach(function (k, n) { relogios.push(setTimeout(function () { if (fotos[k].naturalWidth) v.style.setProperty('--k', k); }, 1500 * (n + 1))); }); }
  aoVer(v, function (s) { if (s && !viu) { viu = true; roda(); } }, .55); v.parentNode.addEventListener('mouseenter', roda); v.parentNode.addEventListener('focus', roda);
});

/* nos precos vai so o nome de quem vende; o documento, o endereco e o e-mail ficam no fim da pagina (comum.js) */
if (!F.demonstracao && F.vendedor) todos('.vende-nome').forEach(function (s) { s.textContent = F.vendedor.nome; });

/* ---------- o presente de verdade: o endereco mora no config.js, e desligado la nao sobra nem o link ---------- */
if (F.exemploReal.ligado) {
  todos('[data-real]').forEach(function (a) { a.href = F.exemploReal.link; });
  todos('.qr-real').forEach(function (q) { q.innerHTML = BemQR.svg(F.exemploReal.link, { nivel: 'Q', margem: 4, fundo: 'nenhum', cor: '#1b0f0a', rotulo: 'QR Code que abre o presente da Duda' }); });   // parado: este nao se monta voando
  (function (s) { s.add(new Option('da Duda, com o abajur'), s.options[1]); })(d.querySelector('[name=jeito]'));
}

/* ---------- cartao de Ano Novo: doze luzes no alto, como no cartao. O pedido e pelo Instagram, quando ele existir no config.js ---------- */
(function () {
  var s = $('fio-ano'), DOZE = Array.apply(0, { length: 12 }).map(function (_, i) { return .05 + i * .9 / 11; }); if (!s.clientWidth) return;
  function estende() { var W = s.clientWidth, g = innerWidth >= 960; s.setAttribute('viewBox', '0 0 ' + W + ' 110'); s.innerHTML = fio([[-12, 16], [W * .3, g ? 92 : 56], [W * .7, g ? 92 : 56], [W + 12, 10]], DOZE, g ? 7.5 : 4.4, g ? 7.5 : 4.4, 0, g ? 2.6 : 2); }
  estende(); addEventListener('resize', estende); aoVer(s, function (v) { if (v) s.classList.add('aceso'); }, .6);
  if (F.instagram) { var a = d.createElement('a'); a.className = 'botao ouro'; a.href = 'https://www.instagram.com/' + F.instagram + '/'; a.rel = 'noopener'; a.textContent = 'Pedir no Instagram'; $('ano-insta').replaceChildren(a); }
  else $('ano-insta').innerHTML = '<span class="aviso-demo">O nosso Instagram abre em breve.</span>';
})();

/* ---------- o que vai dentro ---------- */
var LAPINHA = G.amor;
function ceuPeca() { var c = $('ceu-peca'); if (c.clientWidth) Ceu.desenha(c, Ceu.ve({ data: LAPINHA.desde, hora: LAPINHA.hora, lat: LAPINHA.lugar[1], lon: LAPINHA.lugar[2], fuso: LAPINHA.lugar[3] }), { tamanho: c.clientWidth, raio: .9, cores: Presente.CEU, letra: 'Quicksand,sans-serif' }); }
ceuPeca(); if (d.fonts && d.fonts.ready) d.fonts.ready.then(ceuPeca);
function rola() {
  var r = Presente.passou(LAPINHA.desde, LAPINHA.hora), u = [['ano', 'anos'], ['mês', 'meses'], ['dia', 'dias']], h = '';
  u.forEach(function (n, i) { if (r[i]) h += '<b>' + r[i] + '<i>' + n[r[i] === 1 ? 0 : 1] + '</i></b>'; });
  $('rolando').innerHTML = h + '<small><span class="hms">' + r[3] + ' h ' + ('0' + r[4]).slice(-2) + ' min ' + ('0' + r[5]).slice(-2) + ' s</span> desde a noite em que a Nina conheceu o Caio</small>';
}
var tic; aoVer($('rolando'), function (v) { clearInterval(tic); if (v) { rola(); tic = setInterval(rola, 1000); } }); rola();
(function () {
  var cx = $('segredos'), t = $('segredo'), S = ['Eram duas cadeiras. Você sempre levava duas, mesmo indo sozinho.', 'O café era horrível. Pedi mais, pra ter motivo de ficar.', 'Você trocou a janta comigo sem falar nada e comeu a queimada.', 'Às duas da manhã você achou Saturno de verdade. Eu chorei e botei a culpa na fumaça.', 'Meu pai te chama de moço do poste até hoje.', 'A segunda cadeira é minha.'];
  [[.1306, .0641], [.2915, .0834], [.436, .0972], [.6681, .0934], [.777, .0809], [.896, .068]].forEach(function (p, i) {
    var b = d.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Acender a lâmpada ' + (i + 1)); b.style.left = p[0] * 100 + '%'; b.style.top = p[1] * 100 + '%';
    b.onclick = function () { b.setAttribute('aria-pressed', 'true'); t.textContent = S[i]; cx.style.setProperty('--claro', (.62 + .38 * todos('button[aria-pressed=true]', cx).length / 6).toFixed(2)); }; cx.appendChild(b);
  });
})();

/* ---------- precos: o plano indicado tem as luzes acesas ---------- */
todos('[data-luzes]').forEach(function (s) { lampadas(s, +s.dataset.luzes); aoVer(s, function (v) { if (v) s.classList.add('aceso'); }, .6); });

/* ---------- mini video: toca aqui mesmo. Um som por vez: ele cala a musica e a musica cala ele ---------- */
(function () {
  var caixa = $('filme'), filme = caixa.querySelector('video'), capa = caixa.querySelector('.m-play');
  filme.controls = false;
  capa.addEventListener('click', function () { caixa.classList.add('m-on'); filme.controls = true; filme.focus({ preventScroll: true }); var p = filme.play(); if (p && p.catch) p.catch(function () {}); });
  filme.addEventListener('play', function () { radio.para(); radioT.para(); });
  filme.addEventListener('ended', function () { if (d.fullscreenElement === filme) d.exitFullscreen(); caixa.classList.remove('m-on'); filme.controls = false; filme.load(); });
  [radio, radioT].forEach(function (r) { r.som.addEventListener('play', function () { filme.pause(); }); });
  aoVer(caixa, function (v) { if (!v) filme.pause(); }, .05);
})();

/* ---------- pedido: so monta a mensagem ---------- */
var form = $('pedido'), msg = $('mensagem'), aviso = $('aviso'), doTeste = '', pedida = null;
function v(n) { return form.elements[n].value.trim(); }
function texto() {
  var l = ['Oi! Quero um BemQRer.', 'É pra ' + v('quem') + (v('nome') ? ': ' + v('nome') : '') + '.'];
  if (v('de')) l.push('Meu nome é ' + v('de') + '.');
  if (v('jeito')) l.push('Gostei do jeito: ' + v('jeito') + '.');
  var filme = form.elements.video.checked, preco = (v('plano').match(/(\d+),(\d+)/) || [])[0];
  l.push(v('plano') ? 'Plano: ' + v('plano') + '.' : 'Ainda não escolhi o plano.');
  if (filme) l.push('Com mini vídeo, mais R$ 9,90.' + (preco ? ' Total: R$ ' + (+preco.replace(',', '.') + 9.9).toFixed(2).replace('.', ',') + '.' : ''));
  if (v('musica')) l.push('Música: ' + v('musica') + (pedida && v('musica') === cancao(pedida) ? ' (https://youtu.be/' + pedida.id + ')' : '') + '.');
  if (v('data')) l.push('Preciso até ' + v('data').split('-').reverse().join('/') + '.');
  if (doTeste) l.push(doTeste);
  if (v('historia')) l.push('Um pedacinho da história: ' + v('historia'));
  l.push('As fotos eu mando aqui na conversa.');
  return l.join('\n');
}
function mostra() { msg.textContent = texto(); }
form.addEventListener('input', mostra); form.addEventListener('change', mostra);
form.onsubmit = function (e) {
  e.preventDefault();
  if (F.demonstracao) { aviso.textContent = 'Os pedidos ainda não abriram. Quando abrirem, este botão leva essa mensagem pro nosso WhatsApp.'; return; }
  if (!F.whatsapp) { aviso.textContent = 'Falta colocar o número do WhatsApp no arquivo config.js. Por enquanto o botão não abre nada.'; return; }
  window.open('https://wa.me/' + F.whatsapp + '?text=' + encodeURIComponent(texto()), '_blank', 'noopener');
};
todos('[data-plano]').forEach(function (a) { a.addEventListener('click', function () { form.elements.plano.value = a.dataset.plano; mostra(); }); });
todos('[data-video]').forEach(function (a) { a.addEventListener('click', function () { form.elements.video.checked = true; mostra(); }); });
$('quero').addEventListener('click', function () {
  form.elements.quem.value = tipo().pedido; form.elements.nome.value = valor('tpara'); form.elements.de.value = valor('tde'); if (valor('tfrase')) form.elements.historia.value = valor('tfrase'); if (v('de') || v('historia')) $('mais').open = true;
  if (radioT.atual) { pedida = radioT.atual; form.elements.musica.value = cancao(pedida); } radioT.para();
  doTeste = 'No teste eu usei o dia ' + campo('tdata').value.split('-').reverse().join('/') + ', em ' + CAPITAIS[+valor('tlugar')][0] + ', com ' + { noite: 'lâmpadas', festa: 'bandeirinhas', manha: 'margaridas' }[valor('tvaral')] + ' no varal.'; mostra();
});
form.elements.data.min = new Date(Date.now() - 108e5).toISOString().slice(0, 10);
/* quem veio de um exemplo ja chega com o jeito dele e com a pessoa certa */
(function () { var j = { casal: ['do Caio', 'quem eu namoro'], mae: ['da mãe', 'minha mãe'], pet: ['do Téo', 'meu bicho'], pedido: ['da Carol', 'quem eu vou pedir em casamento'], amigos: ['do Rafa', 'um amigo'], pai: ['do Seu Osvaldo', 'meu pai'], vo: ['dos avós', 'meus avós'] }[(location.search.match(/[?&]jeito=(\w+)/) || [])[1]]; if (j) { [].forEach.call(form.elements.jeito.options, function (o) { if (!o.text.indexOf(j[0] + ',')) o.selected = true; }); form.elements.quem.value = j[1]; } })();
mostra();
mostraPasso(0);
})();
