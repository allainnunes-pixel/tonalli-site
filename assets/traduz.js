/* Tradutor de erro: roda so no navegador. Nada do que a pessoa cola sai da pagina. */
(function(){
var L=window.VG_ERROS||[],d=document;
L.forEach(function(e){try{e.re=new RegExp(e.rx,'i')}catch(x){e.re=null}});
function acha(t){
  t=(t||'').trim();if(!t)return null;
  var i,m;for(i=0;i<L.length;i++)if(L[i].re&&L[i].re.test(t))return L[i];
  m=t.toUpperCase().match(/\b(?:E|RNG)\d{2,4}\b/g)||[];
  /* so o codigo, sem frase: com frase diferente, o mesmo codigo pode ser outro erro */
  if(/[a-zà-ú]{3}/i.test(t.replace(/\b(?:E|RNG)\d{2,4}\b|erro|rejei[cç][aã]o|c[oó]digo|nfs-?e|nota/gi,'')))return null;
  for(var k=0;k<m.length;k++)for(i=0;i<L.length;i++)if((' '+L[i].c+' ').indexOf(' '+m[k]+' ')>=0)return L[i];
  return null}
/* tira documento e e-mail antes de qualquer texto que a pessoa va copiar */
function limpa(t){return t.replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g,'[e-mail]').replace(/\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g,'[CNPJ]').replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g,'[CPF]')}
function recado(e){return (e.t||'Nota de serviço rejeitada'+(e.c?' ('+e.c+')':''))+'\nMotivo: '+e.m+'.\nQuem resolve: '+e.q+'.\nO que fazer:\n'+e.p.map(function(x,i){return (i+1)+'. '+x}).join('\n')+(e.t?'':'\nDepois de corrigir, conferir se a nota foi autorizada.')}
function el(n,c,t){var x=d.createElement(n);if(c)x.className=c;if(t!=null)x.textContent=t;return x}
function copia(b,t){function ok(){var a=b.textContent;b.textContent='Copiado';setTimeout(function(){b.textContent=a},1800)}
  function reserva(){var a=el('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';d.body.appendChild(a);a.select();try{d.execCommand('copy');ok()}catch(x){}a.remove()}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,reserva);else reserva()}
function mostra(r,e,exemplo){r.replaceChildren();
  if(exemplo)r.appendChild(el('p','ex','Exemplo'));
  r.appendChild(el('h2','',(e.c?e.c+': ':'')+e.m));
  var dl=el('dl');dl.appendChild(el('dt','','Quem resolve'));dl.appendChild(el('dd','',e.q));dl.appendChild(el('dt','','O que fazer no RM'));
  var dd=el('dd'),ol=el(e.p.length>1?'ol':'div');e.p.forEach(function(x){ol.appendChild(el(e.p.length>1?'li':'span','',x))});dd.appendChild(ol);dl.appendChild(dd);r.appendChild(dl);
  var a=el('div','ac2'),b=el('button','b bcop','Copiar para quem corrige');b.type='button';b.onclick=function(){copia(b,recado(e))};a.appendChild(b);
  var w=el('a','','Mandar no WhatsApp');w.target='_blank';w.rel='noopener';w.href='https://wa.me/?text='+encodeURIComponent(recado(e));a.appendChild(w);
  var c=el('a','','Mandar por e-mail');c.href='mailto:?subject='+encodeURIComponent('Nota de serviço rejeitada'+(e.c?' ('+e.c+')':''))+'&body='+encodeURIComponent(recado(e));a.appendChild(c);
  if(e.s){var v=el('a','','Ver a página deste erro');v.href='/erros/'+e.s+'/';a.appendChild(v)}r.appendChild(a)}
function vazio(r,t){r.replaceChildren();r.appendChild(el('h2','','Ainda não temos esse erro'));
  r.appendChild(el('p','','Preferimos dizer isso a chutar. Mande o texto para a gente: ele entra na lista quando a causa for conferida.'));
  var m=t.toUpperCase().match(/\b(?:E|RNG)\d{2,4}\b/),k=m&&L.filter(function(e){return (' '+e.c+' ').indexOf(' '+m[0]+' ')>=0})[0];
  if(k){var pk=el('p','','O código '+m[0]+' está na lista, mas com outra mensagem: '),lk=el('a','',k.m);lk.href='/erros/'+k.s+'/';pk.appendChild(lk);r.appendChild(pk)}
  var a=el('a','b bcop','Mandar no WhatsApp');a.target='_blank';a.rel='noopener';
  a.href='https://wa.me/5531992952906?text='+encodeURIComponent('Olá! Este erro de NFS-e não está no tradutor da TONALLI:\n'+limpa(t).slice(0,600));r.appendChild(a);
  r.appendChild(el('p','peq','CPF, CNPJ e e-mail são apagados do texto. Confira antes de enviar.'))}
[].forEach.call(d.querySelectorAll('form.cola'),function(f){
  var ta=f.querySelector('textarea'),r=f.querySelector('.saida');
  function vai(){var t=ta.value;if(!t.trim()){ta.focus();return}var e=acha(t);if(e)mostra(r,e);else vazio(r,t)}
  f.addEventListener('submit',function(ev){ev.preventDefault();vai()});
  ta.addEventListener('paste',function(){setTimeout(vai,0)});
  [].forEach.call(f.querySelectorAll('[data-ex]'),function(b){b.onclick=function(){ta.value=b.dataset.ex;vai()}});
  var ini=f.dataset.inicial;if(ini){var e=acha(ini);if(e)mostra(r,e,true)}});
/* busca da lista de erros */
var q=d.getElementById('busca-erro');
if(q){var it=[].slice.call(d.querySelectorAll('.le a')),gs=[].slice.call(d.querySelectorAll('.le')),st=d.getElementById('busca-n');
  var sem=function(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()};
  it.forEach(function(a){a.__t=sem(a.textContent)});
  q.addEventListener('input',function(){var p=sem(q.value).split(/\s+/).filter(Boolean),n=0;
    it.forEach(function(a){var ok=p.every(function(x){return a.__t.indexOf(x)>=0});a.parentNode.hidden=!ok;if(ok)n++});
    gs.forEach(function(g){g.hidden=![].some.call(g.querySelectorAll('li'),function(x){return !x.hidden})});var na=d.querySelector('nav[aria-label="Erros por assunto"]');if(na)na.hidden=!!p.length;
    st.textContent=n===0?'Nenhum erro com esse texto.':n===1?'1 erro':n+' erros'})}
[].forEach.call(d.querySelectorAll('[data-copia]'),function(b){b.onclick=function(){copia(b,d.getElementById(b.dataset.copia).textContent)}});
window.VG_ACHA=acha;window.VG_LIMPA=limpa;window.VG_UI={mostra:mostra,copia:copia};
})();
