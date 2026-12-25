(function(){
'use strict';
var d=document,raiz=d.documentElement,$=function(i){return d.getElementById(i)};
var calmo=raiz.classList.contains('calmo');

/* ---------- som ---------- */
var trilha=window.Musica?Musica('trilha'):$('trilha'),som=$('som'),ligado=false,rampa=0;
function volume(alvo,tempo,fim){clearInterval(rampa);var de=trilha.volume,p=0,n=Math.max(1,tempo/60);
  rampa=setInterval(function(){p++;try{trilha.volume=Math.max(0,Math.min(1,de+(alvo-de)*p/n))}catch(e){}if(p>=n){clearInterval(rampa);if(fim)fim()}},60)}
function marca(liga){ligado=liga;som.setAttribute('aria-pressed',String(liga))}
function tocar(ja){marca(true);try{trilha.volume=0}catch(e){}
  var p=trilha.play(ja);if(p&&p.catch)p.catch(function(){});volume(.8,1800)}
function calar(){marca(false);volume(0,500,function(){trilha.pause()})}
som.onclick=function(){ligado?calar():tocar(true)};
/* a pessoa tambem pode parar e voltar no proprio tocador */
trilha.addEventListener('play',function(){marca(true)});trilha.addEventListener('pause',function(){if(!d.hidden)marca(false)});
d.addEventListener('visibilitychange',function(){if(!ligado)return;d.hidden?trilha.pause():trilha.play().catch(function(){})});

/* ---------- capa ---------- */
$('abrir').onclick=function(){tocar();raiz.classList.add('aberto');scrollTo(0,0);$('pagina').focus({preventScroll:true});
  setTimeout(function(){$('capa').classList.add('foi')},calmo?60:2200)};

/* ---------- ingredientes ---------- */
var caixas=[].slice.call(d.querySelectorAll('.ingr input')),louca=$('louca');
caixas.forEach(function(c){c.onchange=function(){var tudo=caixas.every(function(x){return x.checked});
  if(tudo&&!louca.textContent){louca.textContent='E a louça, quem lava?';louca.classList.add('surge')}else if(!tudo){louca.textContent='';louca.classList.remove('surge')}}});

/* ---------- farinha ---------- */
(function(){
  var cv=$('farinha'),caixa=$('tabua'),g,w,h,k,passando=false,ux,uy,mexeu=false;
  function ruido(s){var t={};function v(x,y){var n=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return n-Math.floor(n)}
    return function(x,y){var i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);return(v(i,j)*(1-a)+v(i+1,j)*a)*(1-b)+(v(i,j+1)*(1-a)+v(i+1,j+1)*a)*b}}
  function farinha(){w=caixa.clientWidth;h=caixa.clientHeight;if(!w)return;k=Math.min(devicePixelRatio||1,2);cv.width=w*k;cv.height=h*k;g=cv.getContext('2d');
    var r=.5,cw=Math.ceil(w*r),ch=Math.ceil(h*r),o=d.createElement('canvas');o.width=cw;o.height=ch;var og=o.getContext('2d'),im=og.createImageData(cw,ch),n=ruido(3),m=ruido(9),p=im.data,x,y;
    for(y=0;y<ch;y++)for(x=0;x<cw;x++){var bx=Math.min(x,cw-x)/cw,by=Math.min(y,ch-y)/ch,borda=Math.min(1,Math.min(bx*9,by*8)),
      f=n(x/26,y/26)*.55+n(x/9,y/9)*.3+m(x/3,y/3)*.15,gr=m(x/1.3,y/1.3),a=Math.max(0,Math.min(1,(borda+f*.75-.42)*2.3)),l=218+34*f+13*(gr-.5),i=(y*cw+x)*4;
      p[i]=Math.min(255,l+3);p[i+1]=Math.min(255,l);p[i+2]=Math.min(255,l-7);p[i+3]=255*a}
    og.putImageData(im,0,0);g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=true;g.drawImage(o,0,0,cv.width,cv.height);
    /* um rastro de dedo, para dar a ideia */
    ux=w*.16;uy=h*.33;for(x=0;x<=20;x++)passa(w*(.16+x*.019),h*(.33-Math.sin(x/20*3)*.035))}
  function passa(x,y){var dx=x-ux,dy=y-uy,q=Math.max(1,Math.ceil(Math.hypot(dx,dy)/7)),i,j;g.globalCompositeOperation='destination-out';
    for(i=1;i<=q;i++){var cx=(ux+dx*i/q)*k,cy=(uy+dy*i/q)*k,R=27*k,gr=g.createRadialGradient(cx,cy,R*.35,cx,cy,R);gr.addColorStop(0,'rgba(0,0,0,.95)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();
      g.fillStyle='rgba(0,0,0,.6)';for(j=0;j<3;j++){var an=Math.random()*7,ra=R*(.85+Math.random()*.5);g.beginPath();g.arc(cx+Math.cos(an)*ra,cy+Math.sin(an)*ra,k*(1+Math.random()*2.6),0,7);g.fill()}}
    ux=x;uy=y}
  function ponto(e){var b=cv.getBoundingClientRect();return[(e.clientX-b.left)*w/b.width,(e.clientY-b.top)*h/b.height]}
  function limpo(){caixa.classList.add('limpo');$('limpar').style.visibility='hidden'}
  function quanto(){var s=d.createElement('canvas');s.width=40;s.height=40;var q=s.getContext('2d');q.drawImage(cv,0,0,40,40);var p=q.getImageData(0,0,40,40).data,c=0,i;for(i=3;i<p.length;i+=4)if(p[i]<90)c++;return c/1600}
  cv.onpointerdown=function(e){passando=mexeu=true;cv.setPointerCapture(e.pointerId);var p=ponto(e);ux=p[0]-.1;uy=p[1];passa(p[0],p[1])};
  cv.onpointermove=function(e){if(!passando)return;var p=ponto(e);passa(p[0],p[1])};
  cv.onpointerup=cv.onpointercancel=function(){passando=false;if(quanto()>.52)limpo()};
  $('limpar').onclick=limpo;farinha();
  var es;addEventListener('resize',function(){if(mexeu)return;clearTimeout(es);es=setTimeout(farinha,200)});
})();

/* ---------- 3.130 domingos ---------- */
(function(){
  var cv=$('pasteis'),num=$('numero'),TOTAL=3130,MEUS=1627,g,w,h,k,c,col,feito=0,rodou=false;
  function medir(){w=cv.parentNode.clientWidth;var cs=getComputedStyle(cv.parentNode);w-=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);
    col=w>700?104:52;c=w/col;var lin=parseFloat(getComputedStyle(raiz).getPropertyValue('--l'))||34,linhas=Math.ceil((TOTAL+1)/col);h=Math.ceil((linhas*c+(col>52?50:38))/lin)*lin;cv.style.height=h+'px';
    k=Math.min(devicePixelRatio||1,2.5);cv.width=w*k;cv.height=h*k;g=cv.getContext('2d');g.setTransform(k,0,0,k,0,0)}
  function pastel(i){var x=(i%col+.5)*c,y=(Math.floor(i/col)+.5)*c,r=c*.46;g.fillStyle=i<TOTAL-MEUS?'#d9a04a':'#25459f';g.beginPath();g.ellipse(x,y+r*.55,r,r*1.25,0,Math.PI,0);g.quadraticCurveTo(x,y+r*.95,x-r,y+r*.55);g.fill()}
  function ate(n){for(;feito<n;feito++)pastel(feito);if(feito>=TOTAL){/* o domingo do aniversario, circulado de caneta vermelha */
      var x=(TOTAL%col+.5)*c,y=(Math.floor(TOTAL/col)+.5)*c,r=c*.4;g.fillStyle='#bf332d';g.beginPath();g.arc(x,y+r*.45,r,Math.PI,0);g.quadraticCurveTo(x,y+r*.95,x-r,y+r*.45);g.fill();
      g.strokeStyle='#bf332d';g.lineWidth=1.6;g.beginPath();g.ellipse(x,y,c*.95,c*.8,-.2,.3,6.7);g.stroke();
      g.font='300 '+(col>52?21:16)+'px Mao,cursive';g.textBaseline='middle';var leg='8 de novembro, um domingo';g.fillText(leg,Math.max(2,Math.min(x-c*2,w-g.measureText(leg).width-3)),y+(col>52?33:25))}}
  function desenha(tudo){medir();feito=0;if(tudo||calmo){ate(TOTAL);num.textContent='3.130';return}
    var t0=null;num.textContent='0';requestAnimationFrame(function anda(t){t0=t0||t;var p=Math.min(1,(t-t0)/3200);p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;var n=Math.round(TOTAL*p);ate(n);num.textContent=n.toLocaleString('pt-BR');if(p<1)requestAnimationFrame(anda)})}
  function pronto(){medir();if(raiz.classList.contains('direto')||!('IntersectionObserver' in window)){rodou=true;desenha(true);return}
    new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();rodou=true;desenha()}},{threshold:.25}).observe(cv)}
  (d.fonts&&d.fonts.load?d.fonts.load('300 16px Mao').then(pronto,pronto):pronto());
  var es,la=innerWidth;addEventListener('resize',function(){if(innerWidth===la)return;la=innerWidth;clearTimeout(es);es=setTimeout(function(){rodou?desenha(true):medir()},200)});
})();
})();
