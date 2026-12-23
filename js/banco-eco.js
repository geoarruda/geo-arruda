/* =====================================================================
   BANCO DE PERGUNTAS — atividades económicas (8.º ano, Tema 2 do manual)
   Junta-se ao js/banco.js. ids: g01… Não mudar os que já existem.
   Em cada pergunta de escolha, a PRIMEIRA opção é a certa: a posição é
   trocada ao carregar. As definições batem certo com as do Caderno.
   Desenhos: js/imagens-eco.js.
   ===================================================================== */
(function () {
  var RN = 'Recursos naturais', SA = 'Setores de atividade', AG = 'Agricultura', PF = 'Pecuária e floresta', PE = 'Pesca', IN = 'Indústria', SC = 'Serviços e comércio', TU = 'Turismo', TR = 'Transportes e comunicações';

  var base = function (id, tipo, cont, d, enun, expl, img) {
    var q = { id: id, tipo: tipo, unidade: 'eco', conteudo: cont, dificuldade: d, enunciado: enun, explicacao: expl };
    if (img) q.imagem = { id: img };
    return q;
  };
  /* troca a posição da opção certa; opções que são só uma letra ficam por ordem (A, B, C) */
  var conta = 0;
  var opcoes = function (q, ops) {
    var o;
    if (ops.every(function (t) { return /^[A-E]$/.test(t); })) o = ops.slice().sort();
    else { var k = [1, 0, 2, 0, 1, 2, 3][conta++ % 7] % ops.length; o = ops.slice(1); o.splice(k, 0, ops[0]); }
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
  var BM = 'Banco Mundial (valores arredondados)';
  var SETORES = { tipo: 'barras', titulo: 'Em que setor trabalham as pessoas? (2023)', unidade: '% dos trabalhadores', fonte: BM, cab: ['País', 'Primário', 'Secundário', 'Terciário'], linhas: [['Portugal', 3, 26, 71], ['Moçambique', 73, 6, 21]] };
  var PESCA = { tipo: 'barras', titulo: 'Peixe pescado em 2022', unidade: 'milhões de toneladas', fonte: BM, cab: ['País', 'Peixe'], linhas: [['China', 13.2], ['Indonésia', 7.5], ['Índia', 5.5], ['Portugal', 0.2]] };
  var STOCK = { tipo: 'linha', titulo: 'Sardinhas numa zona do mar', unidade: 'toneladas', fonte: 'Dados ilustrativos', cab: ['Ano', 'Sardinhas'], linhas: [['Ano 1', 90], ['Ano 2', 70], ['Ano 3', 45], ['Ano 4', 20]] };
  var BALANCA = { tipo: 'tabela', titulo: 'Comércio de dois países', fonte: 'Dados ilustrativos', cab: ['Milhões de euros', 'País A', 'País B'], linhas: [['Exportações (vende)', 100, 60], ['Importações (compra)', 80, 90]] };
  var TURISTAS = { tipo: 'linha', titulo: 'Turistas numa vila junto ao mar', unidade: 'turistas', fonte: 'Dados ilustrativos', cab: ['Mês', 'Turistas'], linhas: [['Jan', 200], ['Abr', 900], ['Jul', 4000], ['Ago', 5000], ['Out', 1000], ['Dez', 300]] };
  var NET = { tipo: 'barras', titulo: 'Pessoas que usam a internet (2023)', unidade: '% da população', fonte: BM, cab: ['País', '%'], linhas: [['Alemanha', 93], ['Portugal', 86], ['Moçambique', 20], ['Níger', 13]] };
  var VIAGEM = { tipo: 'tabela', titulo: 'De Lisboa ao Porto', fonte: 'Dados ilustrativos', cab: ['Transporte', 'Tempo', 'Preço'], linhas: [['Comboio', '3 horas', '30 €'], ['Autocarro', '3 horas e meia', '12 €'], ['Avião', '1 hora', '70 €']] };

  var NOVAS = [
    /* ---- Recursos naturais e minas ---- */
    E('g01', RN, 1, 'O que é um recurso natural?', ['O que a natureza dá e as pessoas usam', 'O que se faz numa fábrica', 'O que se compra numa loja'], 'A água, o vento, as árvores e os minerais são recursos naturais.'),
    E('g02', RN, 1, 'Qual destas fontes de energia pode acabar?', ['B', 'A', 'C'], 'B é petróleo. Demora milhões de anos a formar-se: é um recurso não renovável.', 'energia-abc'),
    E('g03', RN, 1, 'Que fonte de energia vês em C?', ['O sol', 'O vento', 'O petróleo'], 'São painéis solares. O sol é um recurso renovável: não se esgota.', 'energia-abc'),
    E('g04', RN, 2, 'O que têm em comum A e C?', ['São energias renováveis', 'Deitam muito fumo', 'Vão acabar em breve'], 'O vento e o sol renovam-se sempre e poluem muito menos.', 'energia-abc'),
    E('g05', RN, 1, 'O algodão de uma camisola é…', ['uma matéria-prima', 'uma fonte de energia', 'um serviço'], 'A matéria-prima é o material usado para fazer um produto.'),
    E('g06', RN, 1, 'Dás uma camisola que já não te serve ao teu primo. O que estás a fazer?', ['Reutilizar', 'Reciclar', 'Extrair'], 'Reutilizar é usar outra vez. Reciclar é transformar o lixo num produto novo.'),
    E('g07', RN, 1, 'O que se tira deste lugar?', ['Pedra', 'Peixe', 'Trigo'], 'É uma pedreira. Em Estremoz, no Alentejo, há pedreiras de mármore.', 'pedreira'),
    E('g08', RN, 2, 'Que problema causa uma pedreira destas?', ['Estraga a paisagem', 'Aumenta a floresta', 'Limpa a água'], 'Fica um buraco enorme, e há poeira e ruído. Quando fecha, devem plantar-se árvores.', 'pedreira'),
    E('g09', RN, 1, 'Para que se usa muito o cobre?', ['Fios elétricos', 'Pão', 'Camisolas'], 'O cobre conduz bem a eletricidade. Em Portugal há uma grande mina em Neves-Corvo.'),
    V('g10', RN, 1, 'O petróleo é um recurso renovável.', false, 'É não renovável: demora milhões de anos a formar-se e pode acabar.'),
    V('g11', RN, 1, 'Fechar a torneira enquanto lavas os dentes é um consumo sustentável.', true, 'Usas só a água de que precisas. Assim não falta às pessoas do futuro.'),
    X('g12', RN, 1, 'O vento é um recurso não renovável.', 'não renovável', 'renovável', ['industrial', 'mineiro'], 'O vento não se esgota. Pode usar-se para produzir eletricidade.'),
    R('g13', RN, 1, 'Quais são os 3 R?', 'Reduzir, reutilizar e reciclar', 'Primeiro reduzir (gastar menos), depois reutilizar e, no fim, reciclar.'),
    M('g14', RN, 2, 'portugal', ['beja'], 'Clica no distrito onde fica a mina de cobre de Neves-Corvo.', 'Fica no distrito de Beja, no Baixo Alentejo.'),
    M('g15', RN, 2, 'mundo', ['US', 'SA', 'RU'], 'Clica num dos três países que mais petróleo produzem.', 'Estados Unidos, Arábia Saudita e Rússia.'),

    /* ---- Setores ---- */
    E('g16', SA, 1, 'Um pescador trabalha em que setor?', ['Primário', 'Secundário', 'Terciário'], 'O setor primário retira recursos da natureza.'),
    E('g17', SA, 1, 'Uma cabeleireira trabalha em que setor?', ['Terciário', 'Secundário', 'Primário'], 'Presta um serviço a outras pessoas. O setor terciário é o do comércio e dos serviços.'),
    E('g18', SA, 1, 'Um pedreiro constrói casas. Em que setor trabalha?', ['Secundário', 'Primário', 'Terciário'], 'A construção pertence ao setor secundário, tal como as fábricas.'),
    E('g19', SA, 2, 'Trigo, farinha, pão à venda. Qual é a ordem dos setores?', ['Primário, secundário, terciário', 'Terciário, primário, secundário', 'Secundário, terciário, primário'], 'O agricultor cultiva, a fábrica transforma e a loja vende.'),
    G('g20', SA, 1, 'Em que setor trabalha mais gente em Portugal?', SETORES, ['Terciário', 'Primário', 'Secundário'], 'Em cada 100 trabalhadores, 71 estão no comércio e nos serviços.'),
    G('g21', SA, 2, 'Em Moçambique, a maior parte das pessoas trabalha…', SETORES, ['na agricultura e na pesca', 'em fábricas', 'em lojas e escritórios'], 'O setor primário tem 73 em cada 100 trabalhadores. É comum nos países em desenvolvimento.'),
    E('g22', SA, 1, 'Quem faz parte da população ativa?', ['Quem trabalha ou procura trabalho', 'Só quem estuda', 'Só quem está reformado'], 'Os desempregados também contam, porque procuram trabalho.'),
    V('g23', SA, 2, 'Um desempregado que procura trabalho faz parte da população ativa.', true, 'População ativa são as pessoas que trabalham ou procuram trabalho.'),
    X('g24', SA, 1, 'As fábricas pertencem ao setor primário.', 'primário', 'secundário', ['terciário', 'comercial'], 'O setor secundário transforma matérias-primas em produtos.'),
    R('g25', SA, 1, 'Diz três profissões do setor terciário que vês no teu bairro.', 'Ex.: motorista, professora, empregado de café, enfermeiro, polícia, caixa de supermercado', 'São todas de comércio ou de serviços.'),

    /* ---- Agricultura ---- */
    E('g26', AG, 1, 'Em qual das imagens há mais rega?', ['A', 'B'], 'A é uma estufa com tubos de rega. O trigo de B vive só com a água da chuva.', 'agri-ab'),
    E('g27', AG, 1, 'Que imagem mostra agricultura intensiva?', ['A', 'B'], 'Na estufa o solo é usado todo o ano e produz-se muito em pouco espaço.', 'agri-ab'),
    E('g28', AG, 2, 'Em B, uma parte do campo está vazia. Porquê?', ['O solo está a descansar (pousio)', 'Os agricultores esqueceram-se', 'É uma estrada'], 'Pousio é o tempo em que o solo fica a descansar. É típico da agricultura extensiva.', 'agri-ab'),
    E('g29', AG, 1, 'Que imagem mostra uma monocultura?', ['A', 'B'], 'Em A há uma só cultura. Mono quer dizer um.', 'campos-ab'),
    E('g30', AG, 1, 'Como se chama a agricultura da imagem B?', ['Policultura', 'Monocultura', 'Pousio'], 'Há várias culturas em campos pequenos, como no Minho.', 'campos-ab'),
    E('g31', AG, 2, 'O que é uma cultura de sequeiro?', ['Vive só com a água da chuva', 'Precisa de muita rega', 'Cresce dentro de água'], 'Exemplo: o trigo. As culturas que precisam de rega, como o arroz, são de regadio.'),
    E('g32', AG, 1, 'Onde é mais fácil usar máquinas agrícolas?', ['Num terreno plano', 'Numa encosta muito inclinada', 'No alto da serra'], 'O relevo é um fator natural da agricultura. Nas planícies o trator anda à vontade.'),
    E('g33', AG, 1, 'Uma família cultiva só para comer. Que agricultura é?', ['De subsistência', 'De mercado', 'Industrial'], 'Se cultiva para vender, é agricultura de mercado.'),
    E('g34', AG, 2, 'O que é a agricultura biológica?', ['Não usa adubos nem pesticidas químicos', 'Usa muitos pesticidas', 'Só se faz em laboratório'], 'Protege o solo, a água e a saúde. Mas produz menos e é mais cara.'),
    E('g35', AG, 1, 'Que rega gasta menos água?', ['Gota a gota', 'Com mangueira forte', 'Encher o campo todo'], 'Na rega gota a gota, a água cai devagar junto da planta.'),
    V('g36', AG, 1, 'Os pesticidas podem matar as abelhas.', true, 'Matam as pragas, mas também outros animais. As abelhas são importantes para haver fruta.'),
    V('g37', AG, 2, 'A agricultura tradicional usa muitas máquinas.', false, 'É feita à mão ou com animais. A agricultura moderna é que usa máquinas.'),
    X('g38', AG, 1, 'O clima é um fator humano da agricultura.', 'humano', 'natural', ['económico', 'industrial'], 'Clima, relevo, solo e água são fatores naturais. Máquinas e trabalhadores são fatores humanos.'),
    X('g39', AG, 2, 'A agricultura extensiva produz muito por hectare.', 'extensiva', 'intensiva', ['tradicional', 'biológica'], 'A intensiva usa muita rega e adubos. A extensiva produz pouco por hectare.'),
    M('g40', AG, 2, 'portugal', ['faro'], 'Clica no distrito onde se produzem muitas laranjas.', 'É o Algarve, no distrito de Faro. Tem muito sol e invernos amenos.'),
    M('g41', AG, 2, 'portugal', ['beja', 'evora', 'portalegre'], 'Clica num distrito do Alentejo, terra de trigo e azeite.', 'Portalegre, Évora e Beja. Os campos são grandes e planos.'),

    /* ---- Pecuária e floresta ---- */
    E('g42', PF, 1, 'Em qual das imagens a pecuária é intensiva?', ['A', 'B'], 'Há muitos animais fechados em pouco espaço. Comem ração.', 'gado-ab'),
    E('g43', PF, 1, 'O que comem as vacas da imagem B?', ['Erva', 'Ração', 'Peixe'], 'Andam ao ar livre, numa pastagem. É pecuária extensiva.', 'gado-ab'),
    E('g44', PF, 1, 'De que árvore se tira a cortiça?', ['Sobreiro', 'Eucalipto', 'Pinheiro-bravo'], 'Portugal é o maior produtor de cortiça do mundo.'),
    E('g45', PF, 1, 'Para que se usa muito o eucalipto?', ['Para fazer papel', 'Para fazer cortiça', 'Para fazer azeite'], 'A madeira do eucalipto vai para as fábricas de papel.'),
    E('g46', PF, 2, 'O que é a desflorestação?', ['Destruição de grandes áreas de floresta', 'Plantação de árvores', 'Limpeza das matas'], 'Acontece, por exemplo, na Amazónia, para criar gado e fazer campos.', 'desflorestacao'),
    V('g47', PF, 1, 'As vacas libertam gases que aquecem o planeta.', true, 'Por isso, comer menos carne ajuda o ambiente.'),
    X('g48', PF, 1, 'A pecuária é o cultivo da floresta.', 'cultivo da floresta', 'criação de animais', ['captura de peixe', 'extração de pedra'], 'O cultivo da floresta chama-se silvicultura.'),
    R('g49', PF, 1, 'Diz duas razões para proteger a floresta.', 'Ex.: limpa o ar, dá oxigénio, protege o solo, abriga animais, dá madeira e cortiça', 'E diz também uma forma de evitar os incêndios.'),

    /* ---- Pesca ---- */
    E('g50', PE, 1, 'Que barco faz pesca local?', ['A', 'B'], 'É pequeno, fica perto da costa e volta no mesmo dia.', 'pesca-ab'),
    E('g51', PE, 1, 'Que barco fica mais tempo no mar?', ['B', 'A'], 'O navio grande vai para longe e fica semanas ou meses no mar.', 'pesca-ab'),
    E('g52', PE, 2, 'Se houver muitos barcos como o B, o que pode acontecer?', ['Pesca-se peixe a mais', 'Nasce mais peixe', 'O mar fica mais fundo'], 'Chama-se sobrepesca: pescar mais peixe do que aquele que nasce.', 'pesca-ab'),
    E('g53', PE, 1, 'O que é o defeso?', ['Tempo em que é proibido pescar uma espécie', 'Um tipo de barco', 'Uma rede muito grande'], 'Serve para os peixes se reproduzirem. A sardinha tem tempo de defeso.'),
    E('g54', PE, 1, 'Criar peixe em tanques ou jaulas chama-se…', ['Aquacultura', 'Agricultura', 'Silvicultura'], 'Muitas douradas e robalos do supermercado vêm da aquacultura.'),
    E('g55', PE, 2, 'Onde há mais peixe?', ['Junto à costa, onde há luz e alimento', 'No fundo escuro do oceano', 'Em água quente e parada'], 'É a plataforma continental: fundo pouco profundo, com luz e muito alimento.'),
    G('g56', PE, 1, 'Que país pescou mais em 2022?', PESCA, ['China', 'Índia', 'Portugal'], 'A China pescou cerca de 13 milhões de toneladas.'),
    G('g57', PE, 2, 'O que está a acontecer às sardinhas?', STOCK, ['São cada vez menos', 'São cada vez mais', 'São sempre as mesmas'], 'Passaram de 90 para 20 toneladas. É um sinal de sobrepesca.'),
    V('g58', PE, 1, 'As redes de malha larga deixam fugir os peixes pequenos.', true, 'Assim os peixes pequenos podem crescer e reproduzir-se.'),
    X('g59', PE, 2, 'A quota de pesca é a quantidade mínima de peixe que se pode pescar.', 'mínima', 'máxima', ['diária', 'normal'], 'Depois de atingir a quota, o barco tem de parar.'),
    M('g60', PE, 2, 'portugal', ['leiria'], 'Clica no distrito onde fica o porto de pesca de Peniche.', 'Peniche fica no litoral, no distrito de Leiria.'),
    M('g61', PE, 1, 'aml', ['sesimbra'], 'Clica no concelho de Sesimbra, que tem um porto de pesca.', 'Fica a sul do Tejo, junto à serra da Arrábida.'),

    /* ---- Indústria ---- */
    E('g62', IN, 1, 'O que faz a indústria transformadora?', ['Transforma matérias-primas em produtos', 'Vende produtos nas lojas', 'Cultiva a terra'], 'Exemplo: algodão, fábrica de roupa, camisola.'),
    E('g63', IN, 1, 'Qual é o melhor lugar para uma fábrica?', ['B', 'A', 'C'], 'B é plano e fica junto à autoestrada e perto do porto. É fácil transportar os produtos.', 'fabrica-onde'),
    E('g64', IN, 2, 'Porque não é boa ideia pôr a fábrica em C?', ['Há muitas casas e pouco espaço', 'Está longe das pessoas', 'Fica na montanha'], 'No centro da cidade o terreno é caro e o fumo e o ruído incomodam quem lá vive.', 'fabrica-onde'),
    E('g65', IN, 1, 'Que problema vês no rio?', ['Água poluída', 'Falta de peixe à venda', 'Barcos a mais'], 'O cano da fábrica deita água suja no rio.', 'fabrica-rio'),
    E('g66', IN, 1, 'O que pode a fábrica fazer para ter menos fumo?', ['Pôr filtros nas chaminés', 'Fazer mais chaminés', 'Trabalhar de noite'], 'Os filtros seguram uma parte das partículas que sujam o ar.', 'fabrica-rio'),
    E('g67', IN, 1, 'Qual destes produtos vem da indústria pesada?', ['Aço', 'Camisola', 'Bolachas'], 'A indústria pesada tem fábricas grandes e gasta muita energia: aço, cimento, navios.'),
    E('g68', IN, 2, 'Uma empresa muda a fábrica para um país com salários mais baixos. Isto chama-se…', ['Deslocalização industrial', 'Sobrepesca', 'Êxodo rural'], 'A empresa gasta menos. Mas no país de onde sai há pessoas que ficam sem emprego.'),
    E('g69', IN, 1, 'Onde há mais fábricas em Portugal?', ['No litoral', 'No interior', 'Nas ilhas'], 'Entre Braga e Setúbal há mais trabalhadores, clientes, portos e autoestradas.'),
    V('g70', IN, 1, 'Uma fábrica pode trazer coisas boas e coisas más a uma terra.', true, 'Cria emprego, mas pode poluir o ar e a água.', 'fabrica-rio'),
    X('g71', IN, 1, 'A mão de obra são as máquinas da fábrica.', 'as máquinas', 'os trabalhadores', ['os produtos', 'os clientes'], 'Mão de obra são as pessoas que trabalham.'),
    M('g72', IN, 2, 'aml', ['palmela'], 'Clica no concelho onde há uma grande fábrica de automóveis.', 'É em Palmela, no distrito de Setúbal.'),
    M('g73', IN, 1, 'mundo', ['CN'], 'Clica no país que tem mais indústria no mundo.', 'É a China. Muitos dos produtos que usamos são feitos lá.'),

    /* ---- Serviços e comércio ---- */
    E('g74', SC, 1, 'Qual destes é um serviço?', ['Uma consulta no hospital', 'Uma cadeira', 'Uma laranja'], 'Um serviço é um trabalho feito para ajudar ou atender outras pessoas.'),
    E('g75', SC, 1, 'Portugal vende vinho a França. Portugal está a…', ['exportar', 'importar', 'reciclar'], 'Exportar é vender a outros países. Importar é comprar a outros países.'),
    E('g76', SC, 1, 'O supermercado do teu bairro faz comércio…', ['a retalho', 'por grosso', 'externo'], 'Vende diretamente ao cliente. O comércio por grosso vende grandes quantidades às lojas.'),
    G('g77', SC, 2, 'Que país tem a balança comercial negativa?', BALANCA, ['País B', 'País A'], 'O País B compra 90 e vende só 60. Compra mais do que vende.'),
    E('g78', SC, 2, 'O que é o comércio justo?', ['Paga um preço justo a quem produz', 'Vende tudo muito barato', 'Só vende pela internet'], 'Ajuda, por exemplo, os pequenos agricultores de café e de cacau.'),
    V('g79', SC, 1, 'Comprar fruta da região polui menos do que comprar fruta que vem de avião.', true, 'A viagem é mais curta, por isso há menos poluição.'),
    X('g80', SC, 1, 'Importar é vender produtos a outros países.', 'vender', 'comprar', ['oferecer', 'pedir'], 'Vender a outros países é exportar.'),
    R('g81', SC, 1, 'Diz um produto que tens contigo e que veio de outro país.', 'Ex.: telemóvel, ténis, mochila, relógio (vê a etiqueta: “Made in…”)', 'Foi importado. Muitos vêm da Ásia.'),

    /* ---- Turismo ---- */
    E('g82', TU, 1, 'Ir à praia do Algarve nas férias é turismo…', ['balnear', 'religioso', 'de negócios'], 'Balnear quer dizer de praia.'),
    E('g83', TU, 1, 'Visitar o Mosteiro dos Jerónimos é turismo…', ['cultural', 'balnear', 'termal'], 'Os monumentos e os museus atraem turistas a Lisboa.'),
    G('g84', TU, 1, 'Em que mês há mais turistas?', TURISTAS, ['Agosto', 'Janeiro', 'Dezembro'], 'No verão há férias e bom tempo para a praia.'),
    G('g85', TU, 2, 'Porque é difícil ter emprego todo o ano nesta vila?', TURISTAS, ['No inverno há poucos turistas', 'No verão há poucos turistas', 'Há sempre turistas'], 'Muitos hotéis e cafés só têm trabalho no verão.'),
    E('g86', TU, 2, 'Um bairro tem cada vez mais casas para turistas. O que acontece aos moradores?', ['As rendas ficam mais caras', 'As casas ficam mais baratas', 'Não muda nada'], 'Em Alfama, muitos moradores tiveram de sair.'),
    V('g87', TU, 1, 'Um bom turista compra produtos da região e não deixa lixo.', true, 'É turismo sustentável: respeita o ambiente, a cultura e os moradores.'),
    X('g88', TU, 1, 'O turismo só tem impactes negativos.', 'só tem impactes negativos', 'tem impactes positivos e negativos', ['não tem impactes', 'só tem impactes positivos'], 'Cria emprego e recupera prédios. Mas traz ruído, lixo e casas mais caras.'),
    M('g89', TU, 1, 'mundo', ['FR'], 'Clica no país que recebe mais turistas.', 'É a França. A seguir vem a Espanha.'),
    R('g90', TU, 1, 'Um turista vem a Alcântara. O que lhe mostravas?', 'Ex.: LX Factory, Docas, Ponte 25 de Abril, Capela de Santo Amaro', 'Diz também como lá se chega de transportes públicos.'),

    /* ---- Transportes e telecomunicações ---- */
    E('g91', TR, 1, 'Que transporte é o mais rápido para ir a outro continente?', ['D', 'A', 'B', 'C'], 'É o avião. Mas é caro e polui muito.', 'transportes-abcd'),
    E('g92', TR, 1, 'Que transporte leva mais carga de uma só vez?', ['C', 'A', 'B', 'D'], 'O navio leva milhares de contentores. É lento, mas fica barato.', 'transportes-abcd'),
    E('g93', TR, 1, 'Que transporte entrega a mercadoria à porta da loja?', ['A', 'B', 'C', 'D'], 'O camião vai de porta a porta. É a grande vantagem do transporte rodoviário.', 'transportes-abcd'),
    E('g94', TR, 1, 'Que lugar tem mais ligações?', ['B', 'A', 'C', 'D', 'E'], 'B está ligado a quatro lugares: A, C, D e E. É o mais acessível.', 'rede-abcde'),
    E('g95', TR, 2, 'Queres ir de D para E. Por onde tens de passar?', ['B', 'A', 'C'], 'D e E só estão ligados a B.', 'rede-abcde'),
    G('g96', TR, 1, 'Tens pouco dinheiro. Que transporte escolhes?', VIAGEM, ['Autocarro', 'Comboio', 'Avião'], 'É o mais barato. O preço da viagem é a distância-custo.'),
    G('g97', TR, 2, 'Qual é a distância-tempo da viagem de comboio?', VIAGEM, ['3 horas', '30 €', '1 hora'], 'Distância-tempo é o tempo que se demora numa viagem.'),
    E('g98', TR, 1, 'Vais de autocarro e depois de metro. Que transporte usas?', ['Multimodal', 'Aéreo', 'Marítimo'], 'Multimodal quer dizer usar vários transportes na mesma viagem.'),
    V('g99', TR, 1, 'O metro e o comboio são transportes rodoviários.', false, 'Andam em carris: são transportes ferroviários.'),
    G('g100', TR, 1, 'Em que país há menos pessoas com internet?', NET, ['Níger', 'Portugal', 'Alemanha'], 'Só 13 em cada 100 pessoas usam a internet. O acesso é muito desigual no mundo.'),
    E('g101', TR, 1, 'Um desconhecido pede-te a palavra-passe. O que fazes?', ['Não dou e conto a um adulto', 'Dou, se for simpático', 'Dou só metade'], 'Pode ser uma burla. Nunca dês a palavra-passe nem a morada.'),
    X('g102', TR, 1, 'Andar de carro sozinho todos os dias é mobilidade sustentável.', 'de carro sozinho', 'a pé ou de autocarro', ['de avião', 'de mota'], 'Mobilidade sustentável é andar sem prejudicar o ambiente.'),
    M('g103', TR, 2, 'portugal', ['setubal'], 'Clica no distrito onde fica Sines, um porto de mercadorias muito grande.', 'Sines fica no litoral alentejano, no distrito de Setúbal.')
  ];

  var seq = function (a, b) { var r = []; for (var i = a; i <= b; i++) r.push('g' + (i < 10 ? '0' : '') + i); return r; };
  var OITAVO = ['8.º A', '8.º B'];
  var QUIZZES = [
    { id: 'z34', titulo: 'Recursos naturais e minas', descricao: 'Renovável ou não renovável, os 3 R, minas e pedreiras.', perguntas: seq(1, 15) },
    { id: 'z35', titulo: 'Agricultura', descricao: 'Intensiva ou extensiva, monocultura, rega e agricultura biológica.', perguntas: seq(26, 41) },
    { id: 'z36', titulo: 'Gado e floresta', descricao: 'Criação de animais, cortiça, papel e desflorestação.', perguntas: seq(42, 49) },
    { id: 'z37', titulo: 'Pesca', descricao: 'Tipos de pesca, sobrepesca, defeso e aquacultura.', perguntas: seq(50, 61).concat(['b67']) },
    { id: 'z38', titulo: 'Indústria', descricao: 'Da matéria-prima ao produto, onde pôr a fábrica e a poluição.', perguntas: seq(62, 73) },
    { id: 'z39', titulo: 'Comércio e turismo', descricao: 'Importar e exportar, tipos de turismo e o que muda nos bairros.', perguntas: seq(74, 90) },
    { id: 'z40', titulo: 'Transportes e telecomunicações', descricao: 'Que transporte escolher, ler uma rede e usar a internet em segurança.', perguntas: seq(91, 103) },
    { id: 'z41', titulo: 'Revisão: atividades económicas', descricao: 'Um pouco de tudo, para rever antes da avaliação.', perguntas: ['g02', 'g16', 'g19', 'g20', 'g27', 'g29', 'g44', 'g51', 'g53', 'g63', 'g66', 'g75', 'g77', 'g83', 'g92', 'g94'] },
    { id: 'z42', titulo: 'Verdade ou mentira? Atividades económicas', descricao: 'Verdadeiro ou falso e caça ao erro. Bom para abrir ou fechar a aula.', perguntas: ['g10', 'g12', 'g24', 'g36', 'g38', 'g47', 'g48', 'g58', 'g70', 'g71', 'g79', 'g80', 'g87', 'g88', 'g99', 'g102'], relampago: true },
    { id: 'z43', titulo: 'Mapa: quem produz o quê?', descricao: 'Clicar no mapa de Portugal e do mundo: laranjas, cobre, peixe, automóveis e turistas.', perguntas: ['g40', 'g41', 'g14', 'g60', 'g61', 'g72', 'g103', 'g15', 'g73', 'g89'] }
  ];

  window.CURRICULO.forEach(function (u) { if (u.id === 'eco' && u.conteudos.indexOf(PF) < 0) u.conteudos.splice(u.conteudos.indexOf(AG) + 1, 0, PF); });
  NOVAS.forEach(function (p) { p.base = true; window.BANCO.perguntas.push(p); });
  /* o quiz dos setores, que já existia, fica com mais perguntas */
  window.BANCO.quizzes.forEach(function (q) { if (q.id === 'z10') { q.titulo = 'Setores de atividade'; q.descricao = 'Primário, secundário ou terciário? População ativa e inativa.'; q.perguntas = q.perguntas.filter(function (x) { return x !== 'b67'; }).concat(seq(16, 25)); } });
  QUIZZES.forEach(function (q) { q.base = true; q.turmas = OITAVO.slice(); window.BANCO.quizzes.push(q); });
})();
