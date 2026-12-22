/* Pasta "NEE" (necessidades educativas específicas), à parte na página "Fichas de aula".
   Mesmo formato de js/fichas.js, com onde: ['sozinho'].
   Exemplo: { id: 'sozinho-exemplo', onde: ['sozinho'], tema: 'Orientação', t: 'Título', d: 'Uma frase.', tempo: '15 min', sol: false } */
/* Geradas por "Fichas de aula/gerador-sozinho/fazer.sh", na pasta do projeto. Uma página, uma tarefa, exemplo desenhado e quase sem texto. */
FICHAS = FICHAS.concat([
  { id: 'sozinho-todas', onde: ['sozinho'], tema: '7.º ano: todas de uma vez', t: 'As 22 fichas do 7.º ano juntas', d: 'Um só ficheiro para imprimir tudo e guardar numa capa. Imprime só na frente.', sol: false, word: false },
  { id: 'sozinho-rosa-pintar', onde: ['sozinho'], tema: '7.º ano: orientação', t: 'Pintar a rosa dos ventos', d: 'Pinta cada ponta com a cor da letra.' },
  { id: 'sozinho-rosa-escrever', onde: ['sozinho'], tema: '7.º ano: orientação', t: 'Escrever na rosa dos ventos', d: 'Escreve norte, sul, este e oeste. A primeira letra já lá está.' },
  { id: 'sozinho-tracar-pontos', onde: ['sozinho'], tema: '7.º ano: orientação', t: 'As palavras da rosa dos ventos', d: 'Passa por cima dos pontinhos.', sol: false },
  { id: 'sozinho-setas', onde: ['sozinho'], tema: '7.º ano: orientação', t: 'O caminho para casa', d: 'Segue as setas com N, S, E e O e pinta o caminho.' },
  { id: 'sozinho-mapa-terra-mar', onde: ['sozinho'], tema: '7.º ano: mapas', t: 'Pintar a terra e o mar', d: 'Mar azul e terra verde, no mapa do mundo.' },
  { id: 'sozinho-mapa-continentes', onde: ['sozinho'], tema: '7.º ano: mapas', t: 'Pintar os continentes', d: 'Cada continente tem um número e uma cor.', sol: false },
  { id: 'sozinho-ligar-tempo', onde: ['sozinho'], tema: '7.º ano: tempo, clima e animais', t: 'O tempo', d: 'Liga o sol, a chuva, a neve e o vento ao que é preciso.' },
  { id: 'sozinho-quente-frio', onde: ['sozinho'], tema: '7.º ano: tempo, clima e animais', t: 'Quente ou frio?', d: 'Pinta de vermelho o que é quente e de azul o que é frio.' },
  { id: 'sozinho-ligar-animais', onde: ['sozinho'], tema: '7.º ano: tempo, clima e animais', t: 'Onde vive cada animal?', d: 'Liga o animal ao deserto, ao gelo, à floresta ou ao mar.' },
  { id: 'sozinho-labirinto-oasis', onde: ['sozinho'], tema: '7.º ano: tempo, clima e animais', t: 'Labirinto do camelo', d: 'Leva o camelo até à água. É o labirinto mais difícil.' },
  { id: 'sozinho-ligar-relevo', onde: ['sozinho'], tema: '7.º ano: relevo e paisagens', t: 'Montanha, rio, praia e ilha', d: 'Liga as imagens iguais e vê a palavra.' },
  { id: 'sozinho-com-casas', onde: ['sozinho'], tema: '7.º ano: relevo e paisagens', t: 'Onde há casas?', d: 'Põe uma cruz nas paisagens com casas ou prédios.' },
  { id: 'sozinho-pintar-numeros', onde: ['sozinho'], tema: '7.º ano: relevo e paisagens', t: 'Pintar a paisagem', d: 'Montanha, rio, campo e casa, com uma cor para cada número.' },
  { id: 'sozinho-contar', onde: ['sozinho'], tema: '7.º ano: relevo e paisagens', t: 'Quantos vês?', d: 'Conta montanhas, árvores, nuvens e pássaros.' },
  { id: 'sozinho-diferencas-montanha', onde: ['sozinho'], tema: '7.º ano: relevo e paisagens', t: '6 diferenças: a montanha', d: 'Põe uma cruz nas seis diferenças.' },
  { id: 'sozinho-diferencas-campo', onde: ['sozinho'], tema: '7.º ano: relevo e paisagens', t: '6 diferenças: o campo', d: 'Põe uma cruz nas seis diferenças.' },
  { id: 'sozinho-copiar', onde: ['sozinho'], tema: '7.º ano: relevo e paisagens', t: 'Copiar o desenho', d: 'Copia uma montanha e um barco no quadriculado.', sol: false },
  { id: 'sozinho-diferencas-praia', onde: ['sozinho'], tema: '7.º ano: rio e litoral', t: '6 diferenças: a praia', d: 'Põe uma cruz nas seis diferenças.' },
  { id: 'sozinho-limpar-praia', onde: ['sozinho'], tema: '7.º ano: rio e litoral', t: 'Limpar a praia', d: 'Faz um círculo nas oito coisas que são lixo.' },
  { id: 'sozinho-labirinto-mar', onde: ['sozinho'], tema: '7.º ano: rio e litoral', t: 'Labirinto do barco', d: 'Leva o barco até ao mar. É o labirinto mais fácil.' },
  { id: 'sozinho-pontos-cacilheiro', onde: ['sozinho'], tema: '7.º ano: rio e litoral', t: 'O barco do Tejo', d: 'Liga os pontos do 1 ao 20 e pinta.' },
  { id: 'sozinho-tracar-lugares', onde: ['sozinho'], tema: '7.º ano: rio e litoral', t: 'Rio, mar, serra e praia', d: 'Passa por cima das palavras.', sol: false },
  { id: 'simples-detetives-do-bairro', onde: ['sozinho'], tema: '8.º ano: fichas da turma, mais simples', t: 'Detetives do bairro (simples)', d: 'Põem uma cruz no que é problema. Há cinco problemas e três coisas que não são.', tempo: '30 min', modo: '2 folhas, só frente' },
  { id: 'simples-constroi-a-tua-cidade', onde: ['sozinho'], tema: '8.º ano: fichas da turma, mais simples', t: 'Constrói a tua cidade (simples)', d: 'A cidade já está meio feita. Faltam lojas, fábricas e jardins.', tempo: '30 min', modo: '2 folhas, só frente' },
  { id: 'simples-volta-ao-mundo', onde: ['sozinho'], tema: '8.º ano: fichas da turma, mais simples', t: 'Volta ao mundo (simples)', d: 'Seis países em vez de doze, já numerados no mapa.', tempo: '30 min', modo: '2 folhas, só frente' }
]);
