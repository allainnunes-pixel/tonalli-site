(function(){
var d=document,a=d.querySelector('.abre'),m=d.getElementById('menu');
if(a){a.onclick=function(){var on=m.classList.toggle('on');a.setAttribute('aria-expanded',on);a.textContent=on?'Fechar':'Menu'};
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('on')){a.click();a.focus()}});
m.addEventListener('click',function(e){if(e.target.closest('a')&&m.classList.contains('on'))a.click()})}
var abas=[].slice.call(d.querySelectorAll('[role=tab]'));
function abre(b){abas.forEach(function(x){var s=x===b;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!s})}
abas.forEach(function(b,i){b.onclick=function(){abre(b)};b.onkeydown=function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var x=abas[(i+n+abas.length)%abas.length];abre(x);x.focus()}}});
var pn=d.querySelector('.perfis');if(pn){pn.querySelector('.abas').hidden=false;var pp=abas.filter(function(x){return pn.contains(x)});var h=(location.hash||'').replace('#','').replace('pf-','');var ini=pp.filter(function(x){return x.id==='tb-'+h})[0]||pp[0];abre(ini)}
if('IntersectionObserver' in window){var rvs=[].slice.call(d.querySelectorAll('main section:not(.hero):not(.ptopo) .w>*:not([role=tabpanel])'));var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('in',e.isIntersecting)})},{rootMargin:'30px 0px 0px 0px'});rvs.forEach(function(x){io.observe(x)});window.__rv=1;
function alvo(){var h=decodeURIComponent((location.hash||'').slice(1));var t=h&&d.getElementById(h);if(t)rvs.forEach(function(x){if(x.contains(t))x.classList.add('in')})}alvo();addEventListener('hashchange',alvo)}
if('IntersectionObserver' in window){var lo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('lz');lo.unobserve(e.target)}})},{threshold:.5});[].forEach.call(d.querySelectorAll('.rod .marca,.fcab,.capaw'),function(x){lo.observe(x)});setTimeout(function(){var w=d.querySelector('.sol-wa');if(w)lo.observe(w)},1200)}
[].forEach.call(d.querySelectorAll('[data-imprimir]'),function(x){x.hidden=false;x.onclick=function(){window.print()}});
[].forEach.call(d.querySelectorAll('[data-ate]'),function(x){var n=Math.round((new Date(x.dataset.ate+'T00:00:00')-new Date(new Date().setHours(0,0,0,0)))/864e5);x.textContent=n>1?'Faltam '+n+' dias':n===1?'Falta 1 dia':n===0?'É hoje':'Já começou'});
var f=d.getElementById('pedido');
if(f)f.onsubmit=function(e){e.preventDefault();var r=f.querySelector('.err'),v=function(n){return f.elements[n].value.trim()};
if(!v('nome')||!v('empresa')){r.textContent='Preencha o seu nome e a empresa.';r.hidden=false;(v('nome')?f.elements.empresa:f.elements.nome).focus();return}
if(!f.elements.aceite.checked){r.textContent='Marque o aceite para continuar.';r.hidden=false;f.elements.aceite.focus();return}
r.hidden=true;var t='Olá! Quero agendar a primeira conversa sobre o Vigia Fiscal.\nNome: '+v('nome')+'\nEmpresa: '+v('empresa')+'\nUsa TOTVS RM: '+v('rm')+'\nNotas de serviço por mês: '+v('volume')+(v('msg')?'\nMensagem: '+v('msg'):'')+'\nLi e aceitei a Política de Privacidade e os Termos de Uso.';
window.open('https://wa.me/5531992952906?text='+encodeURIComponent(t),'_blank','noopener')};
var p=d.querySelector('.priv'),K='tonalli_aviso_privacidade';
try{if(p&&!localStorage.getItem(K)){p.hidden=false;p.querySelector('button').onclick=function(){localStorage.setItem(K,'1');p.hidden=true}}}catch(e){}
if(!d.querySelector('.sol-wa')){var w=d.createElement('a');w.className='sol-wa';w.href='https://wa.me/5531992952906?text='+encodeURIComponent('Olá! Quero falar com a TONALLI sobre o Vigia Fiscal.');w.target='_blank';w.rel='noopener';w.setAttribute('aria-label','Falar com a TONALLI no WhatsApp');w.innerHTML='<span class="sol-rotulo">Falar com a TONALLI</span><span class="sol-btn"><img src="/assets/tonalli-mark.svg" alt="" width="38" height="38"><span class="wa-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 1.9 17.8L0 24l6.4-1.7A11.8 11.8 0 0 0 12 23.8c6.5 0 11.9-5.3 11.9-11.800 0-3.200-1.200-6.100-3.400-8.500zM12 21.800c-1.800 0-3.500-.5-5-1.400l-.4-.2-3.800 1 1-3.700-.2-.4A9.800 9.800 0 1 1 12 21.800zm5.400-7.400c-.3-.1-1.800-.9-2-1-.3-.1-.5-.1-.7.100-.2.300-.8 1-1 1.200-.2.200-.4.200-.6.100-1.800-.9-3-1.600-4.100-3.600-.3-.5.300-.5.900-1.700.1-.2 0-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.1.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.600.7.600-.1 1.800-.7 2-1.400.3-.7.300-1.300.2-1.400-.1-.1-.3-.2-.6-.3z"/></svg></span></span>';d.body.appendChild(w);var pv=d.querySelector('.priv');if(pv&&!pv.hidden)w.style.setProperty('--priv',(pv.offsetHeight+28)+'px')}
})();
(function(){if(!document.querySelector('.escolha'))return;const P=[["Essencial","R$ 390","Implantação de R$ 1.500, uma vez.","Empresa com um CNPJ que quer saber logo quando uma nota trava.",["Tudo o que está em “Em todos os planos”, abaixo","Franquia de 100 mensagens de WhatsApp por mês"]],
["Profissional","R$ 790","Implantação de R$ 1.500, uma vez.","Empresa com filiais ou com volume que já não dá para conferir nota por nota.",["Tudo do Essencial","Até 5 CNPJs no mesmo painel","Franquia de 300 mensagens de WhatsApp por mês","Volume conferido no seu ambiente antes de começar a mensalidade"]],
["Avançado","R$ 1.490","Implantação de R$ 2.500, uma vez.","Grupo com várias filiais e prefeituras, que precisa de acompanhamento todo mês.",["Tudo do Profissional","Até 10 CNPJs no mesmo painel","Franquia de 600 mensagens de WhatsApp por mês","Conversa mensal para revisar as notas com problema"]],
["Escala","R$ 2.490","Implantação de R$ 3.500, uma vez.","Operação de alto volume, com muitas filiais e uma equipe cuidando das notas.",["Tudo do Avançado","Até 20 CNPJs no mesmo painel","Franquia de 1.000 mensagens de WhatsApp por mês","Conversa de acompanhamento a cada 15 dias"]],
["Enterprise","Sob proposta","Implantação definida na proposta.","Quem passa de 100 mil notas por mês ou tem mais de 20 CNPJs.",["Tudo do Escala","CNPJs, WhatsApp e acompanhamento definidos na proposta"]]];
const $=i=>document.getElementById(i),f=document.querySelector(".escolha");
function ver(){const i=Math.max(+f.n.value,+f.c.value),p=P[i];$("r-nome").textContent=p[0];$("r-preco").textContent=p[1];$("r-mes").hidden=i===4;$("r-impl").textContent=p[2];const so=$("r-soma");if(so){so.hidden=i===4;so.textContent="Para começar: R$ "+["1.890","2.290","3.990","5.990"][i]+", somando a implantação e a primeira mensalidade."}$("r-quem").textContent=p[3];
$("r-inclui").replaceChildren(...p[4].map(t=>{const l=document.createElement("li");l.textContent=t;return l}));
$("r-zap").href="https://wa.me/5531992952906?text="+encodeURIComponent("Olá! Quero uma proposta do Vigia Fiscal, plano "+p[0]+".");
document.querySelectorAll(".dg[data-p]").forEach(e=>e.classList.toggle("on",+e.dataset.p===i))}
f.addEventListener("change",ver);ver();
})();
