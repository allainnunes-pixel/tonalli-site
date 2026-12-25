(function(){
'use strict';
var d=document,raiz=d.documentElement,$=function(i){return d.getElementById(i)},todos=function(s){return[].slice.call(d.querySelectorAll(s))};
var direto=raiz.classList.contains('direto'),calmo=raiz.classList.contains('calmo'),vigia='IntersectionObserver' in window&&!direto;

/* ---------- som: duas musicas, a de detetive e a do fim ---------- */
function musica(n){return window.Musica?Musica(n):$(n)}
var t1=musica('trilha'),t2=musica('trilha2'),som=$('som'),ligado=false,virou=false,rampas=[],caixa=null;
function volume(a,alvo,tempo,fim){clearInterval(a._r);var de=a.volume,p=0,n=Math.max(1,tempo/60);
  a._r=setInterval(function(){p++;try{a.volume=Math.max(0,Math.min(1,de+(alvo-de)*p/n))}catch(e){}if(p>=n){clearInterval(a._r);if(fim)fim()}},60)}
function entra(a,tempo,modo){try{a.volume=0}catch(e){}var p=a.play(modo);if(p&&p.catch)p.catch(function(){});volume(a,.8,tempo)}
function sai(a,tempo){volume(a,0,tempo,function(){a.pause()})}
function marca(liga){ligado=liga;som.setAttribute('aria-pressed',String(liga))}
function tocar(ja){marca(true);entra(virou?t2:t1,1200,ja)}
function calar(){marca(false);sai(t1,400);sai(t2,400)}
som.onclick=function(){ligado?calar():tocar(true)};
/* a pessoa tambem pode parar e voltar no proprio tocador */
[t1,t2].forEach(function(a){a.addEventListener('play',function(){virou=a===t2;marca(true)});a.addEventListener('pause',function(){if(!d.hidden&&a===(virou?t2:t1))marca(false)})});
d.addEventListener('visibilitychange',function(){if(!ligado)return;var a=virou?t2:t1;d.hidden?a.pause():a.play().catch(function(){})});
function pancada(){if(!ligado)return;try{caixa=caixa||new (window.AudioContext||window.webkitAudioContext)();var t=caixa.currentTime,o=caixa.createOscillator(),g=caixa.createGain();
  o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);g.gain.setValueAtTime(.42,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(caixa.destination);o.start(t);o.stop(t+.25)}catch(e){}}

/* ---------- capa ---------- */
$('abrir').onclick=function(){tocar();
  raiz.classList.add('aberto');scrollTo(0,0);$('pagina').focus({preventScroll:true});setTimeout(function(){$('capa').classList.add('foi')},calmo?60:2400)};

/* ---------- carimbos ---------- */
if(vigia){var ob=new IntersectionObserver(function(e){e.forEach(function(x){if(!x.isIntersecting||!raiz.classList.contains('aberto'))return;ob.unobserve(x.target);setTimeout(function(){x.target.classList.remove('pronto');x.target.classList.add('bate');pancada()},260)})},{threshold:.9,rootMargin:'0px 0px -12% 0px'});
  todos('main .carimbo').forEach(function(c){c.classList.add('pronto');ob.observe(c)})}

/* ---------- interrogatorio ---------- */
var falas=todos('.sala article'),lista=$('perguntas'),guia=d.querySelector('.guia'),maquina=0;
falas.forEach(function(a,i){var b=d.createElement('button'),p=a.querySelector('p'),texto=p.textContent;b.type='button';b.textContent=a.querySelector('h3').textContent;b.setAttribute('aria-pressed','false');lista.appendChild(b);
  b.onclick=function(){guia.hidden=true;falas.forEach(function(x){x.classList.remove('falou')});[].forEach.call(lista.children,function(x){x.setAttribute('aria-pressed','false')});
    a.classList.add('falou');b.classList.add('feita');b.setAttribute('aria-pressed','true');clearInterval(maquina);p.setAttribute('aria-label',texto);
    if(calmo){p.textContent=texto;return}var n=0;p.textContent='';maquina=setInterval(function(){n++;p.textContent=texto.slice(0,n);if(n>=texto.length)clearInterval(maquina)},32);
    var r=a.getBoundingClientRect();if(r.top<60)a.scrollIntoView({behavior:'smooth',block:'start'})}});

/* ---------- virada: troca a trilha, chuva e falas ---------- */
(function(){
  var sec=$('virada'),cv=$('chuva'),g,w,h,gotas=[],viva=false;
  function mede(){var k=Math.min(devicePixelRatio||1,1.5);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*k;cv.height=h*k;g=cv.getContext('2d');g.setTransform(k,0,0,k,0,0);gotas=[];var n=Math.min(260,Math.round(w*h/9000));for(var i=0;i<n;i++)gotas.push([Math.random()*(w+80),Math.random()*h,9+Math.random()*17,7+Math.random()*8])}
  function pinta(){g.clearRect(0,0,w,h);g.strokeStyle='rgba(170,195,220,.26)';g.lineWidth=1;g.beginPath();gotas.forEach(function(q){g.moveTo(q[0],q[1]);g.lineTo(q[0]-q[2]*.18,q[1]+q[2]);q[1]+=q[3];q[0]-=q[3]*.18;if(q[1]>h){q[1]=-20;q[0]=Math.random()*(w+80)}});g.stroke()}
  function anda(){if(!viva)return;pinta();requestAnimationFrame(anda)}
  /* quem desce depressa pula a chuva: o pedido da defesa tambem chama a segunda musica */
  function outra(){if(virou||direto||!raiz.classList.contains('aberto'))return;virou=true;if(ligado){sai(t1,1800);setTimeout(function(){if(ligado)entra(t2,3000,'vista')},1500)}}
  mede();pinta();
  if('IntersectionObserver' in window){new IntersectionObserver(function(e){viva=e[0].isIntersecting&&!calmo;if(viva)anda();if(e[0].isIntersecting)outra()},{rootMargin:'-20% 0px'}).observe(sec);
    new IntersectionObserver(function(e){if(e[0].isIntersecting)outra()},{rootMargin:'-20% 0px'}).observe(d.querySelector('.defesa'))}
  if(vigia){var ob=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){ob.unobserve(x.target);x.target.classList.add('veio')}})},{threshold:.6});
    todos('.sozinho p,.dito').forEach(function(p,i){p.classList.add('espera');if(p.parentNode.classList.contains('sozinho'))p.style.transitionDelay=[.3,1.9,3.1][i]+'s';ob.observe(p)})}
  var es,la=innerWidth;addEventListener('resize',function(){if(innerWidth===la)return;la=innerWidth;clearTimeout(es);es=setTimeout(function(){mede();pinta()},200)});
})();

/* ---------- pena, no horario de Brasilia ---------- */
(function(){var a=new Date(Date.now()-108e5),y=a.getUTCFullYear()-2021,m=a.getUTCMonth()-11,x=a.getUTCDate()-12;
  if(x<0){m--;x+=new Date(Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),0)).getUTCDate()}if(m<0){m+=12;y--}
  var f=[[y,'ano','anos'],[m,'mês','meses'],[x,'dia','dias']].filter(function(k){return k[0]>0}).map(function(k){return k[0]+' '+(k[0]===1?k[1]:k[2])});
  $('conta').textContent=f.length>1?f.slice(0,-1).join(', ')+' e '+f[f.length-1]:f[0]})();
})();
