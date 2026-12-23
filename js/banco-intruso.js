/* =====================================================================
   QUAL É O INTRUSO? Quatro palavras: três têm algo em comum e uma não.
   ids: i001… e quizzes z44 a z51. Não mudar os que já existem.
   Em cada linha: [id, conteúdo, dificuldade, [intruso, três do grupo], explicação].
   A posição do intruso é trocada ao carregar.
   ===================================================================== */
(function () {
  var CP = 'Crescimento da população', EP = 'Estrutura etária e pirâmides', DP = 'Distribuição da população', MM = 'Mobilidade e migrações', DC = 'Diversidade cultural', RU = 'Espaço rural e espaço urbano', UA = 'Urbanização e áreas metropolitanas', MF = 'Morfologia e funções urbanas', PU = 'Problemas urbanos e qualidade de vida';
  var RN = 'Recursos naturais', SA = 'Setores de atividade', AG = 'Agricultura', PF = 'Pecuária e floresta', PE = 'Pesca', IN = 'Indústria', SC = 'Serviços e comércio', TU = 'Turismo', TR = 'Transportes e comunicações';
  var GT = 'A Geografia e o território', RS = 'Representação da superfície terrestre (mapas e escalas)', LO = 'Localização relativa e absoluta (coordenadas)', PA = 'Descrição da paisagem', CL = 'Clima: elementos e fatores', BI = 'Climas e formações vegetais', RE = 'Relevo', RI = 'Rios e bacias hidrográficas', LI = 'Litoral';
  var GRUPOS = [
    { id: 'z44', u: 'pop', ano: 8, t: 'População e migrações', l: [
      ['i001', CP, 1, ['Trânsito', 'Natalidade', 'Mortalidade', 'Crescimento natural'], 'As outras três servem para estudar o crescimento da população.'],
      ['i002', CP, 1, ['Guerra', 'Vacinas', 'Higiene', 'Boa alimentação'], 'As outras três fazem as pessoas viver mais tempo.'],
      ['i003', EP, 1, ['Turistas', 'Jovens', 'Adultos', 'Idosos'], 'Jovens, adultos e idosos são os três grupos de idades.'],
      ['i004', EP, 2, ['Base larga', 'Base estreita', 'Muitos idosos', 'Poucos nascimentos'], 'As outras três são de uma pirâmide envelhecida. A base larga é de uma pirâmide jovem.'],
      ['i005', CP, 2, ['Multa por ter filhos', 'Abonos', 'Creches gratuitas', 'Licença para os pais'], 'As outras três ajudam as famílias a ter mais filhos (política natalista).'],
      ['i006', MM, 1, ['Censo', 'Emigração', 'Imigração', 'Êxodo rural'], 'As outras três são migrações. O censo é a contagem da população.'],
      ['i007', MM, 2, ['Bom emprego', 'Guerra', 'Fome', 'Seca'], 'As outras três fazem as pessoas sair do seu país. O bom emprego atrai-as.'],
      ['i008', DC, 2, ['França', 'Angola', 'Cabo Verde', 'Moçambique'], 'As outras três são PALOP: países africanos de língua oficial portuguesa.'],
      ['i009', DC, 1, ['Racismo', 'Respeito', 'Convívio', 'Interculturalidade'], 'As outras três ajudam as culturas a viver bem em conjunto.'],
      ['i010', DC, 1, ['Autoestrada', 'Língua', 'Música', 'Religião'], 'As outras três fazem parte da cultura de um povo.'] ] },
    { id: 'z45', u: 'pop', ano: 8, t: 'Cidades e campo', l: [
      ['i011', RU, 1, ['Prédios altos', 'Campos de trigo', 'Aldeia', 'Rebanho'], 'As outras três veem-se no espaço rural.'],
      ['i012', RU, 1, ['Horta grande', 'Metro', 'Centro comercial', 'Avenida'], 'As outras três são próprias do espaço urbano.'],
      ['i013', DP, 2, ['Água', 'Gelo', 'Deserto', 'Montanhas muito altas'], 'As outras três afastam as pessoas. A água atrai-as.'],
      ['i014', DP, 2, ['Beja', 'Lisboa', 'Porto', 'Aveiro'], 'As outras três ficam no litoral. Beja fica no interior.'],
      ['i015', UA, 2, ['Coimbra', 'Amadora', 'Sintra', 'Almada'], 'As outras três fazem parte da Área Metropolitana de Lisboa.'],
      ['i016', MF, 1, ['Funcional', 'Irregular', 'Ortogonal', 'Radioconcêntrica'], 'As outras três dizem a forma das ruas. A planta funcional diz para que serve cada área.'],
      ['i017', MF, 1, ['Fábrica', 'Jardim', 'Campo de jogos', 'Parque infantil'], 'As outras três têm função de lazer. A fábrica tem função industrial.'],
      ['i018', MF, 2, ['Porto de Alcântara', 'Loja', 'Supermercado', 'Mercado'], 'As outras três têm função comercial. O porto tem função portuária.'],
      ['i019', PU, 1, ['Ciclovia', 'Trânsito', 'Lixo', 'Ruído'], 'As outras três são problemas urbanos. A ciclovia é uma solução.'],
      ['i020', PU, 1, ['Casas em ruínas', 'Ecopontos', 'Jardins', 'Transportes públicos'], 'As outras três melhoram a qualidade de vida.'] ] },
    { id: 'z46', u: 'eco', ano: 8, t: 'Recursos e setor primário', l: [
      ['i021', RN, 1, ['Petróleo', 'Sol', 'Vento', 'Água'], 'As outras três são recursos renováveis. O petróleo pode acabar.'],
      ['i022', RN, 1, ['Comprar mais', 'Reduzir', 'Reutilizar', 'Reciclar'], 'As outras três são os 3 R do consumo sustentável.'],
      ['i023', SA, 1, ['Professor', 'Pescador', 'Agricultor', 'Mineiro'], 'As outras três trabalham no setor primário. O professor trabalha no terciário.'],
      ['i024', AG, 1, ['Mina', 'Clima', 'Solo', 'Relevo'], 'As outras três são fatores naturais da agricultura.'],
      ['i025', AG, 2, ['Pousio', 'Muita rega', 'Muitos adubos', 'Estufa'], 'As outras três são da agricultura intensiva. No pousio, o solo descansa.'],
      ['i026', AG, 2, ['Bananas', 'Trigo', 'Azeite', 'Cortiça'], 'As outras três são produtos do Alentejo. As bananas são da Madeira.'],
      ['i027', PF, 1, ['Peixe', 'Leite', 'Lã', 'Ovos'], 'As outras três vêm da pecuária. O peixe vem da pesca.'],
      ['i028', PF, 1, ['Trigo', 'Cortiça', 'Madeira', 'Resina'], 'As outras três vêm da floresta. O trigo vem da agricultura.'],
      ['i029', PE, 2, ['Sobrepesca', 'Defeso', 'Quota de pesca', 'Aquacultura'], 'As outras três ajudam a proteger os peixes. A sobrepesca é o problema.'],
      ['i030', PE, 2, ['Évora', 'Peniche', 'Sesimbra', 'Matosinhos'], 'As outras três têm porto de pesca. Évora fica no interior.'] ] },
    { id: 'z47', u: 'eco', ano: 8, t: 'Indústria, comércio, turismo e transportes', l: [
      ['i031', IN, 1, ['Camisola', 'Algodão', 'Madeira', 'Ferro'], 'As outras três são matérias-primas. A camisola é um produto.'],
      ['i032', IN, 2, ['Solo fértil', 'Mão de obra', 'Energia', 'Transportes'], 'As outras três são razões para escolher o lugar de uma fábrica. O solo fértil interessa à agricultura.'],
      ['i033', IN, 2, ['Roupa', 'Aço', 'Cimento', 'Navios'], 'As outras três são da indústria pesada. A roupa é da indústria ligeira.'],
      ['i034', IN, 1, ['Emprego', 'Fumo', 'Lixo', 'Ruído'], 'As outras três são impactes negativos da indústria. O emprego é positivo.'],
      ['i035', SA, 1, ['Fábrica de sapatos', 'Hospital', 'Escola', 'Loja'], 'As outras três são do setor terciário. A fábrica é do secundário.'],
      ['i036', SC, 2, ['Comprar tudo novo', 'Comprar em segunda mão', 'Comprar produtos locais', 'Usar menos plástico'], 'As outras três são hábitos de consumo sustentável.'],
      ['i037', TU, 1, ['Ortogonal', 'Balnear', 'Cultural', 'Religioso'], 'As outras três são tipos de turismo. Ortogonal é um tipo de planta de cidade.'],
      ['i038', TU, 2, ['Casas mais caras', 'Mais emprego', 'Prédios recuperados', 'Mais clientes nas lojas'], 'As outras três são vantagens do turismo. As casas mais caras são um problema.'],
      ['i039', TR, 1, ['Navio', 'Carro', 'Camião', 'Autocarro'], 'As outras três andam na estrada. O navio anda no mar.'],
      ['i040', TR, 1, ['Comboio', 'Telemóvel', 'Rádio', 'Internet'], 'As outras três são telecomunicações. O comboio é um transporte.'] ] },
    { id: 'z48', u: 't7', ano: 7, t: 'Paisagem e mapas', l: [
      ['i041', PA, 1, ['Ponte', 'Rio', 'Montanha', 'Árvore'], 'As outras três são elementos naturais. A ponte foi feita pelas pessoas.'],
      ['i042', PA, 1, ['Mar', 'Casa', 'Estrada', 'Fábrica'], 'As outras três são elementos humanos. O mar é natural.'],
      ['i043', PA, 2, ['Construção de estradas', 'Vulcão', 'Vento', 'Sismo'], 'As outras três são causas naturais das mudanças na paisagem.'],
      ['i044', PA, 2, ['Natural', 'Rural', 'Urbana', 'Industrial'], 'As outras três são paisagens humanizadas.'],
      ['i045', GT, 2, ['Pintar', 'Observar', 'Localizar', 'Descrever'], 'As outras três são etapas do trabalho em Geografia.'],
      ['i046', RS, 1, ['Termómetro', 'Globo', 'Planisfério', 'Mapa'], 'As outras três representam a Terra. O termómetro mede a temperatura.'],
      ['i047', RS, 1, ['Moldura', 'Título', 'Legenda', 'Escala'], 'As outras três são elementos do mapa.'],
      ['i048', RS, 2, ['Escala', 'Físico', 'Político', 'Temático'], 'As outras três são tipos de mapa. A escala é um elemento do mapa.'] ] },
    { id: 'z49', u: 't7', ano: 7, t: 'Localização e Europa', l: [
      ['i049', LO, 1, ['Nordeste', 'Norte', 'Sul', 'Este'], 'As outras três são pontos cardeais. Nordeste é um ponto colateral.'],
      ['i050', LO, 2, ['Rio', 'Paralelo', 'Meridiano', 'Equador'], 'As outras três são linhas imaginárias do globo.'],
      ['i051', LO, 1, ['Atlântico', 'África', 'Ásia', 'Europa'], 'As outras três são continentes. O Atlântico é um oceano.'],
      ['i052', LO, 1, ['Mediterrâneo', 'Pacífico', 'Índico', 'Atlântico'], 'As outras três são oceanos. O Mediterrâneo é um mar.'],
      ['i053', LO, 2, ['Brasil', 'Espanha', 'França', 'Itália'], 'As outras três são países da Europa. O Brasil fica na América.'],
      ['i054', LO, 2, ['Egito', 'China', 'Índia', 'Japão'], 'As outras três ficam na Ásia. O Egito tem a maior parte em África.'],
      ['i055', GT, 2, ['Continente', 'Freguesia', 'Município', 'Distrito'], 'As outras três são divisões do território de Portugal.'],
      ['i056', GT, 2, ['Marrocos', 'Portugal', 'Alemanha', 'Espanha'], 'As outras três são da União Europeia. Marrocos fica em África.'] ] },
    { id: 'z50', u: 'm7', ano: 7, t: 'Clima e biomas', l: [
      ['i057', CL, 1, ['Relevo', 'Temperatura', 'Precipitação', 'Vento'], 'As outras três são elementos do clima. O relevo é a forma do terreno.'],
      ['i058', CL, 1, ['Régua', 'Termómetro', 'Pluviómetro', 'Anemómetro'], 'As outras três medem elementos do clima.'],
      ['i059', CL, 1, ['Vento', 'Chuva', 'Neve', 'Granizo'], 'As outras três são tipos de precipitação.'],
      ['i060', CL, 2, ['Zona cinzenta', 'Zona quente', 'Zona temperada', 'Zona fria'], 'As outras três são as zonas climáticas da Terra.'],
      ['i061', BI, 1, ['Tundra', 'Savana', 'Deserto quente', 'Floresta equatorial'], 'As outras três são biomas quentes. A tundra é de clima frio.'],
      ['i062', BI, 2, ['Sobreiro', 'Musgo', 'Pinheiro', 'Abeto'], 'As outras três encontram-se em biomas frios. O sobreiro é da floresta mediterrânica.'],
      ['i063', BI, 2, ['Camelo', 'Urso polar', 'Rena', 'Raposa do ártico'], 'As outras três vivem em regiões frias. O camelo vive no deserto.'],
      ['i064', BI, 1, ['Plantar árvores', 'Incêndio', 'Corte de árvores', 'Minas'], 'As outras três destroem as florestas.'] ] },
    { id: 'z51', u: 'm7', ano: 7, t: 'Relevo, rios e litoral', l: [
      ['i065', RE, 1, ['Rio', 'Montanha', 'Planície', 'Planalto'], 'As outras três são formas de relevo.'],
      ['i066', RE, 2, ['Amazonas', 'Himalaias', 'Andes', 'Alpes'], 'As outras três são cordilheiras. O Amazonas é um rio.'],
      ['i067', RE, 2, ['Legenda', 'Altitude', 'Declive', 'Curva de nível'], 'As outras três servem para estudar o relevo.'],
      ['i068', RI, 1, ['Duna', 'Nascente', 'Foz', 'Afluente'], 'As outras três são de um rio. A duna é do litoral.'],
      ['i069', RI, 2, ['Mondego', 'Tejo', 'Douro', 'Guadiana'], 'As outras três nascem em Espanha. O Mondego nasce em Portugal.'],
      ['i070', RI, 2, ['Inunda aldeias', 'Dá eletricidade', 'Guarda água', 'Evita cheias'], 'As outras três são vantagens das barragens.'],
      ['i071', LI, 1, ['Vale', 'Praia', 'Duna', 'Arriba'], 'As outras três são formas do litoral.'],
      ['i072', LI, 2, ['Pisar as dunas', 'Usar passadiços', 'Limpar a praia', 'Pôr sinais de perigo'], 'As outras três ajudam a proteger o litoral e as pessoas.'] ] }
  ];
  var n = 0;
  GRUPOS.forEach(function (g) {
    g.l.forEach(function (x, i) {
      var k = [2, 0, 3, 1, 3, 2, 0, 1][n++ % 8], o = x[3].slice(1); o.splice(k, 0, x[3][0]);
      window.BANCO.perguntas.push({ id: x[0], tipo: 'escolha', unidade: g.u, conteudo: x[1], dificuldade: x[2], enunciado: 'Intruso ' + (i + 1) + '. Qual é o que não pertence ao grupo? Porquê?', opcoes: o, correta: k, explicacao: x[4], base: true });
    });
    window.BANCO.quizzes.push({ id: g.id, titulo: 'Qual é o intruso? ' + g.t, descricao: 'Três têm algo em comum e um não. A equipa diz qual é e explica porquê.', perguntas: g.l.map(function (x) { return x[0]; }), turmas: g.ano === 7 ? ['7.º A', '7.º B'] : ['8.º A', '8.º B'], base: true });
  });
})();
