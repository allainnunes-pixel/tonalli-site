/* Demonstracao guiada: tres notas voltaram. Tudo inventado, roda so no navegador. */
(function(){
var d=document,c=d.getElementById('historia');if(!c)return;
var C={escola:{n:'Colégio Exemplo',s:'Curso de férias',v:['1041','1042','1043']},clinica:{n:'Clínica Exemplo',s:'Sessão de fisioterapia',v:['2207','2208','2209']},servicos:{n:'Serviços Exemplo',s:'Manutenção predial',v:['588','589','590']}};
var CRU='E0322 - É obrigatório informar na DPS um item da NBS',S={k:'escola',p:0,t0:0,err:0,nbs:false};
function h(n,a,f){var x=d.createElement(n);a=a||{};for(var k in a){if(k==='t')x.textContent=a[k];else if(k==='on')x.onclick=a[k];else if(k==='c')x.className=a[k];else if(a[k]!=null)x.setAttribute(k,a[k])}(f||[]).forEach(function(y){if(y)x.appendChild(y)});return x}
function b(t,on,c2){return h('button',{type:'button',c:'b '+(c2||'b1'),t:t,on:on})}
function notas(st,cl){var e=C[S.k];return h('ul',{c:'hn'},e.v.map(function(n){return h('li',{},[h('b',{t:'Nota '+n}),h('span',{t:e.s}),h('em',{c:cl,t:st})])}))}
function vai(p){S.p=p;ver();var t=c.querySelector('h2');t.tabIndex=-1;t.focus({preventScroll:true});var y=c.getBoundingClientRect().top;if(y<60||y>innerHeight*.6)scrollTo({top:scrollY+y-90,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
var P=[
function(){return [h('h2',{t:'De que empresa é a nota?'}),h('p',{t:'Escolha a mais parecida com a sua. A história é a mesma; mudam a empresa e o serviço.'}),
  h('div',{c:'hesc'},[['escola','Escola'],['clinica','Clínica'],['servicos','Prestadora de serviços']].map(function(x){return b(x[1],function(){S.k=x[0];S.t0=Date.now();S.err=0;S.nbs=false;vai(1)},'b3')}))]},
function(){return [h('h2',{t:'Dia 5, 9h da manhã. Três notas voltaram.'}),h('p',{t:C[S.k].n+' fecha o mês hoje. É isto que aparece em cada nota:'}),notas('Rejeitada','ru'),h('code',{c:'hc',t:CRU}),
  S.err?h('p',{c:'hav',role:'status',t:'Você reenviou e as três voltaram com o mesmo erro. Sem corrigir a causa, reenviar não resolve.'}):null,
  h('p',{c:'hq',t:'O que você faz?'}),h('div',{c:'bs'},[S.err?null:b('Reenviar as três',function(){S.err=1;vai(1)},'b3'),b('Ver o que o Vigia diz',function(){vai(2)})])]},
function(){return [h('h2',{t:'O Vigia junta as três em um alerta só'}),h('div',{c:'hal'},[h('p',{c:'hsel',t:'3 notas com a mesma causa'}),h('h3',{t:'Falta informar o código NBS do serviço “'+C[S.k].s+'”'}),
  h('dl',{},[h('dt',{t:'Quem resolve'}),h('dd',{t:'Sua equipe, no cadastro do serviço'}),h('dt',{t:'O que fazer'}),h('dd',{t:'Preencher a NBS uma vez e enviar as três de novo'})])]),
  h('p',{t:'Um cadastro corrigido resolve as três. Marque que o caso é seu, para ninguém fazer o mesmo trabalho.'}),h('div',{c:'bs'},[b('Estou cuidando disso',function(){vai(3)})])]},
function(){var cp=h('div',{c:'hcp'+(S.nbs?' ok':''),t:S.nbs?'Preenchido com o código do contador':'Vazio'});
  return [h('h2',{t:'Agora a correção, que é feita por você no RM'}),h('p',{t:'O Vigia só lê. Quem altera o cadastro é a sua equipe. Esta tela é um desenho simplificado, não é a tela do RM.'}),
  h('div',{c:'hrm'},[h('p',{},[h('b',{t:'Cadastro do serviço'})]),h('div',{c:'hf'},[h('span',{t:'Serviço'}),h('div',{c:'hcp ok',t:C[S.k].s})]),h('div',{c:'hf'},[h('span',{t:'Código NBS'}),cp])]),
  h('div',{c:'bs'},[S.nbs?b('Salvar e enviar as três',function(){vai(4)}):b('Preencher a NBS',function(){S.nbs=true;vai(3)})])]},
function(){var s=Math.max(1,Math.round((Date.now()-S.t0)/1000)),t=s<60?s+(s===1?' segundo':' segundos'):Math.floor(s/60)+' min'+(s%60?' e '+(s%60)+' s':'');
  return [h('h2',{t:'As três foram autorizadas'}),notas('Autorizada','rv'),h('p',{},[d.createTextNode('Nesta história, você levou '),h('b',{t:t}),d.createTextNode('. Na vida real, o tempo depende do erro, da prefeitura e de quem corrige.')]),
  h('p',{t:'O que mudou foi a ordem: primeiro a causa, depois o reenvio, e com dono.'}),
  h('div',{c:'bs'},[h('a',{c:'b b1',href:'/demo/',t:'Abrir o painel completo'}),h('a',{c:'b b3',href:'/contato/',t:'Agendar primeira conversa'})]),h('p',{c:'lk'},[h('button',{type:'button',c:'btx',t:'Recomeçar com outra empresa',on:function(){vai(0)}})])]}];
function volta(){if(S.p===3&&S.nbs)S.nbs=false,vai(3);else if(S.p===1&&S.err)S.err=0,vai(1);else vai(S.p-1)}
function ver(){c.replaceChildren();if(S.p){c.appendChild(h('div',{c:'hto'},[h('p',{c:'hpr',t:'Passo '+S.p+' de 4'}),S.p<4?h('button',{type:'button',c:'btx',t:'Voltar',on:volta}):null]));c.appendChild(h('div',{c:'hba','aria-hidden':'true'},[h('i',{style:'width:'+S.p*25+'%'})]))}P[S.p]().forEach(function(x){if(x)c.appendChild(x)})}
ver()})();
