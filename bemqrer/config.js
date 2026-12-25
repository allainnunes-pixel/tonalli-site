/* BemQRer: tudo que muda sem mexer no resto fica aqui.
   revisao: true mostra a faixa de previa e marca o que falta (so para conferir aqui dentro).
   demonstracao: true deixa a pagina no ar so para mostrar: diz que os pedidos ainda nao abriram e nao manda mensagem.
   So virar false depois de preencher WhatsApp, vendedor e prazo, com o preco confirmado. */
window.BEMQRER = {
  revisao: false,
  demonstracao: true,
  endereco: 'https://tonalli.com.br/bemqrer/',
  whatsapp: '',          // so numeros, com 55 e DDD
  instagram: '',         // sem @
  prazoEntrega: '',      // ex.: 'Em geral, 1 dia depois que as fotos chegam.'
  inteligencia: '',      // empresa da inteligencia artificial que ajuda a montar; aparece na pagina de privacidade
  hospedagem: '',        // empresa que hospeda o site; aparece na pagina de privacidade
  vendedor: { nome: '', documento: '', endereco: '', email: '' }   // a lei pede os quatro (Decreto 7.962/2013)
};
