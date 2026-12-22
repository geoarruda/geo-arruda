/* =====================================================================
   BANCO DE PERGUNTAS — reforço do 2.º período (7.º e 8.º anos)
   Junta-se ao js/banco.js: mais perguntas por tema, para haver variedade
   quando o mesmo quiz é jogado várias vezes. As perguntas entram nos
   quizzes que já existem (lista no fim deste ficheiro).
   ids: e01… (8.º ano) e n01… (7.º ano). Não mudar os que já existem.
   Em cada pergunta de escolha, a PRIMEIRA opção é a certa: a posição é
   trocada ao carregar. Carrega depois de js/lugares-dados.js, porque usa
   as fotografias dos Lugares.
   ===================================================================== */
(function () {
  var RU = 'Espaço rural e espaço urbano', MF = 'Morfologia e funções urbanas', PU = 'Problemas urbanos e qualidade de vida';
  var PA = 'Descrição da paisagem', CL = 'Clima: elementos e fatores', BI = 'Climas e formações vegetais', RE = 'Relevo', RI = 'Rios e bacias hidrográficas', LI = 'Litoral';
  var unid = function (c) { return c === PA ? 't7' : c === RU || c === MF || c === PU ? 'pop' : 'm7'; };

  /* imagem: 'nome' = desenho de js/imagens.js; 'foto:id' = fotografia dos Lugares */
  var imagem = function (img) {
    if (!img) return null;
    if (img.indexOf('foto:') !== 0) return { id: img };
    var id = img.slice(5), l = (window.LUGARES_DADOS || []).filter(function (x) { return x.id === id; })[0];
    return l ? { url: 'img/lugares/' + id + '.jpg', alt: l.alt, fonte: l.foto.autor + ', ' + l.foto.licenca + ', Wikimedia Commons' } : null;
  };
  var base = function (id, tipo, cont, d, enun, expl, img) {
    var q = { id: id, tipo: tipo, unidade: unid(cont), conteudo: cont, dificuldade: d, enunciado: enun, explicacao: expl }, im = imagem(img);
    if (im) q.imagem = im;
    return q;
  };
  /* troca a posição da opção certa; opções que são só uma letra ficam por ordem (A, B, C) */
  var conta = 0;
  var opcoes = function (q, ops) {
    var o;
    if (ops.every(function (t) { return /^[A-E]$/.test(t); })) o = ops.slice().sort();
    else { var k = [0, 2, 1, 1, 0, 2, 3][conta++ % 7] % ops.length; o = ops.slice(1); o.splice(k, 0, ops[0]); }
    q.opcoes = o; q.correta = o.indexOf(ops[0]);
    return q;
  };
  var E = function (id, c, d, enun, ops, expl, img) { return opcoes(base(id, 'escolha', c, d, enun, expl, img), ops); };
  var G = function (id, c, d, enun, graf, ops, expl) { var q = opcoes(base(id, 'grafico', c, d, enun, expl), ops); q.grafico = graf; return q; };
  var V = function (id, c, d, enun, resp, expl, img) { var q = base(id, 'vf', c, d, enun, expl, img); q.resposta = resp; return q; };
  var R = function (id, c, d, enun, resp, expl, img) { var q = base(id, 'rapida', c, d, enun, expl, img); q.respostaTexto = resp; return q; };
  var X = function (id, c, d, frase, errado, certo, alt, expl) { var q = base(id, 'erro', c, d, 'Encontra o erro e corrige-o.', expl); q.erro = { frase: frase, errado: errado, correcao: certo, alternativas: alt }; return q; };
  var M = function (id, c, d, mapa, alvos, enun, expl) { var q = base(id, 'mapa', c, d, enun, expl); q.mapa = { modo: 'pais', alvos: alvos }; if (mapa !== 'mundo') q.mapa.base = mapa; return q; };

  /* ---------- Dados dos gráficos ---------- */
  var TERRAS = { tipo: 'tabela', titulo: 'Duas terras diferentes', fonte: 'Dados ilustrativos', cab: ['', 'Terra A', 'Terra B'], linhas: [['Habitantes', '300', '90 000'], ['Habitantes por km²', '12', '4 500'], ['Trabalham na agricultura', 'Muitos', 'Quase ninguém']] };
  var VIAGEM = { tipo: 'barras', titulo: 'Quanto tempo demora a viagem até ao trabalho?', unidade: 'minutos', fonte: 'Dados ilustrativos', cab: ['Transporte', 'Minutos'], linhas: [['Carro (hora de ponta)', 55], ['Autocarro', 45], ['Comboio', 25]] };
  var RENDAS = { tipo: 'linha', titulo: 'Renda de uma casa no mesmo bairro', unidade: 'euros por mês', fonte: 'Dados ilustrativos', cab: ['Ano', 'Renda'], linhas: [['2010', 400], ['2015', 500], ['2020', 800], ['2025', 1100]] };
  var CHUVA_ANO = { tipo: 'barras', titulo: 'Chuva num ano inteiro', unidade: 'mm', fonte: 'Normais climatológicas 1991-2020, consultadas na Wikipédia (valores arredondados)', cab: ['Cidade', 'mm'], linhas: [['Manaus (Brasil)', 2360], ['Bamako (Mali)', 950], ['Assuão (Egito)', 2]] };
  var CHUVA_BAMAKO = { tipo: 'barras', titulo: 'Chuva em Bamako (Mali), zona de savana', unidade: 'mm', fonte: 'Normais climatológicas 1991-2020, consultadas na Wikipédia (valores arredondados)', cab: ['Mês', 'mm'], linhas: [['Jan', 2], ['Mar', 4], ['Mai', 71], ['Jul', 227], ['Set', 176], ['Nov', 2]] };
  var TEMP = { tipo: 'tabela', titulo: 'Temperatura média em três cidades', fonte: 'Normais climatológicas 1991-2020, consultadas na Wikipédia (valores arredondados)', cab: ['Cidade', 'Janeiro', 'Julho'], linhas: [['Manaus (Brasil)', '27 °C', '28 °C'], ['Assuão (Egito)', '16 °C', '35 °C'], ['Utqiagvik (Alasca)', '−24 °C', '5 °C']] };
  var MONTES = { tipo: 'barras', titulo: 'Altitude de quatro montanhas', unidade: 'metros', fonte: 'Wikipédia (valores arredondados)', cab: ['Montanha', 'm'], linhas: [['Evereste (Ásia)', 8849], ['Kilimanjaro (África)', 5895], ['Pico (Açores)', 2351], ['Estrela (continente)', 1993]] };
  var RIOS = { tipo: 'barras', titulo: 'Comprimento de três rios (Portugal e Espanha)', unidade: 'km', fonte: 'Wikipédia', cab: ['Rio', 'km'], linhas: [['Tejo', 1007], ['Douro', 897], ['Guadiana', 818]] };

  var NOVAS = [
    /* =================== 8.º ANO =================== */
    /* ---- Rural e urbano ---- */
    E('e01', RU, 1, 'Qual das paisagens é rural?', ['A', 'B'], 'Em A há campos cultivados, árvores e só uma casa. Em B há prédios, estrada e carros.', 'rural-urbano-ab'),
    E('e02', RU, 1, 'Em qual das paisagens vivem mais pessoas?', ['B', 'A'], 'Em B há muitos prédios altos. Num espaço pequeno vivem muitas pessoas.', 'rural-urbano-ab'),
    E('e03', RU, 1, 'Que pista mostra que a paisagem B é urbana?', ['Os prédios e a estrada com carros', 'Os campos cultivados', 'As árvores à volta da casa'], 'Muitos prédios, estradas e carros são pistas de espaço urbano.', 'rural-urbano-ab'),
    G('e04', RU, 1, 'Qual das terras é uma cidade?', TERRAS, ['Terra B', 'Terra A'], 'A Terra B tem muita gente, muitas pessoas por km² e quase ninguém na agricultura.'),
    G('e05', RU, 2, 'Porque é que a Terra A é rural?', TERRAS, ['Pouca gente e muita agricultura', 'Muita gente por km²', 'Quase não há agricultura'], 'Poucos habitantes, baixa densidade e agricultura: são três sinais de espaço rural.'),
    E('e06', RU, 1, 'Onde é mais provável encontrar uma estação de metro?', ['Numa cidade grande', 'Numa aldeia', 'No meio de um campo'], 'O metro é caro. Só vale a pena onde há muita gente, como em Lisboa e no Porto.'),
    E('e07', RU, 1, 'Muitos jovens saem das aldeias para as cidades. O que procuram?', ['Emprego e estudos', 'Terras para cultivar', 'Lugares com menos gente'], 'Nas cidades há mais empregos, escolas, universidades e serviços.'),
    V('e08', RU, 1, 'Numa cidade não há árvores nem jardins.', false, 'Há sim. Em Lisboa há jardins e o parque de Monsanto, perto de Alcântara. Mas há muito mais prédios e estradas.'),
    V('e09', RU, 2, 'No espaço rural só há agricultura.', false, 'A agricultura é importante, mas também há turismo rural, pequenas lojas, escolas e fábricas.'),
    X('e10', RU, 1, 'No espaço rural há muitos prédios altos e muito trânsito.', 'rural', 'urbano', ['agrícola', 'natural'], 'Prédios altos e trânsito são típicos do espaço urbano.'),
    X('e11', RU, 2, 'Quando muitas pessoas saem de uma aldeia, a população da aldeia aumenta.', 'aumenta', 'diminui', ['fica igual', 'duplica'], 'Se saem muitas pessoas, ficam menos. Ficam sobretudo os mais velhos: a aldeia envelhece.'),
    R('e12', RU, 1, 'Diz uma vantagem de viver no campo e uma vantagem de viver na cidade.', 'Ex.: campo – menos barulho, ar mais limpo; cidade – mais empregos, lojas, hospitais e transportes', 'Não há um lugar perfeito. Cada um tem vantagens e desvantagens.'),

    /* ---- Problemas urbanos ---- */
    E('e13', PU, 1, 'Que problema urbano vês na imagem?', ['Trânsito', 'Falta de emprego', 'Aldeias abandonadas'], 'Há filas de carros parados. É o trânsito, pior nas horas de ponta.', 'transito'),
    E('e14', PU, 1, 'Além do trânsito, que problema causam estes carros?', ['Poluição do ar', 'Falta de água', 'Excesso de espaços verdes'], 'Os motores deitam fumos que sujam o ar e fazem mal à saúde.', 'transito'),
    E('e15', PU, 1, 'Que problema urbano vês na imagem?', ['Lixo na rua', 'Ruído', 'Rendas caras'], 'O contentor está cheio e há sacos no chão. Cheira mal e atrai ratos e insetos.', 'lixo-rua'),
    E('e16', PU, 2, 'Quem pode ajudar a resolver este problema?', ['A câmara e os moradores', 'Só a câmara', 'Só os turistas'], 'A câmara recolhe o lixo. Os moradores separam-no e não o deixam no chão.', 'lixo-rua'),
    E('e17', PU, 1, 'Que problema sentem mais as pessoas que vivem nestes prédios?', ['Ruído', 'Falta de prédios', 'Falta de luz do Sol'], 'Os aviões que passam baixo fazem muito barulho. Em Lisboa, o aeroporto fica dentro da cidade.', 'aviao-casas'),
    G('e18', PU, 1, 'Que transporte demora menos tempo?', VIAGEM, ['O comboio', 'O carro', 'O autocarro'], 'O comboio demora 25 minutos. Não fica preso no trânsito.'),
    G('e19', PU, 1, 'O que aconteceu às rendas neste bairro?', RENDAS, ['Subiram muito', 'Desceram', 'Ficaram iguais'], 'A renda passou de 400 para 1100 euros. Muitas famílias deixam de conseguir pagar.'),
    E('e20', PU, 2, 'As rendas sobem muito num bairro. O que pode acontecer?', ['Famílias que lá vivem têm de mudar de casa', 'As casas ficam mais baratas', 'O bairro fica sem ruas'], 'Quando a casa fica demasiado cara, há famílias que têm de ir viver para mais longe.'),
    V('e21', PU, 1, 'O ruído não faz mal à saúde.', false, 'Faz mal. O ruído todos os dias dificulta o sono e a concentração e causa stress.'),
    V('e22', PU, 1, 'Os espaços verdes melhoram a qualidade de vida na cidade.', true, 'As árvores limpam o ar e dão sombra. Os jardins servem para brincar, descansar e conviver.'),
    X('e23', PU, 1, 'Para ter menos poluição do ar, devemos andar mais de carro.', 'de carro', 'de transportes públicos', ['de avião', 'de mota'], 'Um autocarro leva dezenas de pessoas. São menos carros e menos fumos.'),
    X('e24', PU, 2, 'Uma cidade com boa qualidade de vida tem poucos espaços verdes.', 'poucos', 'muitos', ['zero', 'só dois'], 'Os espaços verdes fazem parte de uma cidade boa para viver.'),
    R('e25', PU, 1, 'Diz uma solução para o lixo e uma solução para o trânsito.', 'Ex.: lixo – mais ecopontos, recolher mais vezes; trânsito – melhores transportes, ciclovias, andar a pé', 'Para cada problema há quase sempre mais do que uma solução.'),

    /* ---- Plantas e funções ---- */
    E('e26', MF, 1, 'Esta é a Baixa de Lisboa vista de cima. Como são as ruas?', ['Direitas e paralelas', 'Tortas e estreitas', 'Em círculos'], 'As ruas foram desenhadas a régua, depois do terramoto de 1755. É uma planta ortogonal.', 'foto:baixa'),
    E('e27', MF, 2, 'Este é o bairro de Alfama. Que tipo de planta tem?', ['Irregular', 'Ortogonal', 'Radioconcêntrica'], 'As casas estão muito juntas, sem uma ordem. O bairro é muito antigo e cresceu aos poucos.', 'foto:alfama'),
    E('e28', MF, 1, 'Nesta praça de Lisboa, como são as avenidas?', ['Saem do centro, como raios', 'São todas paralelas', 'São curvas e estreitas'], 'É o Marquês de Pombal. As avenidas saem da rotunda como raios: é a ideia da planta radioconcêntrica.', 'foto:marques-pombal'),
    E('e29', MF, 2, 'Paris vista de cima: que planta tem esta zona?', ['Radioconcêntrica', 'Ortogonal', 'Irregular'], 'Doze avenidas saem do Arco do Triunfo, como uma estrela.', 'foto:paris-etoile'),
    E('e30', MF, 2, 'Este bairro do Rio de Janeiro cresceu…', ['aos poucos e sem um plano', 'com um plano feito a régua', 'à volta de um porto'], 'É a Rocinha. As casas foram ocupando a encosta, no espaço que havia. A planta é irregular.', 'foto:rocinha'),
    E('e31', MF, 1, 'Que função urbana vês nesta fotografia?', ['Portuária', 'Residencial', 'Religiosa'], 'Os guindastes e os contentores mostram que é um porto. Há um terminal destes em Alcântara.', 'foto:porto-alcantara'),
    E('e32', MF, 1, 'Que função urbana vês nesta rua?', ['Comercial', 'Industrial', 'Agrícola'], 'É a Rua Augusta, na Baixa: tem lojas, cafés e esplanadas.', 'foto:rua-augusta'),
    E('e33', MF, 2, 'Aqui trabalham os deputados que fazem as leis. Que função é esta?', ['Político-administrativa', 'Comercial', 'Industrial'], 'É a Assembleia da República, em Lisboa. Onde se governa, a função é político-administrativa.', 'foto:parlamento'),
    E('e34', MF, 1, 'Que função tem a zona A?', ['Residencial', 'Comercial', 'Portuária'], 'Tem prédios de habitação. Onde as pessoas moram, a função é residencial.', 'bairro-funcoes'),
    E('e35', MF, 1, 'Que letra mostra a função comercial?', ['B', 'A', 'E'], 'Em B há lojas e cafés.', 'bairro-funcoes'),
    E('e36', MF, 2, 'Porque é que a zona E fica junto ao rio?', ['Para os barcos poderem carregar e descarregar', 'Para as pessoas terem boa vista', 'Para regar os campos'], 'É a zona do porto. Os barcos chegam e partem pelo rio, como em Alcântara.', 'bairro-funcoes'),
    R('e37', MF, 2, 'O que é uma planta funcional?', 'Uma planta que mostra, com cores, para que serve cada zona da cidade', 'Cada cor é uma função: habitação, comércio, serviços, indústria, espaços verdes…', 'bairro-funcoes'),
    V('e38', MF, 1, 'Uma zona da cidade só pode ter uma função.', false, 'Pode ter várias. Em muitas ruas há lojas no rés do chão e casas nos andares de cima.'),
    X('e39', MF, 1, 'Uma zona com muitas fábricas e armazéns tem função residencial.', 'residencial', 'industrial', ['religiosa', 'comercial'], 'Fábricas são indústria. Alcântara já foi um bairro com muitas fábricas.'),

    /* =================== 7.º ANO =================== */
    /* ---- Paisagem ---- */
    E('n01', PA, 1, 'Qual destes elementos da imagem é natural?', ['O mar', 'O farol', 'O barco'], 'O mar não foi feito pelas pessoas. O farol e o barco foram.', 'praia-farol'),
    E('n02', PA, 1, 'Qual destes elementos da imagem é humano?', ['O farol', 'A areia', 'O mar'], 'O farol foi construído pelas pessoas para guiar os barcos.', 'praia-farol'),
    E('n03', PA, 1, 'O que está mais perto de quem observa (primeiro plano)?', ['A areia', 'O farol', 'O céu'], 'O primeiro plano fica na parte de baixo da imagem: é a areia da praia.', 'praia-farol'),
    E('n04', PA, 1, 'Qual das paisagens foi mais transformada pelas pessoas?', ['B', 'A'], 'Em B quase tudo foi construído. Mas em A os campos cultivados também são obra das pessoas.', 'rural-urbano-ab'),
    E('n05', PA, 2, 'Nesta fotografia de Lisboa, qual é o elemento natural?', ['O rio Tejo', 'A estátua', 'Os prédios'], 'O rio vê-se ao fundo. A estátua, os prédios e as avenidas foram construídos.', 'foto:marques-pombal'),
    E('n06', PA, 1, 'Vais ao miradouro e desenhas o que vês. Que observação é esta?', ['Direta', 'Indireta'], 'Estás no lugar e vês com os teus olhos: é observação direta.'),
    E('n07', PA, 2, 'O que é um esboço da paisagem?', ['Um desenho simples do que se vê', 'Um mapa com escala', 'Uma fotografia de satélite'], 'No esboço desenhamos só o mais importante e escrevemos legendas.'),
    V('n08', PA, 1, 'Uma paisagem fica sempre igual ao longo do tempo.', false, 'As paisagens mudam. Alcântara, por exemplo, tinha muitas fábricas e hoje tem lojas e escritórios.'),
    V('n09', PA, 1, 'As montanhas são um elemento humano da paisagem.', false, 'São um elemento natural: não foram feitas pelas pessoas.', 'planos-paisagem'),
    X('n10', PA, 1, 'Ver uma paisagem num vídeo é observação direta.', 'direta', 'indireta', ['natural', 'relativa'], 'No vídeo não estás no lugar. É observação indireta.'),
    R('n11', PA, 1, 'Diz um elemento natural e um elemento humano desta imagem.', 'Ex.: natural – mar, areia, céu; humano – farol, casas, barco', 'Natural: não foi feito pelas pessoas. Humano: foi construído.', 'praia-farol'),

    /* ---- Clima ---- */
    E('n12', CL, 1, '"Amanhã vai estar muito vento em Alcântara." Isto é…', ['O estado do tempo', 'O clima'], 'Fala de um só dia, por isso é o estado do tempo.'),
    X('n13', CL, 1, 'O clima é o que acontece na atmosfera num só dia.', 'num só dia', 'ao longo de muitos anos', ['numa hora', 'numa semana'], 'Num só dia temos o estado do tempo. O clima é o costume, durante cerca de 30 anos.'),
    V('n14', CL, 1, 'O estado do tempo pode mudar no mesmo dia.', true, 'De manhã pode chover e à tarde fazer sol. O clima é que muda muito devagar.'),

    /* ---- Climas e biomas ---- */
    E('n15', BI, 1, 'O que acontece às árvores desta floresta no outono?', ['As folhas mudam de cor e caem', 'Crescem flores', 'Ficam cobertas de areia'], 'É a floresta temperada. As folhas caem no outono e voltam a nascer na primavera.', 'bioma-temperada'),
    E('n16', BI, 2, 'Que bioma é este?', ['Floresta temperada', 'Floresta equatorial', 'Savana'], 'As folhas mudam de cor e caem no outono. A floresta equatorial está sempre verde.', 'bioma-temperada'),
    E('n17', BI, 1, 'Onde podes encontrar esta paisagem?', ['Na Antártida', 'No Saara', 'Na Amazónia'], 'Gelo por todo o lado e pinguins: é a Antártida, à volta do polo sul.', 'bioma-gelo'),
    E('n18', BI, 2, 'Porque há tão poucas plantas aqui?', ['Faz demasiado frio', 'Chove demasiado', 'Faz demasiado calor'], 'O chão está coberto de gelo quase todo o ano. As plantas não conseguem crescer.', 'bioma-gelo'),
    E('n19', BI, 1, 'Porque há tão poucas plantas aqui?', ['Quase não chove', 'Há demasiadas árvores', 'Há sempre neve'], 'Sem água, só vivem plantas adaptadas à seca, como os catos.', 'bioma-deserto'),
    E('n20', BI, 1, 'O que está a acontecer à floresta?', ['Está a ser cortada', 'Está a crescer', 'Está coberta de neve'], 'Só ficaram os troncos. A isto chama-se desflorestação.', 'desflorestacao'),
    E('n21', BI, 2, 'O que acontece aos animais quando se corta a floresta?', ['Perdem o abrigo e o alimento', 'Ficam com mais espaço para viver', 'Não lhes acontece nada'], 'Muitos animais só vivem na floresta. Sem ela, podem desaparecer.', 'desflorestacao'),
    G('n22', BI, 1, 'Em que cidade chove mais?', CHUVA_ANO, ['Manaus', 'Bamako', 'Assuão'], 'Manaus fica na Amazónia, na floresta equatorial. Chove lá durante todo o ano.'),
    G('n23', BI, 2, 'Qual destas cidades fica no deserto?', CHUVA_ANO, ['Assuão', 'Manaus', 'Bamako'], 'Em Assuão quase nunca chove: 2 mm num ano inteiro. Fica no deserto do Saara, junto ao rio Nilo.'),
    G('n24', BI, 2, 'Na savana chove…', CHUVA_BAMAKO, ['só numa parte do ano', 'o ano todo por igual', 'nunca'], 'Há uma estação das chuvas (de junho a setembro) e uma estação seca (de novembro a março).'),
    G('n25', BI, 1, 'Qual destas cidades é a mais fria?', TEMP, ['Utqiagvik', 'Manaus', 'Assuão'], 'Fica no Alasca, perto do polo norte. Em janeiro a média é de 24 graus negativos. É zona de tundra.'),
    G('n26', BI, 2, 'Em que cidade a temperatura é quase igual em janeiro e julho?', TEMP, ['Manaus', 'Assuão', 'Utqiagvik'], 'Manaus fica perto do Equador. Lá faz calor o ano inteiro.'),
    V('n27', BI, 1, 'Quanto mais perto dos polos, mais calor faz.', false, 'É ao contrário: junto aos polos faz muito frio. O calor é maior perto do Equador.', 'zonas-climaticas'),
    V('n28', BI, 2, 'Nos desertos quentes, as noites também são sempre muito quentes.', false, 'De dia faz muito calor, mas à noite a temperatura desce muito. Não há nuvens para guardar o calor.', 'bioma-deserto'),
    X('n29', BI, 1, 'Na tundra há muitas árvores altas.', 'muitas árvores altas', 'plantas muito baixas, como musgos', ['muitos catos', 'palmeiras'], 'Na tundra faz muito frio e o solo está gelado. As árvores não conseguem crescer.'),
    M('n30', BI, 2, 'mundo', ['RU', 'CA', 'US', 'GL', 'NO', 'SE', 'FI', 'IS'], 'Clica num país ou território com tundra, perto do polo norte.', 'A tundra fica no norte da Rússia, do Canadá, do Alasca (Estados Unidos) e da Europa, e na Gronelândia.'),
    M('n31', BI, 2, 'mundo', ['CD', 'CG', 'GA', 'CM', 'GQ', 'CF'], 'Clica num país com floresta equatorial em África, perto do Equador.', 'A maior fica na bacia do rio Congo: República Democrática do Congo, Congo, Gabão, Camarões…'),
    M('n32', BI, 2, 'mundo', ['TZ', 'KE', 'UG'], 'Clica num país famoso pelos safaris na savana, no leste de África.', 'Quénia e Tanzânia. Lá vivem leões, girafas, zebras e elefantes.'),

    /* ---- Relevo ---- */
    E('n33', RE, 1, 'Em que ponto faz mais frio?', ['C', 'A', 'B'], 'C é o ponto mais alto: 2000 m e 8 °C.', 'montanha-altitude'),
    E('n34', RE, 1, 'Quando subimos uma montanha, a temperatura…', ['desce', 'sobe', 'fica igual'], 'Quanto maior é a altitude, mais frio faz. Por isso há neve na Serra da Estrela.', 'montanha-altitude'),
    E('n35', RE, 1, 'Que letra mostra as terras mais altas?', ['C', 'A', 'B'], 'C está a castanho. Na legenda, castanho é mais de 1000 m.', 'hipsometrico'),
    E('n36', RE, 2, 'Que altitude pode ter o ponto A?', ['100 m', '700 m', '1500 m'], 'A está a verde. Na legenda, verde vai de 0 a 200 m.', 'hipsometrico'),
    E('n37', RE, 1, 'Que letra mostra uma colina?', ['E', 'A', 'D'], 'A colina é uma elevação pequena e arredondada. Lisboa tem várias.', 'relevo-formas'),
    E('n38', RE, 2, 'Onde é mais fácil construir uma cidade grande?', ['Na planície (D)', 'Na montanha (A)'], 'A planície é baixa e plana. É mais fácil fazer casas e estradas.', 'relevo-formas'),
    G('n39', RE, 1, 'Qual é a montanha mais alta de Portugal?', MONTES, ['Pico', 'Estrela', 'Evereste'], 'É o Pico, nos Açores, com 2351 m. A Serra da Estrela é a mais alta do continente.'),
    V('n40', RE, 1, 'Um planalto é um terreno plano que fica alto.', true, 'É plano como a planície, mas tem maior altitude.'),
    X('n41', RE, 1, 'A planície é uma forma de relevo alta e muito inclinada.', 'alta e muito inclinada', 'baixa e plana', ['alta e plana', 'baixa e inclinada'], 'Alta e inclinada é a montanha.'),
    M('n42', RE, 2, 'mundo', ['FR', 'CH', 'IT', 'AT', 'DE', 'SI'], 'Clica num país da Europa onde ficam os Alpes.', 'Os Alpes passam por França, Suíça, Itália, Áustria, Alemanha e Eslovénia.'),
    M('n43', RE, 2, 'mundo', ['US', 'CA'], 'Clica num país onde ficam as Montanhas Rochosas, na América do Norte.', 'As Montanhas Rochosas ficam no oeste dos Estados Unidos e do Canadá.'),
    M('n44', RE, 2, 'mundo', ['ES', 'FR'], 'Clica num dos países separados pelos Pirenéus.', 'Os Pirenéus são as montanhas entre Espanha e França.'),

    /* ---- Rios ---- */
    E('n45', RI, 1, 'Qual é a letra do rio principal?', ['A', 'B', 'C'], 'O rio principal é o maior. Os outros rios juntam-se a ele.', 'bacia'),
    E('n46', RI, 2, 'O que mostra a linha tracejada (C)?', ['O limite da bacia hidrográfica', 'A margem do mar', 'Uma estrada'], 'Toda a chuva que cai dentro da linha vai para este rio.', 'bacia'),
    E('n47', RI, 1, 'Quantos afluentes tem este rio?', ['4', '1', '10'], 'Conta os rios mais pequenos que se juntam ao rio principal: são quatro.', 'bacia'),
    E('n48', RI, 2, 'A foz A tem uma só boca, muito larga. Chama-se…', ['Estuário', 'Delta', 'Nascente'], 'O Tejo tem uma foz em estuário, em Lisboa.', 'foz-tipos'),
    E('n49', RI, 2, 'Na foz B o rio divide-se em vários braços. Chama-se…', ['Delta', 'Estuário', 'Afluente'], 'O rio Nilo, no Egito, tem uma foz em delta.', 'foz-tipos'),
    E('n50', RI, 1, 'Para que serve uma barragem?', ['Para guardar água e produzir eletricidade', 'Para limpar o lixo do mar', 'Para fazer o rio nascer'], 'A água guardada serve para beber, regar e produzir eletricidade.', 'barragem'),
    G('n51', RI, 1, 'Qual destes rios é o mais comprido?', RIOS, ['Tejo', 'Douro', 'Guadiana'], 'O Tejo tem cerca de 1000 km. É o maior rio da Península Ibérica.'),
    V('n52', RI, 1, 'Um rio leva sempre a mesma quantidade de água durante o ano.', false, 'No inverno chove mais e o rio leva mais água. No verão leva menos.'),
    X('n53', RI, 1, 'O rio Tejo nasce em Lisboa e chega ao mar em Espanha.', 'nasce em Lisboa e chega ao mar em Espanha', 'nasce em Espanha e chega ao mar em Lisboa', ['nasce no Porto e chega ao mar em Lisboa', 'nasce em Lisboa e chega ao mar no Porto'], 'A nascente fica nas montanhas de Espanha e a foz em Lisboa.'),
    R('n54', RI, 1, 'Diz duas coisas que podemos fazer para poupar ou não sujar a água.', 'Ex.: fechar a torneira ao lavar os dentes, tomar duches curtos, não deitar lixo nem óleo na água', 'A água doce é pouca e é de todos.'),
    M('n55', RI, 2, 'portugal', ['porto'], 'Clica no distrito onde o rio Douro chega ao mar.', 'A foz do Douro fica entre o Porto e Vila Nova de Gaia, no distrito do Porto.'),
    M('n56', RI, 2, 'mundo', ['BR'], 'Clica no país onde o rio Amazonas chega ao mar.', 'O Amazonas nasce nos Andes, atravessa a floresta e chega ao Atlântico no Brasil.'),

    /* ---- Litoral ---- */
    E('n57', LI, 1, 'Qual é o perigo para esta casa?', ['A arriba pode cair', 'Há demasiada areia', 'Fica longe do mar'], 'As ondas batem na base e a rocha vai caindo. A casa pode cair com ela.', 'arriba-casa'),
    E('n58', LI, 2, 'O mar desgasta a rocha da arriba. Isto chama-se…', ['Erosão', 'Precipitação', 'Urbanização'], 'Erosão é o desgaste das rochas pela água, pelo vento ou pelo gelo.', 'arriba-casa'),
    E('n59', LI, 1, 'Onde é mais seguro estender a toalha?', ['Longe da base da arriba', 'Encostado à arriba', 'Mesmo por baixo da casa'], 'Podem cair pedras sem aviso. Respeita sempre os sinais de perigo.', 'arriba-casa'),
    E('n60', LI, 2, 'Para que servem as dunas?', ['Protegem a terra do avanço do mar', 'Servem para estacionar carros', 'Fazem as ondas maiores'], 'As dunas são uma barreira natural. Por isso usamos os passadiços e não pisamos as plantas.'),
    E('n61', LI, 1, 'Qual destas é uma costa alta?', ['Uma arriba', 'Uma praia de areia'], 'A arriba é alta e rochosa. A praia é uma costa baixa.'),
    V('n62', LI, 1, 'Podemos andar em cima das dunas à vontade.', false, 'As plantas seguram a areia. Se as pisamos, a duna desfaz-se. Usa os passadiços.'),
    V('n63', LI, 1, 'Portugal continental tem mar a oeste e a sul.', true, 'É o oceano Atlântico. A norte e a este fica Espanha.'),
    X('n64', LI, 1, 'Uma praia é uma parede de rocha alta junto ao mar.', 'Uma praia', 'Uma arriba', ['Uma duna', 'Uma baía'], 'A praia é baixa e tem areia ou pedras soltas.'),
    R('n65', LI, 1, 'Diz uma atividade que as pessoas fazem no litoral.', 'Ex.: pesca, turismo e praia, surf, trabalho no porto, passeios de barco', 'No litoral vive e trabalha a maior parte da população portuguesa.'),
    M('n66', LI, 1, 'portugal', ['braganca', 'vila-real', 'viseu', 'guarda', 'castelo-branco', 'portalegre', 'evora', 'santarem'], 'Clica num distrito que não tem mar.', 'São oito: Bragança, Vila Real, Viseu, Guarda, Castelo Branco, Santarém, Portalegre e Évora.'),
    M('n67', LI, 2, 'aml', ['almada'], 'Clica no concelho onde fica a Costa da Caparica.', 'Fica em Almada, do outro lado da Ponte 25 de Abril.')
  ];

  /* ---------- Em que quizzes entram ----------
     Entram no fim de quizzes que já existem. Como em cada jogo as perguntas
     são sorteadas, o mesmo quiz passa a sair diferente de cada vez.        */
  var seq = function (l, a, b) { var r = []; for (var i = a; i <= b; i++) r.push(l + (i < 10 ? '0' : '') + i); return r; };
  var JUNTAR = {
    z17: seq('e', 1, 12),
    z21: seq('e', 13, 25),
    z20: seq('e', 26, 39),
    z23: seq('n', 1, 11),
    z25: seq('n', 12, 14),
    z26: seq('n', 15, 32),
    z27: seq('n', 33, 44),
    z28: seq('n', 45, 56),
    z29: seq('n', 57, 67)
  };
  /* quiz novo: só fotografias, para a aula das plantas e funções */
  var NOVOS_QUIZZES = [
    { id: 'z31', titulo: 'Cidades em fotografia', descricao: 'Aulas 4 e 5: fotografias reais de Lisboa, Paris e Rio de Janeiro. Que planta é? Que função tem?', perguntas: seq('e', 26, 33), turmas: ['8.º A', '8.º B'] },
    { id: 'z32', titulo: 'Verdade ou mentira? Cidades', descricao: 'Verdadeiro ou falso e caça ao erro. Bom para abrir ou fechar a aula.', perguntas: ['e08', 'e10', 'e21', 'e23', 'e38', 'e39', 'e09', 'e11', 'e22', 'e24'], turmas: ['8.º A', '8.º B'], relampago: true },
    { id: 'z33', titulo: 'Verdade ou mentira? Meio natural', descricao: 'Verdadeiro ou falso e caça ao erro: clima, biomas, relevo, rios e litoral.', perguntas: ['n14', 'n13', 'n27', 'n29', 'n40', 'n41', 'n52', 'n53', 'n62', 'n63', 'n64', 'n28'], turmas: ['7.º A', '7.º B'], relampago: true }
  ];

  NOVAS.forEach(function (p) { p.base = true; window.BANCO.perguntas.push(p); });
  window.BANCO.quizzes.forEach(function (q) { if (JUNTAR[q.id]) q.perguntas = q.perguntas.concat(JUNTAR[q.id]); });
  NOVOS_QUIZZES.forEach(function (q) { q.base = true; window.BANCO.quizzes.push(q); });
})();
