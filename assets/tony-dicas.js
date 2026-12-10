/* TONALLI · Banco de 52 dicas do Tony (uma por semana do ano).
   A dica inicial muda sozinha a cada semana (semana ISO).
   Tocar no Tony continua passando para a próxima dica. */
window.TONY_DICAS = [
 "Código de serviço errado é rejeição certa: confira o cadastro na prefeitura antes de emitir no RM.",
 "Rejeitou? Não reemita no escuro: leia a causa, corrija no RM e só então reenvie.",
 "Confira ISS, IRRF e INSS antes de emitir. Depois da nota, vira retrabalho.",
 "IBS e CBS vêm aí: revise município e alíquotas com calma, sem correr no fechamento.",
 "Nota parada na prefeitura é caixa parado: acompanhe todo dia, não só no fim do mês.",
 "Inscrição municipal vencida ou inativa trava a nota. Confira a validade uma vez por mês.",
 "CEP do cliente de outra cidade gera rejeição. Cadastro limpo evita nota recusada.",
 "CNPJ ou CPF do cliente com dígito errado: a prefeitura recusa na hora. Confira antes.",
 "Data de competência no futuro? A nota volta. Serviço prestado, data certa.",
 "Valor da nota diferente do contrato gera cobrança e cancelamento. Confira os dois.",
 "Alíquota de ISS muda de cidade para cidade. Não copie a da nota anterior sem conferir.",
 "Cliente novo: confira endereço, município e inscrição antes da primeira nota.",
 "Nota rejeitada não some sozinha. Alguém precisa ver, entender e corrigir.",
 "Guarde o código do erro. Ele diz exatamente onde está o problema.",
 "Benefício municipal só vale para quem a prefeitura liberou. Sem liberação, rejeita.",
 "Código de serviço da lista nacional: use o que a sua cidade aceita, não o mais parecido.",
 "Certificado digital vencendo? Renove antes: sem ele, nenhuma nota sai.",
 "Fechamento do mês sem nota pendente: revise as rejeitadas toda sexta-feira.",
 "Descrição do serviço clara evita dúvida do cliente e pedido de cancelamento.",
 "Retenção de ISS: quem retém é o cliente ou é você? Decida antes de emitir.",
 "Simples Nacional: regime errado na nota gera rejeição. Confira o enquadramento.",
 "Município onde o serviço foi feito pode mudar onde o ISS é devido. Atenção!",
 "Nota emitida para o cliente errado não se corrige: cancela e emite outra. Confira o nome.",
 "Duplicou o número da nota? A prefeitura recusa. Numeração em ordem, sempre.",
 "E-mail do cliente errado: ele não recebe a nota e o pagamento atrasa.",
 "Antes de cancelar uma nota, veja o prazo da sua cidade. Passou, complica.",
 "Reforma Tributária: em 2026 é ano de teste. Use para arrumar os cadastros.",
 "Cadastro de serviço desatualizado é a causa número um de rejeição repetida.",
 "Se a mesma rejeição volta toda semana, o problema é cadastro, não a nota.",
 "Confira se a prefeitura da sua cidade já usa a NFS-e Nacional ou sistema próprio.",
 "Tomador pessoa física: o município do CPF dele precisa bater com o da nota.",
 "Desconto na nota: registre do jeito certo para não bagunçar a base do ISS.",
 "Serviço prestado em outra cidade: confira se precisa de cadastro lá também.",
 "Nota aceita é nota com número e código de verificação. Sem isso, não vale.",
 "Alerta rápido vale dinheiro: rejeição vista no mesmo dia se corrige no mesmo dia.",
 "Equipe fiscal e comercial alinhadas: quem vende informa o serviço certo para quem emite.",
 "Confira a natureza da operação: tributada, isenta ou imune muda a nota inteira.",
 "ISS retido na fonte precisa aparecer na nota, senão o cliente paga duas vezes.",
 "Atualize o cadastro quando o cliente mudar de endereço. Nota velha, erro novo.",
 "Teste em ambiente de homologação quando mudar cadastro importante. Sem surpresa.",
 "Guarde os arquivos das notas aceitas: o cliente pode pedir meses depois.",
 "Preço fechado com imposto por dentro ou por fora? Deixe claro antes da nota.",
 "Se a prefeitura está fora do ar, a nota fica pendente. Acompanhe até voltar.",
 "Um responsável por dia para olhar as rejeições. Sem dono, ninguém corrige.",
 "Confira o código do município (IBGE) no cadastro: um dígito muda a cidade.",
 "MEI e Simples têm regras próprias de nota. Não copie o modelo de empresa grande.",
 "Rejeição E0312? O código de serviço não é aceito naquela cidade. Troque o código.",
 "Rejeição E0123? Falta o nome da empresa prestadora. Complete o cadastro.",
 "Rejeição E0550? O benefício municipal não vale para esse serviço ou empresa.",
 "Quiz de 2 minutos no Multiverso Fiscal: descubra onde sua emissão pode melhorar.",
 "Automatizar o aviso de rejeição libera sua equipe para o que importa.",
 "Semana nova, dica nova: o Tony troca a dica toda segunda. Toque para ver mais."
];
window.tonySemanaIndex = function(data){
  var d = data ? new Date(data) : new Date();
  var alvo = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  var dia = alvo.getUTCDay() || 7;               /* segunda=1 ... domingo=7 */
  alvo.setUTCDate(alvo.getUTCDate() + 4 - dia);  /* quinta da mesma semana */
  var inicioAno = new Date(Date.UTC(alvo.getUTCFullYear(), 0, 1));
  var semana = Math.ceil((((alvo - inicioAno) / 86400000) + 1) / 7);
  return (semana - 1) % window.TONY_DICAS.length;
};
