/* Diagnostico "a nota travou": tudo no navegador. Depende de traduz.js. */
(function(){
var d=document,r=d.getElementById('trava-r'),U=window.VG_UI;if(!r||!U)return;
var T={
semvolta:{t:'Nota de serviço parada, sem resposta',m:'A nota foi enviada e a resposta não chegou ao RM',q:'Quem emite a nota; se houver outras paradas, quem cuida do TSS',p:['Não reenvie ainda: a prefeitura pode já ter recebido, e reenviar pode repetir o número.','Procure a nota no portal da prefeitura pelo número do RPS.','Se ela estiver lá, consulte a autorização pelo número do RPS no RM, para trazer a resposta.','Se não estiver, confira a validade do certificado digital da filial.','Se outras notas também pararam, peça para conferir se o TSS está no ar.']},
varias:{t:'Várias notas de serviço pararam juntas',m:'Quando várias notas param ao mesmo tempo, a causa costuma ser uma só',q:'Quem cuida do TSS e dos parâmetros do RM',p:['Confira se o TSS está no ar e se o endereço dele em Parâmetros por Filial está certo.','Confira a validade do certificado digital da filial.','Confira se a versão do layout da filial é a que a prefeitura usa hoje.','Teste com uma nota só. Quando ela passar, envie as outras.']},
cancela:{t:'Cancelamento de nota de serviço não concluído',m:'O pedido de cancelamento foi feito e a nota continua sem situação definida',q:'Quem emite a nota; se o prazo passou, a prefeitura',p:['Veja no portal da prefeitura se a nota já aparece cancelada. Se sim, não peça de novo: acerte a situação no RM.','Confira se o motivo do cancelamento está cadastrado no município da filial.','Se o prazo da prefeitura já passou, pergunte se ela aceita um pedido de análise.']},
diverge:{t:'Nota de serviço com situação diferente no RM e na prefeitura',m:'O RM mostra uma situação e a prefeitura mostra outra',q:'Quem emite a nota, com o fiscal',p:['Guarde a tela do portal da prefeitura com a data e a situação da nota.','Consulte a autorização da nota no RM, para atualizar a situação.','Se continuar diferente, fale com o fiscal antes de emitir outra nota no lugar.']}};
[].forEach.call(d.querySelectorAll('[data-trava]'),function(b){b.onclick=function(){
  [].forEach.call(d.querySelectorAll('[data-trava]'),function(x){x.setAttribute('aria-pressed',x===b)});
  var k=b.dataset.trava,c=d.getElementById('trava-cola');c.hidden=k!=='erro';r.hidden=k==='erro';
  if(k==='erro')c.querySelector('textarea').focus();else U.mostra(r,T[k])}});
})();
