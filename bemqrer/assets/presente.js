/* BemQRer: monta o presente dentro do celular.
   var p = Presente(elemento, dados, {ouve: function (musica) {}}); p.acende(); p.vai('carta'); p.muda({para:'Ana'}); p.passeia(true); */
(function (w) {
  'use strict';
  var d = document, calmo = d.documentElement.classList.contains('calmo'), CENAS = ['capa', 'conta', 'varal', 'ceu', 'carta', 'fim'], TEMPO = { capa: 4200, conta: 4300, varal: 4600, ceu: 5200, carta: 7600, fim: 4200 };
  var MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], G = 'assets/img/gente/';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function extenso(x) { var p = x.split('-'); return +p[2] + ' de ' + MES[p[1] - 1] + ' de ' + p[0]; }

  /* quanto tempo passou, no relogio de Brasilia */
  function passou(data, hora) {
    var a = new Date(Date.now() - 108e5), p = data.split('-').map(Number), h = (hora || '00:00').split(':').map(Number), r = [a.getUTCFullYear() - p[0], a.getUTCMonth() + 1 - p[1], a.getUTCDate() - p[2], a.getUTCHours() - h[0], a.getUTCMinutes() - h[1], a.getUTCSeconds()];
    if (r[4] < 0) { r[4] += 60; r[3]--; } if (r[3] < 0) { r[3] += 24; r[2]--; }
    if (r[2] < 0) { r[1]--; r[2] += new Date(Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), 0)).getUTCDate(); } if (r[1] < 0) { r[1] += 12; r[0]--; }
    return r;
  }
  function unidade(n, um, mais) { return n === 1 ? um : mais; }

  /* ---------- o que pende do varal ---------- */
  var FESTA = ['#ff5d5d', '#ffc83d', '#3ecf8e', '#4aa8ff', '#ff8ad1', '#ff9d3d'];
  function pende(tipo, x, y, r, i) {
    var dentro = tipo === 'festa' ? '<path class="flag" style="--c:' + FESTA[i % 6] + '" d="M-2.300-.3h4.600v6.600l-2.300-1.900l-2.300 1.900z"/>' :
      tipo === 'manha' ? '<g class="flor"><use href="#margarida" x="-2.400" y="-1.200" width="4.800" height="4.800"/></g>' :
      '<circle class="halo" cy="1.8" r="8" fill="url(#halo)"/><path class="soq" d="M-.5-.4h1V1h-1z"/><path class="vid" d="M-.46.85C-1.200 1.450-1.250 3.100 0 3.150C1.250 3.100 1.200 1.450.46.850z"/>';
    return '<g class="lamp" style="--i:' + i + '" transform="translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ') scale(' + r + ')">' + dentro + '</g>';
  }
  var PONTOS = [[.17, 1.83], [2.87, 2.57], [6.13, 2.72], [9.26, 2.97], [12.89, 2.44], [17.98, 2.22]];   /* onde estao as lampadas da foto */
  function fioDoCelular(tipo) {
    return '<path class="arame" stroke-width=".09" d="M-1 1.500C2 2.500 6 2.950 9.300 2.950S16 2.500 21 1.900"/>' + [[.9, 2.0], [4.3, 2.62], [7.9, 2.92], [11.7, 2.83], [15.3, 2.48], [18.8, 2.08]].map(function (p, i) { return pende(tipo, p[0], p[1], .26, i); }).join('');
  }
  var brilhos = PONTOS.map(function (p, i) { return '<g class="lamp" style="--i:' + i + '" transform="translate(' + p[0] + ' ' + p[1] + ')"><circle class="halo" r="2.500" fill="url(#halo)"/></g>'; }).join('');
  var PREGA = '<svg class="pregador" viewBox="0 0 9 25" aria-hidden="true"><use href="#pregador"/></svg>';

  /* enquanto a pessoa nao poe a foto dela: c = cozinha (mae), p = cafe no toco (pai), g = pegadas (bicho). O que faltar pega emprestado daqui */
  var EMPRESTA = { p: { conta: 'n-conta', fim: 'n-fim', 1: 'n-2', 2: 'n-conta', 3: 'n-3' }, g: { 1: 'g-conta', 2: 'g-fim', 3: 'g-capa' } };

  /* ---------- gente ---------- */
  var BH = ['Belo Horizonte', -19.92, -43.94, 'America/Sao_Paulo'];
  var GENTE = {
    amor: { quem: 'amor', de: 'Nina', para: 'Caio', desde: '2023-08-19', hora: '21:40', lugar: ['Lapinha da Serra', -19.1106, -43.6717, 'America/Sao_Paulo'], rotulo: 'Juntos há', foto: 'a', luz: { capa: 1, conta: 1, fim: 1 }, legendas: ['três segundos antes', 'o café (horrível)', 'a janta queimada'],
      carta: 'Você chamou todo mundo pra ver Saturno. Era um poste. Os outros riram e voltaram pra fogueira. Eu fiquei, porque nunca tinha visto alguém pedir desculpa pra um poste.', fim: 'A segunda cadeira é minha.', musica: { id: 'yKNxeF4KMsY', nome: 'Yellow', de: 'Coldplay' }, alt: ['Um casal de rosto colado, debaixo de um varal de lâmpadas.', 'Os dois com as testas encostadas.', 'Os dois de costas, sentados debaixo das lâmpadas.'] },
    mae: { quem: 'mae', de: 'Lívia', para: 'Ivone', titulo: 'Mãe,', sub: 'lava a mão e olha isso', desde: '1995-09-03', hora: '07:15', horaCeu: '21:00', lugar: BH, rotulo: 'Sou sua filha há', foto: 'm', luz: {}, legendas: ['Lívia, larga isso', 'Lívia.', 'a senhora conferindo'], ceuFrase: 'O céu do dia em que eu nasci',
      carta: 'Domingo eu chego às nove. A senhora vai sentar na cadeira perto da janela, a que diz que é de visita, e não vai levantar pra buscar nada. O primeiro pastel é seu.', saudacao: 'Mãe,', fim: 'Feliz 60, mãe. Agora senta.', musica: { id: 'sWhy1VcvvgY', nome: 'Trem-Bala', de: 'Ana Vilela' }, alt: ['Mãe e filha abraçadas, abrindo massa de pastel na cozinha.', 'As duas rindo, de rosto perto.', 'A filha abraça a mãe na cozinha.'] },
    bicho: { quem: 'bicho', de: 'Bruna', para: 'Téo', titulo: 'Paçoca', sub: 'era só por uma noite', desde: '2021-12-12', hora: '20:30', lugar: BH, rotulo: 'No nosso sofá há', foto: 'b', luz: {}, legendas: ['o réu', 'a comparsa', 'uma hora depois do frango'], ceuFrase: 'O céu daquela noite', ceuExtra: 'Chovia. Ninguém viu nada disso.',
      carta: 'Você chegou ensopado, com o casaco fechado até o pescoço e um rabo saindo por baixo. Perguntei o que era aquilo. Você disse: nada. O nada espirrou.', fim: 'Era só por uma noite.', musica: { id: 'wDoDYEFIMas', nome: 'The Pink Panther Theme', de: 'Henry Mancini' }, alt: ['Um vira-lata caramelo de boca aberta, sorrindo.', 'O cachorro olhando sério para a câmera.', 'O cachorro sentado na grama.'] }
  };

  function Presente(caixa, dados, op) {
    op = op || {}; var p = {}, o = {}, k, tela, cenas = {}, atual = '', timer = 0, relogio = 0, passeio = false, volta = 0, aberto = false, ceuPronto = '', ceuTexto = '', ceuVisto;
    for (k in dados) o[k] = dados[k];

    /* qual foto de quem esta testando entra em cada tela; -1 e nenhuma */
    function sua(n) { var q = (o.fotos || []).length, i = { capa: 0, conta: 1, fim: 2 }[n]; if (i === undefined) return n <= q ? n - 1 : -1; return i < q ? i : q ? 0 : -1; }
    function fotoDe(n) { var i = sua(n), e = EMPRESTA[o.foto]; return i < 0 ? G + (e && e[n] || o.foto + '-' + n) + '.webp' : o.fotos[i]; }
    function titulo() { return o.titulo || (o.quem === 'amor' ? [o.de || 'Você', o.para || 'quem você ama'] : [o.para || 'Pra você']); }
    function sub() { return o.sub || (o.quem === 'amor' ? (o.desde ? extenso(o.desde) : 'desde aquele dia') : 'feito por ' + (o.de || 'você')); }
    function letreiro() {
      var t = titulo(), nomes = typeof t === 'string' ? esc(t) : t.map(esc).join(' &amp; '), limpo = typeof t === 'string' ? t : t.join(' & '), tam = Math.max(1.75, Math.min(limpo.length < 8 ? 4 : 2.95, 29 / limpo.length));
      return '<p class="nomes"><span style="--t:' + tam.toFixed(2) + 'em">' + nomes + '</span></p><p class="sub">' + esc(sub()) + '</p>';
    }
    function carta() {
      var s = o.saudacao || (o.para ? o.para + ',' : ''), c = o.carta || '', n = s.split(/\s+/).length;
      return '<p>' + palavras(s, 0) + '</p><p>' + palavras(c, n) + '</p><p class="assina">' + palavras(o.de || '', n + c.split(/\s+/).length + 2) + '</p>';
    }
    function palavras(t, de) { var n = de; return t.split(/(\s+)/).map(function (x) { return x.trim() ? '<b style="--k:' + n++ + '">' + esc(x) + '</b>' : ' '; }).join(''); }
    /* foto da pessoa entra inteira: --r e a largura dividida pela altura */
    function img(n, alt, classe, tarde) { var i = sua(n), r = i < 0 ? 0 : (o.razao || [])[i] || 1; return '<img class="' + (classe || '') + (r && classe ? ' propria' + (r > .8 ? ' deitada' : '') : '') + '"' + (r ? ' style="--r:' + r.toFixed(3) + '"' : '') + ' src="' + esc(fotoDe(n)) + '" alt="' + esc(alt) + '"' + (tarde && !r ? ' loading="lazy"' : '') + ' decoding="async">'; }

    /* a barra de baixo: o nome da musica e em que tela esta. Vira botao quando ha o que ouvir */
    function barra() {
      var m = o.musica, nome = m ? m.nome + (m.de ? ', ' + m.de : '') : 'Falta a música', toca = !!(m && m.id && op.ouve), t = toca ? 'button' : 'p';
      return '<' + t + ' class="tocador' + (toca ? '' : ' muda') + '"' + (toca ? ' type="button" aria-label="Ouvir ' + esc(nome) + '"' : '') + '><span class="bola"><svg viewBox="0 0 24 24" aria-hidden="true">' + (toca ? '<path class="vai" fill="currentColor" d="M7 4.500v15l12-7.500z"/><path class="para" fill="currentColor" d="M6.500 5h4v14h-4zM13.500 5h4v14h-4z"/>' : '<path class="nota-m" fill="currentColor" d="M8.500 3.500v10.700A3.600 3.600 0 1 0 10.700 17.500V8.300h7.300V3.500z"/>') + '</svg></span><span class="texto"><b>' + esc(m ? m.nome : nome) + '</b>' + (m && m.de ? '<span>, ' + esc(m.de) + '</span>' : '') + '</span><span class="passos" aria-hidden="true">' + CENAS.map(function () { return '<i></i>'; }).join('') + '</span></' + t + '>';
    }
    function pontos() { var i = CENAS.indexOf(atual); [].forEach.call(tela.querySelectorAll('.passos i'), function (x, j) { x.className = j <= i ? 'foi' : ''; }); }
    function monta() {
      var alt = o.alt || ['', '', ''], tipo = o.varal || 'noite', l = o.legendas || ['', '', ''];
      caixa.setAttribute('data-varal', tipo);
      caixa.innerHTML = '<div class="tela">' +
        '<div class="cena capa" data-cena="capa">' + img('capa', alt[0], 'foto') + '<div class="letreiro">' + letreiro() + '</div></div>' +
        '<div class="cena conta" data-cena="conta">' + img('conta', alt[1], 'foto', 1) + '<div class="bloco"><p class="rotulo">' + esc(o.rotulo) + '</p><p class="n" data-n="0"></p><p class="n" data-n="1"></p><p class="n" data-n="2"></p><p class="relogio"></p></div></div>' +
        '<div class="cena varal" data-cena="varal"><svg class="fio2" viewBox="0 0 20 4" aria-hidden="true"><path class="arame" stroke-width=".09" d="M-1 1.200C5 2.600 14 2.500 21 .8"/></svg>' + [1, 2, 3].map(function (i) { var s = sua(i); return '<figure class="revelada r' + i + (s < 0 ? '' : ' inteira" style="--r:' + ((o.razao || [])[s] || 1).toFixed(3)) + '">' + PREGA + (i === 3 ? PREGA : '') + img(i, l[i - 1] || 'Foto', '', 1) + '<p>' + (esc(l[i - 1]) || '&nbsp;') + '</p></figure>'; }).join('') + '</div>' +
        '<div class="cena ceu" data-cena="ceu"><canvas width="10" height="10" role="img" aria-label="Mapa das estrelas daquela noite"></canvas><p class="legenda"><b></b><span></span></p></div>' +
        '<div class="cena carta-cena" data-cena="carta">' + PREGA + '<div class="folha-carta">' + carta() + '</div>' + PREGA + '</div>' +
        '<div class="cena fim-cena" data-cena="fim">' + img('fim', alt[2], 'foto', 1) + '<p>' + esc(o.fim) + '</p></div>' +
        '<svg class="fio" viewBox="0 0 20 9" aria-hidden="true"><g class="desenhado">' + fioDoCelular(tipo) + '</g><g class="brilhos">' + brilhos + '</g></svg>' +
        '<button class="vira volta" type="button" aria-label="Tela anterior"></button><button class="vira passa" type="button" aria-label="Próxima tela"></button>' +
        (op.botao ? '<button class="acender" type="button">Acender</button>' : '') +
        barra() +
        '<button class="fecha" type="button" aria-label="Fechar a tela cheia"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg></button></div>';
      tela = caixa.firstChild; cenas = {}; [].forEach.call(tela.querySelectorAll('.cena'), function (c) { cenas[c.dataset.cena] = c; });
      tela.querySelector('.passa').onclick = function () { p.toque(1); }; tela.querySelector('.volta').onclick = function () { p.toque(-1); };
      var a = tela.querySelector('.acender'); if (a) a.onclick = function () { p.acende(); if (op.aoAcender) op.aoAcender(); };
      p.barra();
      tela.querySelector('.fecha').onclick = function () { p.cheia(false); };
      ceuPronto = ceuTexto = ''; if (aberto) tela.classList.add('aceso'); conta();
    }

    function conta() {
      if (!o.desde) return; var r = passou(o.desde, o.hora), n = tela.querySelectorAll('.n'), q = [[r[0], 'ano', 'anos'], [r[1], 'mês', 'meses'], [r[2], 'dia', 'dias']];
      q.forEach(function (x, i) { n[i].style.display = x[0] || i === 2 ? '' : 'none'; n[i].innerHTML = x[0] + '<i>' + unidade(x[0], x[1], x[2]) + '</i>'; });
      tela.querySelector('.relogio').textContent = r[3] + ' h ' + ('0' + r[4]).slice(-2) + ' min ' + ('0' + r[5]).slice(-2) + ' s';
    }
    function ceu() {
      if (!w.Ceu || !o.desde) return; var cv = tela.querySelector('canvas'), leg = tela.querySelector('.legenda'), h = o.horaCeu || o.hora || '21:00', h2 = h.split(':'), k = [o.desde, h, o.lugar[0], o.ceuFrase, o.ceuExtra].join(), t;
      if (k !== ceuTexto) {
        ceuTexto = k; ceuVisto = w.Ceu.ve({ data: o.desde, hora: h, lat: o.lugar[1], lon: o.lugar[2], fuso: o.lugar[3] });
        leg.firstChild.textContent = o.ceuFrase || 'O céu daquela noite';
        leg.lastChild.textContent = o.lugar[0] + ', ' + extenso(o.desde) + ', às ' + +h2[0] + 'h' + (+h2[1] ? h2[1] : '') + '. ' + (o.ceuExtra || w.Ceu.conta(ceuVisto));
      }
      /* o mapa ocupa o que a legenda deixar; pequeno demais, fica sem N, S, L e O */
      cv.style.setProperty('--l', leg.offsetHeight + 'px'); t = cv.clientWidth; if (k + t === ceuPronto) return; ceuPronto = k + t;
      w.Ceu.desenha(cv, ceuVisto, { tamanho: t, raio: .9, pontos: t > 190, cores: Presente.CEU, letra: 'Quicksand,sans-serif' });
    }

    p.vai = function (nome) {
      if (!cenas[nome]) return p; atual = nome; CENAS.forEach(function (n) { cenas[n].classList.toggle('ativa', n === nome); });
      var fio = tela.querySelector('.fio'), daFoto = o.luz && o.luz[nome] && !(o.fotos && o.fotos.length) && (o.varal || 'noite') === 'noite';
      pontos();
      fio.querySelector('.desenhado').style.display = daFoto ? 'none' : ''; fio.querySelector('.brilhos').style.display = daFoto && nome === 'capa' && o.foto === 'a' ? '' : 'none';
      clearInterval(relogio); if (nome === 'conta') { conta(); relogio = setInterval(conta, 1000); } if (nome === 'ceu') ceu();
      agenda(); return p;
    };
    function agenda() { clearTimeout(timer); if (passeio && aberto) timer = setTimeout(function () { var i = CENAS.indexOf(atual); if (i < CENAS.length - 1) p.vai(CENAS[i + 1]); else if (op.aoAcabar) op.aoAcabar(); else p.vai('capa'); }, TEMPO[atual]); }
    p.toque = function (q) { if (!aberto) { p.acende(); if (op.aoAcender) op.aoAcender(); return; } if (op.aoTocar) op.aoTocar(); var i = CENAS.indexOf(atual) + q; p.vai(CENAS[(i + CENAS.length) % CENAS.length]); };
    p.passeia = function (sim) { passeio = !!sim; agenda(); return p; };
    p.acende = function () { aberto = true; tela.classList.add('aceso'); agenda(); return p; };
    p.apaga = function () { aberto = false; clearTimeout(timer); tela.classList.remove('aceso'); return p; };
    p.muda = function (novo, cena) { for (var k in novo) o[k] = novo[k]; var c = cena || atual || 'capa'; monta(); p.vai(c); return p; };
    /* so os textos, sem remontar: enquanto a pessoa digita */
    p.leve = function (novo, cena) {
      for (var k in novo) o[k] = novo[k]; tela.querySelector('.letreiro').innerHTML = letreiro(); tela.querySelector('.rotulo').textContent = o.rotulo;
      var f = tela.querySelector('.folha-carta'); f.classList.add('parada'); f.innerHTML = carta(); tela.querySelector('.fim-cena>p').textContent = o.fim; conta(); if ('musica' in novo) { tela.querySelector('.tocador').outerHTML = barra(); pontos(); p.barra(); } if (cena && cena !== atual) p.vai(cena); return p;
    };
    p.troca = function (outro) { o = {}; for (var k in outro) o[k] = outro[k]; monta(); p.vai('capa'); return p; };
    p.barra = function () { var b = tela.querySelector('button.tocador'); if (b) { b.onclick = function () { op.ouve(o.musica); }; b.setAttribute('aria-pressed', String(!!(op.tocando && op.tocando(o.musica)))); } return p; };
    /* tela cheia: o resto da pagina sai, o presente ocupa a tela e o tocador da musica fica logo abaixo dele, sem nada por cima (regra do YouTube) */
    p.cheia = function (sim) {
      if (sim) volta = w.scrollY; caixa.classList.toggle('cheia', sim); d.documentElement.classList.toggle('so-presente', sim); w.scrollTo({ top: sim ? 0 : volta, behavior: 'instant' }); ceuPronto = ''; if (atual === 'ceu') ceu();
      if (sim) { p.apaga(); p.vai('capa'); setTimeout(function () { p.acende().passeia(true); }, 500); caixa.querySelector('.fecha').focus({ preventScroll: true }); } else { p.passeia(false); if (op.aoFechar) op.aoFechar(); }
      return p;
    };
    p.dados = o; p.refaz = function () { ceuPronto = ''; if (atual === 'ceu') ceu(); };
    monta(); p.vai('capa'); return p;
  }
  w.Presente = Presente; Presente.gente = GENTE; Presente.pende = pende; Presente.extenso = extenso; Presente.passou = passou; Presente.calmo = calmo; Presente.BH = BH; Presente.CEU = ['#6d2b62', '#4a1a42', '#2b0c26', '#8c567b'];   /* o ceu cor de ameixa, so nesta pagina */
})(window);
