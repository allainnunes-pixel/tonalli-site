/* BemQRer: as musicas famosas que a pessoa ouve e escolhe na pagina principal.
   Cada uma: "id do video no YouTube|nome|artista". So entra video do canal do artista, da gravadora ou do VEVO dele.
   Para conferir se todos ainda estao la e tocam fora do YouTube: python oficina\conferir_musicas.py */
var CANCOES = {
  amor: ['2Vv-BfVoq4g|Perfect|Ed Sheeran', 'ePjtnSPFWK8|Evidências|Chitãozinho & Xororó', 'zwqrmEMB0wc|Velha Infância|Tribalistas', 'yKNxeF4KMsY|Yellow|Coldplay', 'SRfyD8ar7AA|Trevo (Tu)|Anavitória', 'rtOvBOTyX00|A Thousand Years|Christina Perri', 'TynFsTZlGDU|Só Hoje|Jota Quest', 'KmVmoHg9zuU|Exagerado|Cazuza'],
  casar: ['Bpfw47x5a90|Pra Sonhar|Marcelo Jeneci', 'dElRVQFqj-k|Marry You|Bruno Mars', '450p7goxZqg|All of Me|John Legend', 'ICS6uKC93w0|Os Anjos Cantam|Jorge & Mateus', 'sB8_zYjxSGg|Pra Você Guardei o Amor|Nando Reis e Ana Cañas', 'JkK8g6FMEXE|I Don\'t Want to Miss a Thing|Aerosmith'],
  mae: ['sWhy1VcvvgY|Trem-Bala|Ana Vilela', '5ukX7atxjeI|No Dia em que Eu Saí de Casa|Zezé Di Camargo & Luciano', 'IWAxEpyM3q4|Como É Grande o Meu Amor por Você|Roberto Carlos', 'rBrd_3VMC3c|What a Wonderful World|Louis Armstrong', 'xFrGuyw1V8s|Dancing Queen|ABBA', 'cobP9ENT3L0|Aquarela|Toquinho'],
  pai: ['cKEkePEpcp0|Pai|Fábio Jr.', 'cXFiNiesmgY|Meu Querido, Meu Velho, Meu Amigo|Roberto Carlos', 'JfX9qCu_eqk|Tocando em Frente|Chitãozinho & Xororó e Almir Sater', '1YowxWyEJnE|Deixa a Vida Me Levar|Zeca Pagodinho', '1w7OgIMMRc4|Sweet Child O\' Mine|Guns N\' Roses', 'KQetemT1sWc|Here Comes the Sun|The Beatles'],
  amigos: ['oat0l_Dau2Y|Amigo Estou Aqui|Zé da Viola', 'fDio3_1AaJ8|Canção da América|Milton Nascimento', '6k8cpUkKK4c|Count on Me|Bruno Mars', '7Ie4oL17Nwc|É Uma Partida de Futebol|Skank', '6eEOegzrwJg|Dias de Luta, Dias de Glória|Charlie Brown Jr.', 'YVJijQIualA|O Sol|Vitor Kley'],
  avos: ['IWAxEpyM3q4|Como É Grande o Meu Amor por Você|Roberto Carlos', 'nEjoPH2mLjw|Dona Cila|Maria Gadú', 'vGJTaP6anOU|Can\'t Help Falling in Love|Elvis Presley', 'XpqqjU7u5Yc|How Deep Is Your Love|Bee Gees', 'JfX9qCu_eqk|Tocando em Frente|Chitãozinho & Xororó e Almir Sater', 'rBrd_3VMC3c|What a Wonderful World|Louis Armstrong'],
  bicho: ['wDoDYEFIMas|The Pink Panther Theme|Henry Mancini', 'ojULkWEUsPs|Who Let the Dogs Out|Baha Men', 'HaZpZQG2z10|You\'re My Best Friend|Queen', 'oat0l_Dau2Y|Amigo Estou Aqui|Zé da Viola', 'gUpGTRR4Tt4|Meu Abrigo|Melim', '6k8cpUkKK4c|Count on Me|Bruno Mars'],
  todos: ['rBrd_3VMC3c|What a Wonderful World|Louis Armstrong', 'sWhy1VcvvgY|Trem-Bala|Ana Vilela', 'YVJijQIualA|O Sol|Vitor Kley', '6k8cpUkKK4c|Count on Me|Bruno Mars', 'JfX9qCu_eqk|Tocando em Frente|Chitãozinho & Xororó e Almir Sater', 'KQetemT1sWc|Here Comes the Sun|The Beatles'],
  /* so para o cartao de Ano Novo */
  ano: ['EnvXRkjIvgw|Marcas do Que Se Foi|Os Incríveis', '3Uo0JAUWijM|Happy New Year|ABBA', 'QGJuMBdaqIw|Firework|Katy Perry', 'LXX8XSEVc0U|Dias Melhores|Jota Quest', 'WPS8Ore0gIY|Tempos Modernos|Lulu Santos', 'auVytLbKXdU|Novo Tempo|Ivan Lins']
};
Object.keys(CANCOES).forEach(function (g) { CANCOES[g] = CANCOES[g].map(function (l) { l = l.split('|'); return { id: l[0], nome: l[1], de: l[2] }; }); });
