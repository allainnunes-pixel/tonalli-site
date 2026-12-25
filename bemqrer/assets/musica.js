/* BemQRer: a musica famosa do presente, no tocador do proprio YouTube.
   Na pagina:  <figure class="musica" data-yt="ID do video"> com .m-tela, o link .m-play e o .m-aviso dentro.
               Pagina com duas musicas: a segunda leva data-trilha="trilha2".
   No codigo:  var trilha = Musica('trilha');  e dai em diante e como mexer no <audio>: play(), pause(), volume, paused.
               play() espera o tocador aparecer; play(true) comeca ja, no toque da pessoa; play('vista') espera sem chamar ninguem.
               Os avisos "play" e "pause" dizem o que a pessoa fez no tocador.
   Regras do YouTube que este arquivo cumpre (lidas em 25/12/2026): o tocador fica na pagina, a vista, com 200 px ou mais e nada
   por cima; so comeca sozinho com mais da metade dele na tela; toca um por vez; nada e baixado nem separado do video.
   O quadro e montado aqui, e nao pelo YouTube, de proposito: quando e ele que monta, manda para la o endereco inteiro da pagina (forigin),
   e no cartao de Ano Novo o recado mora no endereco. Do nosso jeito so vai o nome do site.
   O YouTube so e chamado depois do toque da pessoa. Se ele nao abrir, entra o trilha.m4a no lugar e a pagina avisa.
   Na pagina principal nao ha reserva: Musica.nova(caixa, null), e troca(id, nome) passa para outra musica no mesmo tocador. */
var Musica = (function () {
'use strict';
var d = document, raiz = d.documentElement, capa = d.getElementById('capa'), cabeca = d.querySelector('.topo'), feitas = [], api = null, PRONTO = 12000, COMECA = 6000;

function busca() {
  return api = api || new Promise(function (ok, ruim) {
    if (window.YT && window.YT.Player) return ok();
    var s = d.createElement('script'); window.onYouTubeIframeAPIReady = function () { ok(); };
    s.onerror = function () { api = null; s.remove(); ruim(); }; s.src = 'https://www.youtube.com/iframe_api'; d.head.appendChild(s);
  });
}
/* a capa do presente ainda esta na frente? */
function tampado() { return !!capa && !/\b(direto|pronta)\b/.test(raiz.className) && !capa.classList.contains('foi'); }

function nova(caixa, audio) {
  var tela = caixa.querySelector('.m-tela'), botao = caixa.querySelector('.m-play'), aviso = caixa.querySelector('.m-aviso'), id = caixa.dataset.yt,
      quadro = null, yt = null, pronto = false, quer = false, ja = false, tocando = false, comecou = false, reserva = false, chamando = false, outra = false, surdo = 0, vol = .8, olha = 0, prazo = 0, ouvem = { play: [], pause: [], erro: [] };

  /* a pessoa desceu antes de a musica ficar pronta: o botao de som pisca, chamando */
  function chama(v) { chamando = v; raiz.classList.toggle('som-chama', v); }
  function conta(t, x) { ouvem[t].forEach(function (f) { f(x); }); }
  function diz(texto, link) {
    if (!aviso) return; aviso.textContent = texto || ''; if (!link) return;
    var a = d.createElement('a'); a.href = 'https://www.youtube.com/watch?v=' + id; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Ouvir no YouTube'; aviso.append(' ', a);
  }
  function abre() {
    if (quadro || reserva) return;
    if (!/^http/.test(location.protocol) || navigator.onLine === false) return cai(0);
    quadro = d.createElement('iframe'); quadro.title = 'Tocador do YouTube: ' + (caixa.dataset.nome || botao.textContent.trim()); quadro.width = 640; quadro.height = 360;
    quadro.allow = 'autoplay; encrypted-media; picture-in-picture'; quadro.allowFullscreen = true; quadro.referrerPolicy = 'strict-origin-when-cross-origin';
    quadro.src = 'https://www.youtube.com/embed/' + id + '?enablejsapi=1&playsinline=1&rel=0&iv_load_policy=3&hl=pt-BR' + (audio ? '&loop=1&playlist=' + id : '') + '&origin=' + encodeURIComponent(location.origin);
    tela.appendChild(quadro); caixa.classList.add('m-on'); clearTimeout(prazo); prazo = setTimeout(function () { if (!pronto) cai(0); }, PRONTO);
    var q = quadro;
    busca().then(function () {
      if (q !== quadro) return;
      yt = new window.YT.Player(q, { events: {
        onReady: function () { if (q !== quadro) return; pronto = true; clearTimeout(prazo); },
        onStateChange: function (e) { if (q === quadro) mudou(e.data); },
        onError: function (e) { if (q === quadro) cai(e.data); },
        onAutoplayBlocked: function () { if (q === quadro) travou(); }
      } });
    }, function () { if (q === quadro) cai(0); });
  }
  function fecha() { clearInterval(olha); clearTimeout(prazo); if (quadro) quadro.remove(); quadro = yt = null; pronto = tocando = comecou = outra = false; caixa.classList.remove('m-on'); }
  /* o YouTube nao abriu: entra a musica de reserva */
  function cai(motivo) {
    if (reserva) return; fecha(); reserva = true; chama(false);
    if (!audio) { quer = false; diz('Essa não abriu aqui.', true); return conta('erro', motivo); }
    conta('erro', motivo);
    diz('A música não abriu aqui, então entrou outra no lugar.', true);
    if (quer) toca();
  }
  function toca() { try { audio.volume = vol; } catch (e) {} var p = audio.play(); if (p && p.catch) p.catch(function () { quer = false; conta('pause'); }); }
  /* o aparelho nao deixou comecar sozinho (acontece no iPhone): a pessoa toca no play do video */
  function travou() {
    clearTimeout(prazo); if (tocando) return; diz('Toca no play do vídeo pra música começar.'); quer = false; conta('pause');
    if (ja) { ja = false; var r = tela.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) caixa.scrollIntoView({ block: 'center' }); }
  }
  function metade() { var r = tela.getBoundingClientRect(); return r.width > 190 && r.height > 190 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) > r.height * .5; }
  function manda() {
    clearInterval(olha); chama(false);
    try { yt.setVolume(Math.round(vol * 100)); if (outra) { outra = false; surdo = Date.now() + 900; yt.loadVideoById(id); } else yt.playVideo(); } catch (e) { return cai(0); }
    clearTimeout(prazo); prazo = setTimeout(function () { if (quer && !tocando) travou(); }, COMECA);
  }
  function fica(modo) {
    var n = 0; clearInterval(olha);
    olha = setInterval(function () {
      if (!quer || reserva) return clearInterval(olha);
      if (!pronto) return;
      if (ja || (comecou && !outra) || (!tampado() && metade())) return manda();
      if (modo !== 'vista' && ++n === 12) { chama(true); conta('pause'); }
    }, 200);
  }
  function mudou(s) {
    if (outra || (s !== 1 && Date.now() < surdo)) return;   /* ainda e a musica de antes */
    if (s === 1) {
      clearTimeout(prazo); tocando = comecou = true; ja = false; diz('');
      if (!quer) { quer = true; if (vol < .1) eu.volume = .8; }
      so(eu); conta('play');
    } else if (s === 2) { tocando = false; if (quer && !d.hidden) { quer = false; conta('pause'); } }
    else if (s === 0) { tocando = false; if (!audio) { quer = false; conta('pause'); } }
  }

  var eu = {
    tela: tela,
    play: function (modo) {
      quer = true; ja = modo === true; chama(false); so(eu);
      if (reserva) { if (audio) toca(); return Promise.resolve(); }
      abre(); if (!reserva) { if (pronto && (ja || (comecou && !outra))) manda(); else fica(modo); }
      return Promise.resolve();
    },
    pause: function () {
      quer = ja = false; clearInterval(olha); if (chamando) chama(false);
      if (reserva) { if (audio) audio.pause(); return; }
      if (pronto) { clearTimeout(prazo); try { yt.pauseVideo(); } catch (e) {} }
    },
    /* outra musica no mesmo tocador */
    troca: function (outro, nome) {
      if (outro === id && !reserva) return; id = caixa.dataset.yt = outro; caixa.dataset.nome = nome || ''; diz('');
      botao.href = 'https://www.youtube.com/watch?v=' + id; if (reserva || !pronto) { reserva = false; return fecha(); }
      try { yt.pauseVideo(); } catch (e) {} clearTimeout(prazo); outra = true; tocando = false; quadro.title = 'Tocador do YouTube: ' + (nome || '');
    },
    addEventListener: function (t, f) { if (ouvem[t]) ouvem[t].push(f); },
    diz: diz,
    /* o nome que o video tem no YouTube, para o link que a pessoa colou */
    get titulo() { try { return yt.getVideoData().title || ''; } catch (e) { return ''; } },
    get paused() { return !quer || chamando; },
    get volume() { return vol; },
    set volume(v) { vol = Math.max(0, Math.min(1, v)); if (reserva) { if (audio) audio.volume = vol; } else if (pronto) try { yt.setVolume(Math.round(vol * 100)); } catch (e) {} }
  };
  /* sem script o link abre o YouTube; aqui ele toca na propria pagina */
  botao.addEventListener('click', function (e) { if (reserva || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); eu.play(true); });
  feitas.push(eu); confere(); return eu;
}
function so(eu) { feitas.forEach(function (m) { if (m !== eu && !m.paused) m.pause(); }); }

/* nada pode ficar por cima do tocador: o que e fixo na tela sai da frente enquanto ele passa */
var pedido = 0;
function confere() {
  pedido = 0; var topo = false, vista = false, barra = false;
  feitas.forEach(function (m) { var r = m.tela.getBoundingClientRect(); if (!r.width || r.bottom <= 0 || r.top >= innerHeight) return; vista = true; if (r.top < 64 && r.right > innerWidth - 64) topo = true; if (cabeca && r.top < cabeca.offsetHeight && m.tela.querySelector('iframe')) barra = true; });
  raiz.classList.toggle('m-topo', topo); raiz.classList.toggle('m-vista', vista); raiz.classList.toggle('m-barra', barra);
}
function pede() { if (!pedido) pedido = requestAnimationFrame(confere); }
addEventListener('scroll', pede, { passive: true }); addEventListener('resize', pede); addEventListener('load', pede);

function Musica(nome) {
  var audio = d.getElementById(nome) || d.getElementById('trilha'), caixa = [].slice.call(d.querySelectorAll('.musica[data-yt]')).filter(function (c) { return (c.dataset.trilha || 'trilha') === nome; })[0];
  return caixa ? nova(caixa, audio) : audio;
}
Musica.nova = nova;
return Musica;
})();
