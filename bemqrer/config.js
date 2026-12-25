/* BemQRer: tudo que muda sem mexer no resto fica aqui.
   revisao: true mostra a faixa de previa e marca o que falta (so para conferir aqui dentro).
   demonstracao: true deixa a pagina no ar so para mostrar: diz que os pedidos ainda nao abriram e nao manda mensagem.
   So virar false depois de preencher WhatsApp e vendedor. Os precos foram confirmados pelo Allain em 25/12/2026. */
window.BEMQRER = {
  revisao: false,
  demonstracao: false,
  endereco: 'https://tonalli.com.br/bemqrer/',
  whatsapp: '5531992952906',          // so numeros, com 55 e DDD
  instagram: 'bemqrerbr',   // sem @. Criado pelo Allain em 25/12/2026
  /* cartao de Ano Novo de graca. O aviso some sozinho depois do dia "ate" (mudou o dia? Muda tambem os textos do index.html); ligado: false tira antes. Enquanto o instagram acima estiver vazio, ele diz que abre em breve.
     Quem pede recebe o link de ano-novo/fazer/ e monta sozinho; depois do dia essa pagina fecha, e os cartoes prontos continuam abrindo.
     Vale para quem pedir ate o dia, sem limite de quantidade: "as 100 primeiras pessoas" e concurso para a lei e precisa de autorizacao (pesquisa\11-promocao-ano-novo.md) */
  anoNovo: { ligado: true, ate: '2026-12-31',
    tirados: [] },       // cartao que alguem pediu pra tirar do ar: o codigo sai de oficina\cartao_ano_novo.html. Exemplo: ['1x2y3z']
  /* presente de verdade, em destaque antes dos exemplos inventados. A pessoa pediu pra tirar? ligado: false e publicar. Some na hora do site inteiro.
     Depois, com calma: apagar o bloco "de-verdade" do index.html e as imagens assets\img\real-*.webp.
     Aqui so entra o link: foto de gente de verdade nunca fica neste repositorio, que e publico */
  exemploReal: { ligado: true, link: 'https://duda-acende-a-luz.pages.dev/' },
  prazoEntrega: 'O mais rápido possível.',   // sem numero, por decisao do Allain em 25/12/2026. A pagina completa sozinha: 'A data e combinada na conversa, antes de comecar.'
  inteligencia: 'Claude, da Anthropic',      // empresa da inteligencia artificial que ajuda a montar; aparece na pagina de privacidade
  hospedagem: 'GitHub, no site, e Cloudflare, nos presentes',        // empresa que hospeda o site; aparece na pagina de privacidade
  vendedor: { nome: 'Allain Antonio Duarte Nunes', documento: 'CPF 084.594.536-00', endereco: 'Rua Nelson Soares, 249, Dom Bosco, Belo Horizonte/MG, CEP 30850-⁠620', email: 'bemqrerbr@gmail.com' }   // a lei pede os quatro (Decreto 7.962/2013)
};
