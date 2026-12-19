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
if(!d.querySelector('.sol-wa')){var w=d.createElement('a');w.className='sol-wa';w.href='https://wa.me/5531992952906?text='+encodeURIComponent('Olá! Quero falar com a TONALLI sobre o Vigia NFS-e.');w.target='_blank';w.rel='noopener';w.setAttribute('aria-label','Falar com a TONALLI no WhatsApp');w.innerHTML='<span class="sol-rotulo">Falar com a TONALLI</span><span class="sol-btn"><img src="/assets/tonalli-mark.svg" alt="" width="38" height="38"><span class="wa-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 1.9 17.8L0 24l6.4-1.7A11.8 11.8 0 0 0 12 23.8c6.5 0 11.9-5.3 11.9-11.800 0-3.200-1.200-6.100-3.400-8.500zM12 21.800c-1.800 0-3.500-.5-5-1.400l-.4-.2-3.800 1 1-3.700-.2-.4A9.800 9.800 0 1 1 12 21.800zm5.400-7.400c-.3-.1-1.800-.9-2-1-.3-.1-.5-.1-.7.100-.2.300-.8 1-1 1.200-.2.200-.4.200-.6.100-1.800-.9-3-1.600-4.100-3.600-.3-.5.300-.5.900-1.700.1-.2 0-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1 1-1 2.500s1.100 2.900 1.200 3.100c.1.200 2.100 3.200 5.100 4.500 1.900.8 2.600.9 3.600.7.600-.1 1.800-.7 2-1.400.3-.7.300-1.300.2-1.400-.1-.1-.3-.2-.6-.3z"/></svg></span></span>';d.body.appendChild(w);var pv=d.querySelector('.priv');if(pv&&!pv.hidden)w.style.setProperty('--priv',(pv.offsetHeight+28)+'px')}
})();
