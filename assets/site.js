(function(){
var d=document,a=d.querySelector('.abre'),m=d.getElementById('menu');
if(a){a.onclick=function(){var on=m.classList.toggle('on');a.setAttribute('aria-expanded',on);a.textContent=on?'Fechar':'Menu'};
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('on')){a.click();a.focus()}});
m.addEventListener('click',function(e){if(e.target.closest('a')&&m.classList.contains('on'))a.click()})}
var abas=[].slice.call(d.querySelectorAll('[role=tab]'));
function abre(b){abas.forEach(function(x){var s=x===b;x.setAttribute('aria-selected',s);x.tabIndex=s?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!s})}
abas.forEach(function(b,i){b.onclick=function(){abre(b)};b.onkeydown=function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var x=abas[(i+n+abas.length)%abas.length];abre(x);x.focus()}}});
[].forEach.call(d.querySelectorAll('[data-ate]'),function(x){var n=Math.round((new Date(x.dataset.ate+'T00:00:00')-new Date(new Date().setHours(0,0,0,0)))/864e5);x.textContent=n>1?'Faltam '+n+' dias':n===1?'Falta 1 dia':n===0?'É hoje':'Já começou'});
var f=d.getElementById('pedido');
if(f)f.onsubmit=function(e){e.preventDefault();var r=f.querySelector('.err'),v=function(n){return f.elements[n].value.trim()};
if(!v('nome')||!v('empresa')){r.textContent='Preencha o seu nome e a empresa.';r.hidden=false;(v('nome')?f.elements.empresa:f.elements.nome).focus();return}
if(!f.elements.aceite.checked){r.textContent='Marque o aceite para continuar.';r.hidden=false;f.elements.aceite.focus();return}
r.hidden=true;var t='Olá! Quero agendar um diagnóstico do Vigia NFS-e.\nNome: '+v('nome')+'\nEmpresa: '+v('empresa')+'\nUsa TOTVS RM: '+v('rm')+'\nNotas de serviço por mês: '+v('volume')+(v('msg')?'\nMensagem: '+v('msg'):'')+'\nLi e aceitei a Política de Privacidade e os Termos de Uso.';
window.open('https://wa.me/5531992952906?text='+encodeURIComponent(t),'_blank','noopener')};
var p=d.querySelector('.priv'),K='tonalli_aviso_privacidade';
try{if(p&&!localStorage.getItem(K)){p.hidden=false;p.querySelector('button').onclick=function(){localStorage.setItem(K,'1');p.hidden=true}}}catch(e){}
})();
