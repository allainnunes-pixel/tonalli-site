/* Envio do teste do Vigia. Só o exemplo (#exemplo) funciona: não há endereço de recebimento, e a CSP da página bloqueia qualquer envio.
   Para ligar de verdade: termo aprovado pelo Allain, lugar de guardar escolhido e encaixe com o recebimento do Vigia. */
(function(){
var d=document,$=function(i){return d.getElementById(i)},EX={origem:'Coligada 1, Empresa Exemplo. Filial 2, Unidade Centro.',arquivos:['notas.xml','historico.xml','cadastros.xml']};
function tela(n){[].forEach.call(d.querySelectorAll('[data-tela]'),function(x){x.hidden=x.getAttribute('data-tela')!==n});scrollTo(0,0)}
function abre(){tela(location.hash==='#exemplo'?'passos':'fechado')}
$('origem').textContent=EX.origem;
var f=$('aceite');
f.onsubmit=function(e){e.preventDefault();var r=f.querySelector('.err'),n=f.elements.nome,c=f.elements.cargo,o=f.elements.ok,falta=!n.value.trim()?n:!c.value.trim()?c:!o.checked?o:null;
if(falta){r.textContent=falta===o?'Marque que leu o termo para continuar.':'Preencha o nome e o cargo.';r.hidden=false;falta.focus();return}
f.hidden=true;$('aceito').textContent='Termo aceito por '+n.value.trim()+', '+c.value.trim()+'.';$('aceito').hidden=false;$('trava').textContent='São '+EX.arquivos.length+' arquivos XML. Confira os nomes antes de enviar.';$('caixa').hidden=false;lista('falta escolher');$('usar').focus()};
function lista(s){var u=$('lista');u.textContent='';EX.arquivos.forEach(function(a){var l=d.createElement('li'),h=d.createElement('h3'),p=d.createElement('p');h.textContent=a;p.textContent=s;l.appendChild(h);l.appendChild(p);u.appendChild(l)})}
$('usar').onclick=function(){lista('pronto para enviar (exemplo)');$('mandar').disabled=false;$('mandar').focus()};
$('mandar').onclick=function(){$('protocolo').textContent='EXEMPLO-0001';$('resumo').textContent=EX.arquivos.join(', ');tela('recebido');$('conteudo').focus()};
addEventListener('hashchange',function(){if(location.hash!=='#conteudo')location.reload()});
abre();
})();
