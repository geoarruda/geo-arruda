/* =====================================================================
   JOGOS DE ARRASTAR: os conteúdos. Os termos são os do Caderno.
   Jogo:  { id, ano, t: título, d: descrição, ic: emoji, cad: ids das partes do Caderno, niveis: [...] }
   Nível: { n: nome, tipo, pede: o que fazer, … }
     tipo 'figura'   fig: id em ARR_FIG · tam: [largura, altura] dos espaços · f: letra (em % da largura do desenho)
                     alvos: [[id, x, y, ponto x, ponto y, texto do espaço vazio]] (o ponto é opcional: desenha uma linha até lá)
                     postos: peças que já aparecem no sítio
     tipo 'colunas'  colunas: [[id, título, explicação]]; cada coluna recebe várias peças
     tipo 'pares'    pares: [[id, emoji, texto]]; cada um recebe uma peça
     tipo 'grelha'   jogo das coordenadas (js/coordenadas.js), sem peças · guias: mostra as linhas até aos números · ver 'pontos': ao contrário
     tipo 'cofre'    jogo do cofre (js/cofre.js), sem peças · mapa: id em COF_MAPAS · quantas: direções em cada pista (1 ou 2) · ajuda: rosa dos ventos no ponto de partida
     tipo 'misterio' imagem tapada (js/misterio.js), sem peças · tema: o das imagens em js/misterio-dados.js · cad: partes do Caderno deste tema
     tipo 'aposta'   jogo «Mais ou menos?» (js/mais.js), sem peças · pares: chave de MAIS_PARES (js/mais-dados.js) · cad: partes do Caderno que abrem este nível
   Peça:  [id do espaço certo, texto, pista, sigla ou emoji]. A pista aparece quando a peça cai no sítio errado:
          ajuda a pensar, não diz a resposta.
   ===================================================================== */
var ARRASTAR = (function () {
  /* Rosa dos ventos: 16 pontos à volta do centro. */
  var P = [
    ['N', 'Norte', 'A agulha da bússola aponta para lá.'], ['NNE', 'Nor-nordeste', 'Fica entre o norte e o nordeste.'],
    ['NE', 'Nordeste', 'Fica entre o norte e o este.'], ['ENE', 'És-nordeste', 'Fica entre o este e o nordeste.'],
    ['E', 'Este', 'É o lado onde o Sol nasce.'], ['ESE', 'És-sudeste', 'Fica entre o este e o sudeste.'],
    ['SE', 'Sudeste', 'Fica entre o sul e o este.'], ['SSE', 'Su-sudeste', 'Fica entre o sul e o sudeste.'],
    ['S', 'Sul', 'É o contrário do norte.'], ['SSO', 'Su-sudoeste', 'Fica entre o sul e o sudoeste.'],
    ['SO', 'Sudoeste', 'Fica entre o sul e o oeste.'], ['OSO', 'Oés-sudoeste', 'Fica entre o oeste e o sudoeste.'],
    ['O', 'Oeste', 'É o lado onde o Sol se põe.'], ['ONO', 'Oés-noroeste', 'Fica entre o oeste e o noroeste.'],
    ['NO', 'Noroeste', 'Fica entre o norte e o oeste.'], ['NNO', 'Nor-noroeste', 'Fica entre o norte e o noroeste.']];
  var rosaA = function (f) { return P.map(function (p, i) { var a = i * Math.PI / 8, r = i % 4 === 0 ? 190 : i % 2 === 0 ? 165 : 150; return [p[0], 500 + 405 * Math.sin(a), 300 - 262 * Math.cos(a), 500 + r * Math.sin(a), 300 - r * Math.cos(a)]; }).filter(function (x, i) { return f(i); }); };
  var rosaP = function (f) { return P.filter(function (x, i) { return f(i); }).map(function (p) { return [p[0], p[1], p[2], p[0]]; }); };
  var oito = function (i) { return i % 2 === 0; }, inter = function (i) { return i % 2 === 1; }, todos = function () { return true; };
  var pino = function (id, x, y, lon, lat) { var p = arrLugar(lon, lat); return [id, x, y, p[0], p[1]]; };
  var yl = function (lat) { return arrLugar(0, lat)[1]; };
  /* Três desenhos lado a lado, com linhas de espaços por baixo. */
  var tabela = function (cols, linhas, y0, passo) { var l = []; linhas.forEach(function (r, i) { cols.forEach(function (c, j) { l.push([c + '-' + r[0], 170 + 330 * j, y0 + passo * i, null, null, r[1]]); }); }); return l; };

  return [
  /* Um nível por tema. */
  { id: 'misterio-7', ano: 7, t: 'Imagem mistério', d: 'Uma imagem tapada, que se destapa aos poucos. A turma, sentada, diz o que é e porquê.', ic: '🔍', cad: ['bio-', 'rel-mundo', 'rio-acao', 'rio-barragens', 'lit-costa', 'lit-formas', 'loc-continentes', 'loc-conhecer'], niveis: [
    { n: 'Clima e biomas', tipo: 'misterio', tema: 'biomas', cad: ['bio-'] },
    { n: 'Relevo, rios e litoral', tipo: 'misterio', tema: 'relevo', cad: ['rel-', 'rio-', 'lit-'] },
    { n: 'Visto do espaço', tipo: 'misterio', tema: 'espaco', cad: ['loc-'] }] },

  { id: 'rosa', ano: 7, t: 'Rosa dos ventos', d: 'Revisão do 1.º período: pontos cardeais, colaterais e intermédios.', ic: '🧭', cad: ['loc-rosa', 'loc-relativa'], niveis: [
    { n: 'Cardeais e colaterais', tipo: 'figura', fig: 'rosa', pede: 'Arrasta cada ponto para o seu lugar na rosa dos ventos.', tam: [150, 54], f: 1.9, alvos: rosaA(oito), pecas: rosaP(oito) },
    { n: 'Intermédios', tipo: 'figura', fig: 'rosa16', pede: 'Os outros já lá estão. Arrasta os pontos intermédios.', tam: [150, 54], f: 1.9, alvos: rosaA(todos), postos: rosaP(oito), pecas: rosaP(inter) },
    { n: 'Rosa completa', tipo: 'figura', fig: 'rosa16', pede: 'Completa a rosa dos ventos com os 16 pontos.', tam: [150, 54], f: 1.9, alvos: rosaA(todos), pecas: rosaP(todos) }] },

  { id: 'cofre', ano: 7, t: 'O cofre secreto', d: 'Localização relativa: seguir as pistas no mapa e descobrir o código do cofre.', ic: '🔐', cad: ['loc-relativa', 'loc-rosa'], niveis: [
    { n: 'Lisboa: uma direção', tipo: 'cofre', mapa: 'lisboa', quantas: 1, ajuda: true, pede: 'Clica no lugar secreto. A rosa dos ventos está no ponto de partida.' },
    { n: 'Lisboa: duas direções', tipo: 'cofre', mapa: 'lisboa', quantas: 2, pede: 'Clica no lugar secreto. Tem de estar certo para as duas direções.' },
    { n: 'Portugal', tipo: 'cofre', mapa: 'portugal', quantas: 2, pede: 'Clica na cidade secreta. Tem de estar certa para as duas direções.' }] },

  { id: 'coordenadas', ano: 7, t: 'Latitude e longitude', d: 'Clicar no ponto certo do mapa a partir das coordenadas.', ic: '📍', cad: ['loc-linhas', 'loc-latitude', 'loc-absoluta'], niveis: [
    { n: 'Com ajuda', tipo: 'grelha', guias: true, pede: 'Clica no ponto do mapa com esta latitude e esta longitude. As linhas ajudam-te.' },
    { n: 'Sem ajuda', tipo: 'grelha', pede: 'Clica no ponto do mapa com esta latitude e esta longitude.' },
    { n: 'Ao contrário', tipo: 'grelha', ver: 'pontos', pede: 'Que coordenadas tem o ponto marcado no mapa? Escolhe em cima.' }] },

  { id: 'clima', ano: 7, t: 'Zonas climáticas e biomas', d: 'Zonas, linhas e biomas no planisfério.', ic: '🌡️', cad: ['cli-zonas', 'bio-'], niveis: [
    { n: 'Zonas climáticas', tipo: 'figura', fig: 'zonas', pede: 'Arrasta cada zona climática para o seu lugar no planisfério.', tam: [286, 44], f: 2.05,
      alvos: [['fn', 500, 27], ['tn', 170, 122], ['q', 170, 232], ['ts', 170, 398], ['fs', 500, 493]],
      pecas: [['fn', 'Zona fria do norte', 'Está perto do polo norte.'], ['tn', 'Zona temperada do norte', 'É a zona onde fica Portugal.'], ['q', 'Zona quente', 'O Equador passa a meio desta zona.'], ['ts', 'Zona temperada do sul', 'Está entre a zona quente e o polo sul.'], ['fs', 'Zona fria do sul', 'É a zona da Antártida.']] },
    { n: 'Linhas da Terra', tipo: 'figura', fig: 'linhas', pede: 'Arrasta cada nome para a linha certa.', tam: [270, 44], f: 2.2,
      alvos: [['ca', 500, yl(66.5)], ['cn', 170, yl(23.4)], ['eq', 170, yl(0)], ['cp', 170, yl(-23.4)], ['an', 500, yl(-66.5)]],
      pecas: [['ca', 'Círculo Polar Ártico', 'O Ártico fica à volta do polo norte.'], ['cn', 'Trópico de Câncer', 'É o trópico do hemisfério norte.'], ['eq', 'Equador', 'Divide a Terra em duas metades iguais.'], ['cp', 'Trópico de Capricórnio', 'É o trópico do hemisfério sul.'], ['an', 'Círculo Polar Antártico', 'Passa perto da Antártida.']] },
    { n: 'Biomas', tipo: 'figura', fig: 'biomas', pede: 'Cada ponto marca um lugar. Que bioma existe lá?', tam: [168, 46], f: 1.75,
      alvos: [pino('tundra', 130, 40, -100, 68), pino('pradaria', 110, 150, -100, 42), pino('equatorial', 120, 290, -62, -4), pino('caducifolia', 395, 72, 10, 51), pino('mediterranica', 345, 126, -8, 38), pino('deserto', 390, 180, 10, 24), pino('estepe', 470, 320, 0, 15), pino('savana', 700, 350, 33, -6), pino('taiga', 880, 60, 100, 61), pino('altitude', 890, 190, 86, 28.5)],
      pecas: [['equatorial', 'Floresta equatorial', 'Procura a Amazónia, perto do Equador. Chove todo o ano.'], ['savana', 'Savana', 'Ervas altas e poucas árvores. É onde vivem leões e girafas.'], ['estepe', 'Estepe', 'Tem ervas baixas. Fica mesmo a sul do deserto.'], ['deserto', 'Deserto quente', 'Quase nunca chove. Procura o Sara, no norte de África.'],
        ['mediterranica', 'Floresta mediterrânica', 'É a floresta do sul de Portugal.'], ['caducifolia', 'Floresta caducifólia', 'As árvores perdem as folhas no outono. Procura o centro da Europa.'], ['pradaria', 'Pradaria', 'Ervas altas, no interior dos Estados Unidos.'],
        ['taiga', 'Floresta de coníferas (taiga)', 'Pinheiros e abetos, no norte da Rússia.'], ['tundra', 'Tundra', 'Só musgos e líquenes. É o lugar mais perto do polo norte.'], ['altitude', 'Vegetação de altitude', 'Muda à medida que se sobe. Procura montanhas muito altas.']] }] },

  { id: 'relevo', ano: 7, t: 'Formas de relevo', d: 'Montanha, colina, planalto, planície e vale.', ic: '⛰️', cad: ['rel-formas'], niveis: [
    { n: 'Os nomes', tipo: 'figura', fig: 'relevo', pede: 'Arrasta o nome de cada forma de relevo.', tam: [180, 56], f: 2.6,
      alvos: [['montanha', 110, 505, 170, 250], ['vale', 305, 505, 345, 380], ['planalto', 505, 505, 505, 225], ['colina', 700, 505, 706, 340], ['planicie', 890, 505, 890, 432]],
      pecas: [['montanha', 'Montanha', 'É a elevação mais alta e mais inclinada.'], ['vale', 'Vale', 'É baixo, fica entre elevações e pode ter um rio.'], ['planalto', 'Planalto', 'É plano, mas está alto.'], ['colina', 'Colina', 'É uma elevação pequena e arredondada.'], ['planicie', 'Planície', 'É plana e está baixa.']] },
    { n: 'O que é?', tipo: 'figura', fig: 'relevo-nomes', pede: 'Arrasta a definição de cada forma de relevo.', tam: [184, 84], f: 2,
      alvos: [['montanha', 105, 500, 170, 250], ['vale', 302, 500, 345, 380], ['planalto', 500, 500, 500, 225], ['colina', 698, 500, 706, 340], ['planicie', 895, 500, 895, 432]],
      pecas: [['montanha', 'Elevação alta e inclinada', 'Procura o ponto mais alto do desenho.'], ['vale', 'Terreno baixo entre elevações', 'Procura o sítio por onde passa o rio.'], ['planalto', 'Terreno plano e alto', 'Procura um terreno plano, longe do chão.'], ['colina', 'Elevação pequena e arredondada', 'É mais baixa do que uma montanha.'], ['planicie', 'Terreno plano e baixo', 'Procura um terreno plano, ao nível do rio.']] }] },

  { id: 'rio', ano: 7, t: 'O rio, da nascente à foz', d: 'As partes do rio e o que ele faz em cada troço.', ic: '🏞️', cad: ['rio-percurso', 'rio-acao'], niveis: [
    { n: 'As partes do rio', tipo: 'figura', fig: 'rio', pede: 'Arrasta cada nome para o seu lugar no rio. A seta mostra para onde corre a água.', tam: [212, 50], f: 2.05,
      alvos: [['nascente', 110, 50, 205, 165], ['esquerda', 370, 60, 392, 266], ['afluente', 660, 50, 545, 195], ['confluencia', 755, 190, 624, 338], ['direita', 120, 405, 318, 274], ['leito', 480, 440, 480, 297], ['foz', 760, 490, 868, 385]],
      pecas: [['nascente', 'Nascente', 'É o lugar onde o rio começa.'], ['afluente', 'Afluente', 'É um rio que vai ter a outro rio.'], ['confluencia', 'Confluência', 'É o ponto onde dois rios se juntam.'], ['leito', 'Leito', 'É o terreno por onde o rio corre, debaixo da água.'], ['esquerda', 'Margem esquerda', 'Imagina que vais num barco, virado para a foz. Fica à tua esquerda.'], ['direita', 'Margem direita', 'Imagina que vais num barco, virado para a foz. Fica à tua direita.'], ['foz', 'Foz', 'É o lugar onde o rio acaba.']] },
    { n: 'Os três cursos', tipo: 'figura', fig: 'cursos', pede: 'Completa cada parte do rio: o nome, a forma do vale e o que o rio faz mais.', tam: [310, 76], f: 2.2,
      alvos: tabela(['sup', 'med', 'inf'], [['n', 'Que parte é?'], ['v', 'Como é o vale?'], ['f', 'O que faz mais o rio?']], 262, 106),
      pecas: [['sup-n', 'Curso superior', 'É a parte mais alta do rio.'], ['med-n', 'Curso médio', 'Fica a meio do caminho.'], ['inf-n', 'Curso inferior', 'É a parte mais baixa do rio.'], ['sup-v', 'Vale estreito e fundo', 'Procura um vale com a forma de um V. Lê também a pergunta do espaço.'], ['med-v', 'Vale mais largo', 'Não é o mais estreito nem o mais plano. Lê também a pergunta do espaço.'], ['inf-v', 'Vale muito largo e plano', 'Procura o vale quase sem encostas. Lê também a pergunta do espaço.'], ['sup-f', 'Desgasta as rochas', 'Onde é que a água desce com mais força?'], ['med-f', 'Transporta areia e pedras', 'O rio leva os materiais pelo caminho.'], ['inf-f', 'Deposita areia e lama', 'O rio já vai lento e larga o que traz.']] }] },

  { id: 'litoral', ano: 7, t: 'O litoral', d: 'Arriba, cabo, baía e outras formas da costa.', ic: '🏖️', cad: ['lit-costa', 'lit-formas', 'lit-areia'], niveis: [
    { n: 'Formas do litoral', tipo: 'figura', fig: 'litoral', pede: 'Arrasta cada nome para a forma de litoral certa.', tam: [164, 52], f: 2.4,
      alvos: [['arriba', 95, 480, 107, 285], ['cabo', 292, 505, 292, 355], ['baia', 480, 480, 470, 275], ['praia', 340, 60, 398, 224], ['duna', 520, 60, 482, 170], ['peninsula', 690, 505, 690, 352], ['estuario', 910, 60, 838, 205], ['ilha', 890, 500, 900, 400]],
      pecas: [['arriba', 'Arriba', 'É uma parede de rocha junto ao mar.'], ['praia', 'Praia', 'É a areia que o mar deposita, junto à água.'], ['duna', 'Duna', 'É um monte de areia feito pelo vento.'], ['cabo', 'Cabo', 'É uma ponta de terra que entra pelo mar.'], ['baia', 'Baía', 'É uma entrada do mar na terra.'], ['peninsula', 'Península', 'Tem água à volta, menos por um lado.'], ['ilha', 'Ilha', 'Tem água a toda a volta.'], ['estuario', 'Estuário', 'É a foz de um rio, larga e com uma só saída.']] },
    { n: 'Formas de areia', tipo: 'figura', fig: 'areia', pede: 'Todas estas formas são de areia. Arrasta cada nome.', tam: [184, 54], f: 2.5,
      alvos: [['duna', 120, 60, 112, 196], ['praia', 120, 440, 150, 240], ['restinga', 400, 470, 450, 292], ['barreira', 690, 480, 695, 296], ['tombolo', 885, 110, 898, 250]],
      pecas: [['praia', 'Praia', 'É a areia junto à água. Na Caparica há uma muito comprida.'], ['duna', 'Duna', 'É um monte de areia feito pelo vento.'], ['restinga', 'Restinga', 'É uma língua de areia, presa à terra só por um lado.'], ['barreira', 'Ilha-barreira', 'É de areia, comprida, e não toca na terra.'], ['tombolo', 'Tômbolo', 'É areia que liga uma ilha à terra.']] }] },

  { id: 'misterio-8', ano: 8, t: 'Imagem mistério', d: 'Uma imagem tapada, que se destapa aos poucos. A turma, sentada, diz o que é e porquê.', ic: '🔍', cad: ['fix-plantas', 'fix-problemas', 'agr-culturas', 'agr-tipos', 'silv-floresta', 'min-extracao', 'tra-modos', 'tra-redes'], niveis: [
    { n: 'Cidades', tipo: 'misterio', tema: 'cidades', cad: ['fix-'] },
    { n: 'Atividades económicas', tipo: 'misterio', tema: 'atividades', cad: ['agr-', 'silv-', 'min-', 'com-', 'tra-'] }] },

  { id: 'cidade', ano: 8, t: 'A cidade por dentro', d: 'As áreas da cidade e os tipos de planta.', ic: '🏙️', cad: ['fix-funcoes', 'fix-plantas', 'fix-aml'], niveis: [
    { n: 'Áreas da cidade', tipo: 'figura', fig: 'cidade', pede: 'Para que serve cada área da cidade? Arrasta os nomes.', tam: [214, 56], f: 2.05,
      alvos: [['suburbio', 160, 50], ['residencial', 160, 345], ['centro', 490, 255], ['lazer', 490, 386], ['industrial', 830, 266], ['porto', 830, 440]],
      pecas: [['centro', 'Centro: comércio e serviços', 'Há muitas lojas, bancos e cafés.'], ['residencial', 'Área residencial', 'Serve para morar.'], ['industrial', 'Área industrial', 'Serve para fabricar. Tem chaminés e camiões.'], ['porto', 'Área portuária', 'Serve para carregar navios.'], ['lazer', 'Área de lazer', 'Serve para passear e descansar.'], ['suburbio', 'Subúrbios', 'Ficam fora da cidade. Muita gente vai de lá de comboio para o trabalho.']] },
    { n: 'As plantas', tipo: 'figura', fig: 'plantas', pede: 'Completa cada planta: o nome, as ruas e um exemplo.', tam: [310, 76], f: 2.1,
      alvos: tabela(['irr', 'ort', 'rad'], [['n', 'Que planta é?'], ['r', 'Como são as ruas?'], ['e', 'Exemplo']], 240, 95),
      pecas: [['irr-n', 'Planta irregular', 'Cresceu sem plano.'], ['ort-n', 'Planta ortogonal', 'Parece uma grelha.'], ['rad-n', 'Planta radioconcêntrica', 'Tem círculos à volta do centro.'], ['irr-r', 'Ruas estreitas e curvas', 'Procura a planta mais desarrumada. Lê também a pergunta do espaço.'], ['ort-r', 'Ruas direitas que se cruzam', 'Procura os quarteirões todos iguais. Lê também a pergunta do espaço.'], ['rad-r', 'Ruas que saem do centro e ruas em círculo', 'Procura uma planta parecida com uma roda.'], ['irr-e', 'Alfama', 'É um bairro antigo, cheio de becos.'], ['ort-e', 'Baixa de Lisboa', 'O Marquês de Pombal mandou fazê-la com ruas direitas.'], ['rad-e', 'Moscovo', 'A cidade cresceu em anéis à volta do Kremlin.']] }] },

  { id: 'problemas', ano: 8, t: 'Problema e solução', d: 'Os problemas urbanos e o que se pode fazer.', ic: '🧩', cad: ['fix-problemas', 'fix-solucoes'], niveis: [
    { n: 'Que problema é?', tipo: 'colunas', pede: 'Arrasta cada problema urbano para o grupo certo.',
      colunas: [['amb', '🌳 Ambiente'], ['tra', '🚌 Transportes'], ['hab', '🏠 Habitação'], ['pes', '👥 Pessoas']],
      pecas: [['amb', 'Poluição do ar', 'Pensa no que respiramos.'], ['amb', 'Ruído', 'É um tipo de poluição.'], ['amb', 'Lixo nas ruas', 'Suja a cidade e a natureza.'], ['amb', 'Poucos jardins', 'Falta natureza na cidade.'], ['tra', 'Trânsito', 'Pensa em como nos deslocamos.'], ['tra', 'Autocarros cheios', 'Pensa em como nos deslocamos.'], ['tra', 'Carros em cima do passeio', 'Pensa em como nos deslocamos.'], ['hab', 'Casas caras', 'Pensa no sítio onde moramos.'], ['hab', 'Prédios em mau estado', 'Pensa no sítio onde moramos.'], ['pes', 'Pobreza', 'Pensa em como vivem as famílias.'], ['pes', 'Solidão', 'Muitos idosos sentem isto.'], ['pes', 'Insegurança', 'É o que sente quem tem medo na rua.']] },
    { n: 'Qual é a solução?', tipo: 'pares', pede: 'Arrasta a solução para cada problema.',
      pares: [['transito', '🚗', 'Trânsito e poluição'], ['lixo', '🗑️', 'Lixo nas ruas'], ['jardins', '🌳', 'Falta de jardins'], ['caras', '💶', 'Casas caras'], ['ruinas', '🏚️', 'Prédios em ruínas'], ['solidao', '👵', 'Idosos sozinhos'], ['escuras', '🌙', 'Ruas escuras e inseguras'], ['passeio', '🚙', 'Carros em cima do passeio']],
      pecas: [['transito', 'Mais transportes públicos e ciclovias', 'Assim, menos pessoas usam o carro.'], ['lixo', 'Mais ecopontos e mais recolha', 'O que se põe num ecoponto?'], ['jardins', 'Criar parques e plantar árvores', 'Traz mais verde à cidade.'], ['caras', 'Construir casas a preços baixos', 'Ajuda as famílias com pouco dinheiro.'], ['ruinas', 'Recuperar os edifícios antigos', 'Pensa no que precisa de obras.'], ['solidao', 'Centros de dia e apoio em casa', 'Dá companhia a quem vive só.'], ['escuras', 'Mais candeeiros e mais polícia', 'Ajuda quem tem medo de sair à noite.'], ['passeio', 'Pôr pilaretes para ninguém estacionar', 'Deixa os peões passar.']] }] },

  { id: 'setores', ano: 8, t: 'Os três setores', d: 'Profissões e produtos: primário, secundário ou terciário?', ic: '👷', cad: ['rec-setores', 'ter-setor'], niveis: [
    { n: 'Profissões', tipo: 'colunas', pede: 'Em que setor trabalha cada pessoa?',
      colunas: [['p', 'Primário', 'Retira recursos da natureza'], ['s', 'Secundário', 'Transforma matérias-primas'], ['t', 'Terciário', 'Vende e presta serviços']],
      pecas: [['p', 'Pescador', 'O peixe vem diretamente do mar.', '🎣'], ['p', 'Agricultor', 'Trabalha a terra.', '🌾'], ['p', 'Mineiro', 'Tira minerais do subsolo.', '⛏️'], ['p', 'Pastor', 'Cria animais.', '🐑'], ['p', 'Apicultor', 'O mel vem das abelhas.', '🐝'], ['p', 'Tirador de cortiça', 'A cortiça vem de uma árvore.', '🌳'],
        ['s', 'Padeiro', 'Transforma farinha em pão.', '🥖'], ['s', 'Pedreiro', 'Usa tijolos e cimento para fazer uma casa.', '🧱'], ['s', 'Operário de fábrica', 'Pensa no que acontece numa fábrica.', '🏭'], ['s', 'Costureira de fábrica', 'Transforma tecido em roupa.', '🧵'], ['s', 'Carpinteiro', 'Transforma madeira em móveis.', '🪚'], ['s', 'Soldador de navios', 'Junta peças de metal para construir navios.', '🚢'],
        ['t', 'Motorista da Carris', 'Não faz um produto: transporta pessoas.', '🚌'], ['t', 'Professor', 'Não faz um produto: ensina.', '🏫'], ['t', 'Médica', 'Não faz um produto: cuida de pessoas.', '🩺'], ['t', 'Lojista', 'Vende produtos já feitos.', '🛍️'], ['t', 'Bombeira', 'Não faz um produto: protege as pessoas.', '🚒'], ['t', 'Rececionista de hotel', 'Não faz um produto: atende turistas.', '🛎️']] },
    { n: 'Da natureza à loja', tipo: 'colunas', pede: 'Cada produto passa pelos três setores. Arrasta cada passo.',
      colunas: [['p', 'Primário', 'Retira recursos da natureza'], ['s', 'Secundário', 'Transforma matérias-primas'], ['t', 'Terciário', 'Vende e presta serviços']],
      pecas: [['p', 'Apanhar azeitona', 'A azeitona vem da oliveira.', '🫒'], ['s', 'Fazer azeite no lagar', 'A azeitona transforma-se em azeite.', '🫒'], ['t', 'Vender azeite na mercearia', 'O azeite já está feito.', '🫒'], ['p', 'Pescar sardinhas', 'A sardinha vem do mar.', '🐟'], ['s', 'Pôr sardinhas em lata na fábrica', 'O peixe transforma-se em conserva.', '🐟'], ['t', 'Servir sardinhas no restaurante', 'É um serviço prestado aos clientes.', '🐟'],
        ['p', 'Cortar pinheiros', 'A madeira vem da floresta.', '🌲'], ['s', 'Fazer uma mesa', 'A madeira transforma-se em móvel.', '🌲'], ['t', 'Entregar a mesa em casa', 'A mesa já está feita: só falta o transporte.', '🌲'], ['p', 'Cultivar algodão', 'O algodão vem de uma planta.', '👕'], ['s', 'Fazer camisolas na fábrica', 'O algodão transforma-se em roupa.', '👕'], ['t', 'Vender camisolas no centro comercial', 'A camisola já está feita.', '👕']] }] },

  { id: 'transportes', ano: 8, t: 'Que transporte escolho?', d: 'Os modos de transporte e a melhor escolha para cada viagem.', ic: '🚆', cad: ['tra-modos', 'tra-escolha'], niveis: [
    { n: 'Modos de transporte', tipo: 'colunas', pede: 'Arrasta cada meio e cada característica para o modo certo.',
      colunas: [['rod', '🛣️ Rodoviário'], ['fer', '🛤️ Ferroviário'], ['mar', '🌊 Marítimo'], ['aer', '☁️ Aéreo']],
      pecas: [['rod', 'Carro', 'Anda na estrada.'], ['rod', 'Camião', 'Anda na estrada.'], ['rod', 'Autocarro', 'Anda na estrada.'], ['rod', 'Vai de porta a porta', 'Qual consegue parar mesmo à frente de tua casa?'], ['fer', 'Comboio', 'Olha para onde assentam as rodas.'], ['fer', 'Metro', 'Também anda sobre carris.'], ['fer', 'Só anda nos carris', 'Pensa no comboio.'], ['mar', 'Navio', 'Anda na água.'], ['mar', 'Porta-contentores', 'Vê-se no porto de Alcântara.'], ['mar', 'Leva muita carga, mas é lento', 'Demora semanas a chegar da China.'], ['aer', 'Avião', 'Anda no ar.'], ['aer', 'É o mais rápido, mas é caro', 'Qual usas para chegar depressa ao Brasil?']] },
    { n: 'A melhor escolha', tipo: 'pares', pede: 'Arrasta o melhor transporte para cada situação.',
      pares: [['camiao', '🍊', 'Levar fruta de Espanha até à porta do supermercado'], ['navio', '🛢️', 'Trazer muito petróleo do Brasil para Sines'], ['tubo', '🔥', 'Fazer chegar gás natural, sem parar, por baixo da terra'], ['aviao', '💊', 'Levar um medicamento urgente para os Açores'], ['comboio', '🧳', 'Ir de Lisboa ao Porto com centenas de pessoas, sem ir pela estrada'], ['metro', '🏙️', 'Atravessar o centro de Lisboa por baixo do chão'], ['barco', '🌉', 'Ir do Cais do Sodré a Cacilhas pelo rio'], ['pe', '🥖', 'Ir à padaria, a 5 minutos de casa']],
      pecas: [['camiao', 'Camião', 'Vai de porta a porta com a carga.'], ['navio', 'Navio petroleiro', 'Leva muita carga pelo mar.'], ['tubo', 'Gasoduto (tubo)', 'Não tem rodas nem motorista.'], ['aviao', 'Avião', 'É o mais rápido para sítios longe.'], ['comboio', 'Comboio', 'Leva muita gente entre cidades.'], ['metro', 'Metro', 'Não apanha trânsito, porque anda em túneis.'], ['barco', 'Barco de passageiros', 'Atravessa o Tejo sem usar a ponte.'], ['pe', 'A pé', 'Não polui e não custa dinheiro.']] }] },

  { id: 'mais7', ano: 7, t: 'Mais ou menos?', d: 'Aparecem dois sítios, A e B. Qual é maior? Onde chove mais? A turma vota de braço no ar e depois vê a resposta.', ic: '⚖️', cad: ['loc-continentes', 'loc-conhecer', 'cli-elementos', 'cli-zonas', 'rel-mundo', 'rio-mundo'], niveis: [
    { n: 'Tamanho', tipo: 'aposta', pares: 'tamanho', pede: 'A ou B? Votem de braço no ar. Depois, clica no mais votado.', cad: ['loc-continentes', 'loc-conhecer'] },
    { n: 'Calor', tipo: 'aposta', pares: 'calor', pede: 'A ou B? Votem de braço no ar. Depois, clica no mais votado.', cad: ['cli-zonas'] },
    { n: 'Chuva', tipo: 'aposta', pares: 'chuva', pede: 'A ou B? Votem de braço no ar. Depois, clica no mais votado.', cad: ['cli-elementos'] },
    { n: 'Montanhas e rios', tipo: 'aposta', pares: 'relevo', pede: 'A ou B? Votem de braço no ar. Depois, clica no mais votado.', cad: ['rel-mundo', 'rio-mundo'] }] },

  { id: 'mais8', ano: 8, t: 'Mais ou menos?', d: 'Aparecem dois sítios, A e B. Onde há mais gente? Onde se vive mais anos? A turma vota de braço no ar e depois vê a resposta.', ic: '⚖️', cad: ['pop-evolucao', 'pop-natalidade', 'pop-mortalidade', 'pop-etaria', 'fix-distribuicao', 'fix-urbanizacao', 'fix-portugal', 'mob-fluxos', 'mob-portugal', 'rec-setores'], niveis: [
    { n: 'População', tipo: 'aposta', pares: 'gente', pede: 'A ou B? Votem de braço no ar. Depois, clica no mais votado.', cad: ['pop-evolucao', 'fix-distribuicao'] },
    { n: 'Nascer e viver', tipo: 'aposta', pares: 'vida', pede: 'A ou B? Votem de braço no ar. Depois, clica no mais votado.', cad: ['pop-natalidade', 'pop-mortalidade', 'pop-etaria'] },
    { n: 'Cidades', tipo: 'aposta', pares: 'cidades', pede: 'A ou B? Votem de braço no ar. Depois, clica no mais votado.', cad: ['fix-urbanizacao', 'fix-portugal'] },
    { n: 'Trabalho e migrações', tipo: 'aposta', pares: 'trabalho', pede: 'A ou B? Votem de braço no ar. Depois, clica no mais votado.', cad: ['mob-fluxos', 'mob-portugal', 'rec-setores'] }] }
  ];
})();
