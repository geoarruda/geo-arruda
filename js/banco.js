/* =====================================================================
   BANCO DE PERGUNTAS DE DEMONSTRAÇÃO — Geografia (3.º ciclo)
   Estas perguntas vêm com o site. As que criares na Área do professor
   ficam guardadas à parte (e podes editar ou esconder estas).
   Dados marcados como "ilustrativos" são inventados para o exercício.
   ===================================================================== */
window.CURRICULO = [
  /* ---- 7.º ano ---- */
  { id: 't7', ano: 7, nome: 'A Terra: estudos e representações', conteudos: [
    'A Geografia e o território',
    'Representação da superfície terrestre (mapas e escalas)',
    'Localização relativa e absoluta (coordenadas)',
    'Descrição da paisagem'
  ]},
  { id: 'm7', ano: 7, nome: 'Meio natural', conteudos: [
    'Clima: elementos e fatores',
    'Climas e formações vegetais',
    'Relevo',
    'Rios e bacias hidrográficas',
    'Litoral'
  ]},
  /* ---- 8.º ano ---- */
  { id: 'pop', ano: 8, nome: 'População e povoamento', conteudos: [
    'Crescimento da população',
    'Estrutura etária e pirâmides',
    'Distribuição da população',
    'Mobilidade e migrações',
    'Diversidade cultural',
    'Espaço rural e espaço urbano',
    'Urbanização e áreas metropolitanas',
    'Morfologia e funções urbanas',
    'Problemas urbanos e qualidade de vida'
  ]},
  { id: 'eco', ano: 8, nome: 'Atividades económicas', conteudos: [
    'Recursos naturais',
    'Setores de atividade',
    'Agricultura',
    'Pesca',
    'Indústria',
    'Serviços e comércio',
    'Turismo',
    'Transportes e comunicações'
  ]},
  /* ---- 9.º ano ---- */
  { id: 'd9', ano: 9, nome: 'Contrastes de desenvolvimento', conteudos: [
    'Países desenvolvidos e em desenvolvimento',
    'Indicadores de desenvolvimento (IDH)',
    'Interdependência e cooperação'
  ]},
  { id: 'r9', ano: 9, nome: 'Riscos, ambiente e sociedade', conteudos: [
    'Riscos naturais',
    'Riscos mistos',
    'Proteção e controlo do ambiente',
    'Alterações climáticas'
  ]}
];

(function () {
  var C = function (lon, lat) { return window.geoProj(lon, lat); };
  var cidade = function (nome, lon, lat, tol, vista) { var p = C(lon, lat); var m = { modo: 'cidade', ponto: { x: p[0], y: p[1], nome: nome }, tol: tol || 25 }; if (vista) m.vista = vista; return m; };
  var ce = C(12, 50), EUROPA = { x: ce[0], y: ce[1], w: 300 };
  var pais = function (alvos, vista) { var m = { modo: 'pais', alvos: alvos }; if (vista) m.vista = vista; return m; };
  /* pergunta de mapa curta: cidade */
  var mc = function (id, d, nome, lon, lat, texto, expl, tol, vista) { return { id: id, tipo: 'mapa', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: d, enunciado: texto, mapa: cidade(nome, lon, lat, tol, vista), explicacao: expl }; };
  var mp = function (id, d, cont, alvos, texto, expl, vista) { return { id: id, tipo: 'mapa', unidade: 'pop', conteudo: cont, dificuldade: d, enunciado: texto, mapa: pais(alvos, vista), explicacao: expl }; };

  var P = [
  /* ---------- Crescimento da população ---------- */
  { id: 'b01', tipo: 'escolha', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 1,
    enunciado: 'O que mede a taxa de natalidade (TN)?',
    opcoes: ['O número de nados-vivos por cada mil habitantes, num ano', 'O número de óbitos por cada mil habitantes, num ano', 'O número médio de filhos por mulher', 'O número de pessoas que chegam a um país'], correta: 0,
    explicacao: 'A TN compara os nascimentos de um ano com a população total. Mede-se em permilagem (‰): nascimentos por cada 1000 habitantes.' },
  { id: 'b02', tipo: 'vf', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 1,
    enunciado: 'Se num ano nascem mais pessoas do que morrem, o crescimento natural é positivo.', resposta: true,
    explicacao: 'Crescimento natural = nascimentos − óbitos. Se nascem mais do que morrem, o resultado é positivo.' },
  { id: 'b03', tipo: 'escolha', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 2,
    enunciado: 'Num país, a TN é 8‰ e a TM é 11‰. Sem contar com as migrações, o que acontece à população?',
    opcoes: ['Diminui', 'Aumenta', 'Fica igual', 'Duplica'], correta: 0,
    explicacao: 'TN − TM = 8 − 11 = −3‰. Morrem mais pessoas do que nascem: o crescimento natural é negativo.' },
  { id: 'b04', tipo: 'escolha', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 2,
    enunciado: 'O saldo migratório é a diferença entre…',
    opcoes: ['imigrantes e emigrantes', 'nascimentos e óbitos', 'população urbana e população rural', 'homens e mulheres'], correta: 0,
    explicacao: 'Saldo migratório = imigrantes − emigrantes. É positivo quando entram mais pessoas do que saem.' },
  { id: 'b05', tipo: 'rapida', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 1,
    enunciado: 'Crescimento natural + saldo migratório = ?', respostaTexto: 'Crescimento efetivo',
    explicacao: 'O crescimento efetivo junta o que acontece com nascimentos e óbitos e com as entradas e saídas de pessoas.' },
  { id: 'b06', tipo: 'erro', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 1,
    enunciado: 'Encontra o erro e corrige-o.',
    erro: { frase: 'A taxa de natalidade é o número de óbitos por cada mil habitantes, num ano.', errado: 'óbitos', correcao: 'nados-vivos', alternativas: ['emigrantes', 'casamentos'] },
    explicacao: 'A natalidade conta os nascimentos (nados-vivos). Os óbitos entram na taxa de mortalidade.' },
  { id: 'b07', tipo: 'erro', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 2,
    enunciado: 'Encontra o erro e corrige-o.',
    erro: { frase: 'O crescimento efetivo é a soma do crescimento natural com a taxa de urbanização.', errado: 'a taxa de urbanização', correcao: 'o saldo migratório', alternativas: ['a densidade populacional', 'a esperança média de vida'] },
    explicacao: 'Crescimento efetivo = crescimento natural + saldo migratório.' },
  { id: 'b08', tipo: 'grafico', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 2,
    enunciado: 'Entre que censos a população de Portugal diminuiu mais recentemente?',
    grafico: { tipo: 'linha', titulo: 'População de Portugal nos Censos', unidade: 'milhões de habitantes', fonte: 'INE, Censos (valores arredondados)',
      cab: ['Censo', 'População'], linhas: [['1960', 8.9], ['1970', 8.7], ['1981', 9.8], ['1991', 9.9], ['2001', 10.4], ['2011', 10.6], ['2021', 10.3]] },
    opcoes: ['Entre 2011 e 2021', 'Entre 1981 e 1991', 'Entre 1991 e 2001', 'Entre 2001 e 2011'], correta: 0,
    explicacao: 'A população desceu de 10,6 para 10,3 milhões: morreram mais pessoas do que nasceram e muitos jovens emigraram. Nos anos 60 também desceu, por causa da emigração.' },
  { id: 'b09', tipo: 'grafico', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 2,
    enunciado: 'Qual dos países tem crescimento natural negativo?',
    grafico: { tipo: 'tabela', titulo: 'Taxas de natalidade e mortalidade', unidade: '‰', fonte: 'Dados ilustrativos',
      cab: ['País', 'TN (‰)', 'TM (‰)'], linhas: [['País A', 38, 8], ['País B', 9, 12], ['País C', 11, 9]] },
    opcoes: ['País B', 'País A', 'País C', 'Nenhum'], correta: 0,
    explicacao: 'No País B: 9 − 12 = −3‰. É o único onde morrem mais pessoas do que nascem.' },
  { id: 'b10', tipo: 'vf', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 2,
    enunciado: 'A população mundial ultrapassou os 8 mil milhões de habitantes em 2022.', resposta: true,
    explicacao: 'Segundo a ONU, o mundo chegou aos 8 mil milhões em novembro de 2022.' },
  { id: 'b11', tipo: 'grafico', unidade: 'pop', conteudo: 'Crescimento da população', dificuldade: 1,
    enunciado: 'Em que período a população mundial cresceu mais depressa?',
    grafico: { tipo: 'barras', titulo: 'População mundial', unidade: 'mil milhões', fonte: 'ONU (valores aproximados)',
      cab: ['Ano', 'População'], linhas: [['1800', 1], ['1900', 1.6], ['1950', 2.5], ['2000', 6.1], ['2022', 8]] },
    opcoes: ['Depois de 1950', 'Entre 1800 e 1900', 'Antes de 1800', 'A população nunca cresceu'], correta: 0,
    explicacao: 'Depois de 1950 a mortalidade desceu muito (vacinas, medicina, higiene) e a população mais do que triplicou.' },

  /* ---------- Estrutura etária ---------- */
  { id: 'b12', tipo: 'grafico', unidade: 'pop', conteudo: 'Estrutura etária e pirâmides', dificuldade: 2,
    enunciado: 'Esta pirâmide etária é de um país com uma população…',
    grafico: { tipo: 'piramide', titulo: 'Pirâmide etária do País A', unidade: '% da população', fonte: 'Dados ilustrativos',
      cab: ['Idade', 'Homens', 'Mulheres'], linhas: [['0-14', 21, 20], ['15-29', 14, 14], ['30-44', 8.5, 9], ['45-59', 4.5, 5], ['60-74', 1.6, 1.8], ['75+', 0.3, 0.3]] },
    opcoes: ['jovem, com muitos nascimentos', 'envelhecida, com poucos nascimentos', 'equilibrada entre jovens e idosos', 'quase só de adultos'], correta: 0,
    explicacao: 'Base larga = muitos jovens e muitos nascimentos. Topo estreito = poucos idosos.' },
  { id: 'b13', tipo: 'grafico', unidade: 'pop', conteudo: 'Estrutura etária e pirâmides', dificuldade: 3,
    enunciado: 'Em que grupo de idade se nota mais que há mais mulheres do que homens?',
    grafico: { tipo: 'piramide', titulo: 'Pirâmide de um país envelhecido', unidade: '% da população', fonte: 'Dados ilustrativos, semelhantes aos de Portugal',
      cab: ['Idade', 'Homens', 'Mulheres'], linhas: [['0-14', 6.5, 6.2], ['15-29', 7.9, 7.7], ['30-44', 9.6, 10], ['45-59', 10.6, 11.6], ['60-74', 8.2, 9.6], ['75+', 4.2, 6.5]] },
    opcoes: ['75 e mais anos', '0-14 anos', '15-29 anos', '30-44 anos'], correta: 0,
    explicacao: 'As mulheres vivem, em média, mais anos do que os homens. Por isso há mais mulheres nas idades mais avançadas.' },
  { id: 'b14', tipo: 'vf', unidade: 'pop', conteudo: 'Estrutura etária e pirâmides', dificuldade: 1,
    enunciado: 'Portugal tem uma população envelhecida.', resposta: true,
    explicacao: 'Nascem poucas crianças e as pessoas vivem cada vez mais. Há cada vez mais idosos e menos jovens.' },
  { id: 'b15', tipo: 'erro', unidade: 'pop', conteudo: 'Estrutura etária e pirâmides', dificuldade: 2,
    enunciado: 'Encontra o erro e corrige-o.',
    erro: { frase: 'Uma pirâmide etária de base larga e topo estreito representa uma população envelhecida.', errado: 'envelhecida', correcao: 'jovem', alternativas: ['urbana', 'em declínio'] },
    explicacao: 'Base larga = muitos jovens. Uma população envelhecida tem base estreita e topo largo.' },
  { id: 'b16', tipo: 'escolha', unidade: 'pop', conteudo: 'Estrutura etária e pirâmides', dificuldade: 2,
    enunciado: 'Em Portugal, cada mulher tem, em média, cerca de…',
    opcoes: ['1,4 filhos', '3 filhos', '5 filhos', '0,5 filhos'], correta: 0,
    explicacao: 'Para a população se renovar seriam precisos cerca de 2,1 filhos por mulher. Portugal está muito abaixo.' },

  /* ---------- Distribuição da população ---------- */
  { id: 'b17', tipo: 'mapa', unidade: 'pop', conteudo: 'Distribuição da população', dificuldade: 1,
    enunciado: 'Clica no país mais populoso do mundo.', mapa: { modo: 'pais', alvos: ['IN'] },
    explicacao: 'Em 2023 a Índia ultrapassou a China e passou a ser o país com mais habitantes.' },
  { id: 'b18', tipo: 'mapa', unidade: 'pop', conteudo: 'Distribuição da população', dificuldade: 2,
    enunciado: 'Clica no Bangladesh, um dos países com maior densidade populacional do mundo.', mapa: { modo: 'pais', alvos: ['BD'] },
    explicacao: 'O Bangladesh fica na Ásia do Sul, junto à Índia. Tem muita população num território pequeno.' },
  { id: 'b19', tipo: 'mapa', unidade: 'pop', conteudo: 'Distribuição da população', dificuldade: 2,
    enunciado: 'Clica num país onde o frio extremo cria grandes vazios humanos.', mapa: { modo: 'pais', alvos: ['CA', 'RU', 'GL'] },
    explicacao: 'No norte do Canadá, da Rússia e na Gronelândia o frio é tão forte que quase ninguém lá vive.' },
  { id: 'b20', tipo: 'escolha', unidade: 'pop', conteudo: 'Distribuição da população', dificuldade: 1,
    enunciado: 'Como se calcula a densidade populacional?',
    opcoes: ['População ÷ área', 'Área ÷ população', 'Nascimentos ÷ óbitos', 'População × área'], correta: 0,
    explicacao: 'Densidade = número de habitantes ÷ área (km²). O resultado é em habitantes por km² (hab/km²).' },
  { id: 'b21', tipo: 'vf', unidade: 'pop', conteudo: 'Distribuição da população', dificuldade: 1,
    enunciado: 'Em Portugal, a população concentra-se sobretudo no interior.', resposta: false,
    explicacao: 'Concentra-se sobretudo no litoral, entre Setúbal e Viana do Castelo: é a litoralização.' },
  { id: 'b22', tipo: 'rapida', unidade: 'pop', conteudo: 'Distribuição da população', dificuldade: 2,
    enunciado: 'Como se chama a concentração da população junto ao mar?', respostaTexto: 'Litoralização',
    explicacao: 'No litoral há mais emprego, serviços e transportes. Por isso atrai mais pessoas.' },
  { id: 'b23', tipo: 'escolha', unidade: 'pop', conteudo: 'Distribuição da população', dificuldade: 2,
    enunciado: 'Qual destas áreas é um vazio humano?',
    opcoes: ['O deserto do Sara', 'A Área Metropolitana de Lisboa', 'A planície do Ganges, na Índia', 'O nordeste dos Estados Unidos'], correta: 0,
    explicacao: 'Calor extremo e falta de água tornam o Sara uma área repulsiva, com muito pouca gente.' },

  /* ---------- Migrações ---------- */
  { id: 'b24', tipo: 'mapa', unidade: 'pop', conteudo: 'Mobilidade e migrações', dificuldade: 1,
    enunciado: 'Clica no país para onde emigraram mais portugueses nos anos 60.', mapa: { modo: 'pais', alvos: ['FR'] },
    explicacao: 'Nos anos 60 muitos portugueses foram para França (e também para a Alemanha), à procura de trabalho e de melhores salários.' },
  { id: 'b25', tipo: 'mapa', unidade: 'pop', conteudo: 'Mobilidade e migrações', dificuldade: 2,
    enunciado: 'Clica no país de onde vem a maior comunidade de imigrantes em Portugal.', mapa: { modo: 'pais', alvos: ['BR'] },
    explicacao: 'A comunidade brasileira é a maior comunidade estrangeira em Portugal. A língua comum ajuda.' },
  { id: 'b26', tipo: 'escolha', unidade: 'pop', conteudo: 'Mobilidade e migrações', dificuldade: 1,
    enunciado: 'Uma pessoa sai de Portugal para ir viver para a Suíça. Para Portugal, essa pessoa é…',
    opcoes: ['um emigrante', 'um imigrante', 'um turista', 'um refugiado'], correta: 0,
    explicacao: 'Emigrante = quem SAI do país. Imigrante = quem ENTRA. Para a Suíça, essa pessoa é imigrante.' },
  { id: 'b27', tipo: 'rapida', unidade: 'pop', conteudo: 'Mobilidade e migrações', dificuldade: 1,
    enunciado: 'Como se chama a saída de pessoas do campo para as cidades?', respostaTexto: 'Êxodo rural',
    explicacao: 'As pessoas procuram emprego, escolas e serviços que no campo são mais difíceis de encontrar.' },
  { id: 'b28', tipo: 'erro', unidade: 'pop', conteudo: 'Mobilidade e migrações', dificuldade: 1,
    enunciado: 'Encontra o erro e corrige-o.',
    erro: { frase: 'Nos anos 60, muitos portugueses emigraram sobretudo para a Austrália.', errado: 'a Austrália', correcao: 'França', alternativas: ['o Japão', 'a China'] },
    explicacao: 'O grande destino da emigração portuguesa nos anos 60 foi a França.' },
  { id: 'b29', tipo: 'vf', unidade: 'pop', conteudo: 'Mobilidade e migrações', dificuldade: 2,
    enunciado: 'As migrações forçadas acontecem, por exemplo, por causa de guerras ou catástrofes naturais.', resposta: true,
    explicacao: 'Nas migrações forçadas as pessoas não escolhem sair: fogem para salvar a vida.' },

  /* ---------- Diversidade cultural ---------- */
  { id: 'b30', tipo: 'escolha', unidade: 'pop', conteudo: 'Diversidade cultural', dificuldade: 1,
    enunciado: 'Qual destes é um exemplo de diversidade cultural num bairro de Lisboa?',
    opcoes: ['Restaurantes e lojas de pessoas de vários países', 'Todas as casas terem a mesma cor', 'Haver muito trânsito', 'Haver uma estação de comboios'], correta: 0,
    explicacao: 'Diversidade cultural = convivem pessoas com línguas, religiões, comidas e tradições diferentes.' },

  /* ---------- Espaço rural e urbano ---------- */
  { id: 'b31', tipo: 'escolha', unidade: 'pop', conteudo: 'Espaço rural e espaço urbano', dificuldade: 1,
    enunciado: 'Qual destas características é típica de um espaço urbano?',
    opcoes: ['Muitos prédios e serviços, e muita gente por km²', 'Campos agrícolas e poucas casas', 'A maioria das pessoas trabalha na agricultura', 'Baixa densidade populacional'], correta: 0,
    explicacao: 'No espaço urbano há muitos edifícios, serviços, transportes e uma densidade populacional elevada.' },
  { id: 'b32', tipo: 'vf', unidade: 'pop', conteudo: 'Espaço rural e espaço urbano', dificuldade: 1,
    enunciado: 'No espaço rural, a densidade populacional é geralmente baixa.', resposta: true,
    explicacao: 'No campo há poucas pessoas para muito território. As casas estão mais espalhadas.' },
  { id: 'b33', tipo: 'vf', unidade: 'pop', conteudo: 'Espaço rural e espaço urbano', dificuldade: 1,
    enunciado: 'Alcântara é um espaço rural.', resposta: false,
    explicacao: 'Alcântara é um bairro de Lisboa: tem prédios, lojas, escolas, comboio, porto e muita gente. É espaço urbano.' },
  { id: 'b34', tipo: 'rapida', unidade: 'eco', conteudo: 'Setores de atividade', dificuldade: 1,
    enunciado: 'Na cidade, em que setor de atividade trabalha a maioria das pessoas?', respostaTexto: 'No setor terciário (serviços e comércio)',
    explicacao: 'Lojas, escolas, hospitais, bancos, transportes… são serviços: setor terciário.' },

  /* ---------- Urbanização e AML ---------- */
  { id: 'b35', tipo: 'escolha', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 1,
    enunciado: 'Numa região com 1000 habitantes, 750 vivem em cidades. Qual é a taxa de urbanização?',
    opcoes: ['75%', '25%', '7,5%', '750%'], correta: 0,
    explicacao: 'Taxa de urbanização = população urbana ÷ população total × 100 = 750 ÷ 1000 × 100 = 75%.' },
  { id: 'b36', tipo: 'grafico', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 2,
    enunciado: 'Qual é o continente menos urbanizado?',
    grafico: { tipo: 'barras', titulo: 'Taxa de urbanização por continente', unidade: '%', fonte: 'ONU (valores aproximados, c. 2020)',
      cab: ['Continente', 'Taxa de urbanização'], linhas: [['África', 44], ['Ásia', 51], ['Oceânia', 68], ['Europa', 75], ['América', 81]] },
    opcoes: ['África', 'Europa', 'América', 'Oceânia'], correta: 0,
    explicacao: 'Em África ainda há muita gente a viver no campo e a trabalhar na agricultura. Mas as cidades africanas crescem muito depressa.' },
  { id: 'b37', tipo: 'vf', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 1,
    enunciado: 'Hoje, mais de metade da população mundial vive em áreas urbanas.', resposta: true,
    explicacao: 'Desde o início do século XXI há mais gente a viver em cidades do que no campo.' },
  { id: 'b38', tipo: 'escolha', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 2,
    enunciado: 'Quantos municípios tem a Área Metropolitana de Lisboa (AML)?',
    opcoes: ['18', '9', '5', '30'], correta: 0,
    explicacao: 'São 18 municípios: 9 a norte do Tejo (como Lisboa, Oeiras, Sintra) e 9 a sul (como Almada, Seixal, Setúbal).' },
  { id: 'b39', tipo: 'rapida', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 1,
    enunciado: 'Como se chama a viagem diária de casa para o trabalho ou escola, e o regresso?', respostaTexto: 'Movimento pendular',
    explicacao: 'Todos os dias milhares de pessoas entram em Lisboa de manhã e saem ao fim da tarde, como um pêndulo.' },
  { id: 'b40', tipo: 'escolha', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 2,
    enunciado: 'O que é a suburbanização?',
    opcoes: ['O crescimento das áreas à volta da cidade, para onde vai morar a população', 'A saída de pessoas das cidades para o estrangeiro', 'A construção de prédios muito altos no centro', 'O abandono da agricultura'], correta: 0,
    explicacao: 'As casas no centro são caras. Muitas famílias vão morar para os subúrbios (Amadora, Odivelas, Almada…) e vão trabalhar a Lisboa.' },
  { id: 'b41', tipo: 'erro', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 2,
    enunciado: 'Encontra o erro e corrige-o.',
    erro: { frase: 'Na suburbanização, a população sai dos subúrbios para morar no centro da cidade.', errado: 'sai dos subúrbios para morar no centro da cidade', correcao: 'sai do centro da cidade para morar nos subúrbios', alternativas: ['sai da cidade para morar no campo', 'sai do país para morar no estrangeiro'] },
    explicacao: 'Na suburbanização o movimento é do centro para a periferia (subúrbios).' },
  { id: 'b42', tipo: 'erro', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 1,
    enunciado: 'Encontra o erro e corrige-o.',
    erro: { frase: 'A Área Metropolitana de Lisboa é formada por 9 municípios.', errado: '9', correcao: '18', alternativas: ['5', '30'] },
    explicacao: 'A AML tem 18 municípios, dos dois lados do Tejo.' },
  { id: 'b43', tipo: 'mapa', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 2,
    enunciado: 'Onde fica Tóquio, uma das maiores aglomerações urbanas do mundo?', mapa: cidade('Tóquio', 139.69, 35.68),
    explicacao: 'Tóquio é a capital do Japão, na Ásia. A sua área metropolitana tem mais de 35 milhões de habitantes.' },
  { id: 'b44', tipo: 'mapa', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 2,
    enunciado: 'Onde fica Lagos, uma das maiores cidades de África?', mapa: cidade('Lagos', 3.38, 6.52),
    explicacao: 'Lagos fica na Nigéria, junto ao golfo da Guiné. É uma das cidades que mais cresce no mundo.' },
  { id: 'b45', tipo: 'mapa', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 2,
    enunciado: 'Onde fica São Paulo, uma das maiores cidades da América do Sul?', mapa: cidade('São Paulo', -46.63, -23.55),
    explicacao: 'São Paulo fica no sudeste do Brasil. É o maior centro económico do país.' },
  { id: 'b46', tipo: 'mapa', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 3,
    enunciado: 'Onde fica Bombaim (Mumbai)?', mapa: cidade('Bombaim (Mumbai)', 72.88, 19.08),
    explicacao: 'Bombaim fica na costa oeste da Índia. É uma megacidade com enormes contrastes entre ricos e pobres.' },
  { id: 'b47', tipo: 'mapa', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 3,
    enunciado: 'Onde fica a Cidade do México?', mapa: cidade('Cidade do México', -99.13, 19.43),
    explicacao: 'É a capital do México, na América do Norte, e uma das maiores aglomerações urbanas do mundo.' },
  { id: 'b48', tipo: 'mapa', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 1,
    enunciado: 'Onde fica Lisboa?', mapa: cidade('Lisboa', -9.14, 38.72, 12, EUROPA),
    explicacao: 'Lisboa fica na costa oeste de Portugal, junto ao estuário do Tejo. É a capital e o centro da AML.' },
  { id: 'b49', tipo: 'vf', unidade: 'pop', conteudo: 'Urbanização e áreas metropolitanas', dificuldade: 2,
    enunciado: 'Há conurbação quando duas ou mais cidades crescem tanto que se juntam.', resposta: true,
    explicacao: 'Na conurbação as cidades "colam-se" umas às outras. Por exemplo, Lisboa, Amadora e Odivelas quase não têm separação.' },

  /* ---------- Morfologia e funções ---------- */
  { id: 'b50', tipo: 'escolha', unidade: 'pop', conteudo: 'Morfologia e funções urbanas', dificuldade: 1,
    enunciado: 'A Baixa Pombalina tem ruas direitas que se cruzam em ângulo reto. Que planta é esta?',
    opcoes: ['Ortogonal', 'Irregular', 'Radioconcêntrica', 'Linear'], correta: 0,
    explicacao: 'Depois do terramoto de 1755, a Baixa foi reconstruída com um plano: ruas retas, como um tabuleiro de xadrez.' },
  { id: 'b51', tipo: 'escolha', unidade: 'pop', conteudo: 'Morfologia e funções urbanas', dificuldade: 2,
    enunciado: 'Alfama tem ruas estreitas, tortas e becos. Que planta tem?',
    opcoes: ['Irregular', 'Ortogonal', 'Radioconcêntrica', 'Planeada'], correta: 0,
    explicacao: 'Alfama é muito antiga e cresceu sem plano: por isso a planta é irregular.' },
  { id: 'b52', tipo: 'erro', unidade: 'pop', conteudo: 'Morfologia e funções urbanas', dificuldade: 1,
    enunciado: 'Encontra o erro e corrige-o.',
    erro: { frase: 'A Baixa Pombalina, reconstruída depois do terramoto de 1755, tem uma planta irregular.', errado: 'irregular', correcao: 'ortogonal', alternativas: ['radioconcêntrica', 'linear'] },
    explicacao: 'A Baixa foi planeada: ruas retas e perpendiculares. É uma planta ortogonal.' },
  { id: 'b53', tipo: 'escolha', unidade: 'pop', conteudo: 'Morfologia e funções urbanas', dificuldade: 2,
    enunciado: 'A LX Factory, em Alcântara, funciona numa antiga fábrica de tecidos. Hoje tem lojas, restaurantes e escritórios. Isto é um exemplo de…',
    opcoes: ['reabilitação de um antigo espaço industrial', 'construção de um bairro novo', 'um espaço rural', 'uma área agrícola'], correta: 0,
    explicacao: 'Alcântara teve muitas fábricas. Quando fecharam, alguns edifícios ganharam novas funções: comércio, lazer e serviços.' },
  { id: 'b54', tipo: 'vf', unidade: 'pop', conteudo: 'Morfologia e funções urbanas', dificuldade: 2,
    enunciado: 'Na área central da cidade (CBD), o preço do solo é muito elevado.', resposta: true,
    explicacao: 'No centro todos querem estar: lojas, bancos, escritórios. Por isso o solo é muito caro e há poucos moradores.' },
  { id: 'b55', tipo: 'erro', unidade: 'pop', conteudo: 'Morfologia e funções urbanas', dificuldade: 2,
    enunciado: 'Encontra o erro e corrige-o.',
    erro: { frase: 'Na área central de negócios, o preço do solo é muito baixo e vivem lá muitas famílias.', errado: 'muito baixo', correcao: 'muito elevado', alternativas: ['igual ao do campo', 'gratuito'] },
    explicacao: 'O solo do centro é o mais caro da cidade. Por isso há mais escritórios e lojas do que casas.' },
  { id: 'b56', tipo: 'escolha', unidade: 'pop', conteudo: 'Morfologia e funções urbanas', dificuldade: 1,
    enunciado: 'Uma zona com muitos prédios de habitação, onde as pessoas moram, tem uma função…',
    opcoes: ['residencial', 'industrial', 'portuária', 'agrícola'], correta: 0,
    explicacao: 'Função residencial = habitação. O Casalinho da Ajuda, por exemplo, é sobretudo residencial.' },
  { id: 'b57', tipo: 'escolha', unidade: 'pop', conteudo: 'Morfologia e funções urbanas', dificuldade: 2,
    enunciado: 'Em Alcântara existe um grande terminal de contentores, junto ao Tejo. Que função é esta?',
    opcoes: ['Portuária (transportes e comércio)', 'Residencial', 'Agrícola', 'Religiosa'], correta: 0,
    explicacao: 'No porto chegam e partem navios com mercadorias. É uma função ligada aos transportes e ao comércio.' },
  { id: 'b58', tipo: 'rapida', unidade: 'pop', conteudo: 'Morfologia e funções urbanas', dificuldade: 2,
    enunciado: 'Que planta tem ruas em círculos à volta de um centro, com outras ruas a sair dele como raios?', respostaTexto: 'Planta radioconcêntrica',
    explicacao: 'É como uma teia de aranha. Moscovo é um exemplo clássico.' },

  /* ---------- Problemas urbanos ---------- */
  { id: 'b59', tipo: 'escolha', unidade: 'pop', conteudo: 'Problemas urbanos e qualidade de vida', dificuldade: 1,
    enunciado: 'Qual destes é um problema urbano?',
    opcoes: ['Trânsito intenso nas horas de ponta', 'Falta de cidades', 'Excesso de campos agrícolas', 'Pouca população'], correta: 0,
    explicacao: 'Na cidade há muitos carros ao mesmo tempo, sobretudo de manhã e ao fim da tarde (movimentos pendulares).' },
  { id: 'b60', tipo: 'grafico', unidade: 'pop', conteudo: 'Problemas urbanos e qualidade de vida', dificuldade: 1,
    enunciado: 'Qual foi o problema do bairro mais escolhido pela turma?',
    grafico: { tipo: 'barras', titulo: 'Maior problema do bairro (votos da turma)', unidade: 'n.º de alunos', fonte: 'Questionário de exemplo (dados ilustrativos)',
      cab: ['Problema', 'Votos'], linhas: [['Trânsito', 12], ['Lixo nas ruas', 8], ['Ruído', 5], ['Poucos espaços verdes', 4]] },
    opcoes: ['Trânsito', 'Lixo nas ruas', 'Ruído', 'Poucos espaços verdes'], correta: 0,
    explicacao: 'A barra mais alta é a do trânsito, com 12 votos.' },
  { id: 'b61', tipo: 'vf', unidade: 'pop', conteudo: 'Problemas urbanos e qualidade de vida', dificuldade: 1,
    enunciado: 'O ruído dos aviões, dos carros e dos comboios é um problema urbano.', resposta: true,
    explicacao: 'A poluição sonora prejudica o sono, a concentração e a saúde.' },
  { id: 'b62', tipo: 'escolha', unidade: 'pop', conteudo: 'Problemas urbanos e qualidade de vida', dificuldade: 2,
    enunciado: 'Qual destas medidas ajuda a reduzir o trânsito na cidade?',
    opcoes: ['Melhorar os transportes públicos', 'Construir mais parques de estacionamento no centro', 'Acabar com as ciclovias', 'Fechar estações de metro'], correta: 0,
    explicacao: 'Com bons autocarros, comboios e metro, mais pessoas deixam o carro em casa.' },
  { id: 'b63', tipo: 'rapida', unidade: 'pop', conteudo: 'Problemas urbanos e qualidade de vida', dificuldade: 1,
    enunciado: 'Diz dois problemas urbanos.', respostaTexto: 'Por exemplo: trânsito, poluição, ruído, lixo, casas caras, falta de espaços verdes',
    explicacao: 'Qualquer dois destes servem. Melhor ainda se derem um exemplo do bairro.' },

  /* ---------- Atividades económicas ---------- */
  { id: 'b64', tipo: 'escolha', unidade: 'eco', conteudo: 'Setores de atividade', dificuldade: 1,
    enunciado: 'A pesca pertence a que setor de atividade?',
    opcoes: ['Primário', 'Secundário', 'Terciário'], correta: 0,
    explicacao: 'O setor primário retira recursos da natureza: agricultura, pesca, pecuária, silvicultura.' },
  { id: 'b65', tipo: 'vf', unidade: 'eco', conteudo: 'Setores de atividade', dificuldade: 1,
    enunciado: 'Em Portugal, a maior parte da população ativa trabalha no setor terciário.', resposta: true,
    explicacao: 'Mais de dois terços dos trabalhadores estão nos serviços: comércio, saúde, educação, turismo…' },
  { id: 'b66', tipo: 'escolha', unidade: 'eco', conteudo: 'Indústria', dificuldade: 1,
    enunciado: 'Uma fábrica de automóveis pertence a que setor de atividade?',
    opcoes: ['Secundário', 'Primário', 'Terciário'], correta: 0,
    explicacao: 'O setor secundário transforma matérias-primas em produtos: é a indústria.' },
  { id: 'b67', tipo: 'erro', unidade: 'eco', conteudo: 'Pesca', dificuldade: 2,
    enunciado: 'Encontra o erro e corrige-o.',
    erro: { frase: 'A Zona Económica Exclusiva de Portugal é muito pequena, uma das menores da União Europeia.', errado: 'muito pequena, uma das menores', correcao: 'muito grande, uma das maiores', alternativas: ['igual à de Espanha', 'inexistente'] },
    explicacao: 'Graças aos Açores e à Madeira, Portugal tem uma das maiores ZEE da União Europeia.' }
  ];

  /* ---------- Mais jogos de mapa (cidades) ---------- */
  P.push(
    mc('b70', 1, 'Madrid', -3.70, 40.42, 'Onde fica Madrid?', 'Madrid é a capital de Espanha, o nosso país vizinho. Fica no centro da Península Ibérica.', 14, EUROPA),
    mc('b71', 1, 'Paris', 2.35, 48.86, 'Onde fica Paris?', 'Paris é a capital de França. Foi o grande destino dos emigrantes portugueses nos anos 60.', 14, EUROPA),
    mc('b72', 1, 'Londres', -0.13, 51.51, 'Onde fica Londres?', 'Londres é a capital do Reino Unido, na ilha da Grã-Bretanha.', 14, EUROPA),
    mc('b73', 1, 'Roma', 12.50, 41.90, 'Onde fica Roma?', 'Roma é a capital de Itália, o país em forma de bota.', 14, EUROPA),
    mc('b74', 2, 'Berlim', 13.40, 52.52, 'Onde fica Berlim?', 'Berlim é a capital da Alemanha, no centro da Europa.', 14, EUROPA),
    mc('b75', 2, 'Moscovo', 37.62, 55.75, 'Onde fica Moscovo?', 'Moscovo é a capital da Rússia, o maior país do mundo.', 18, EUROPA),
    mc('b76', 2, 'Istambul', 28.98, 41.01, 'Onde fica Istambul?', 'Istambul é a maior cidade da Turquia. Fica entre a Europa e a Ásia.', 16, EUROPA),
    mc('b77', 1, 'Cairo', 31.24, 30.04, 'Onde fica o Cairo?', 'O Cairo é a capital do Egito, em África, junto ao rio Nilo.'),
    mc('b78', 2, 'Luanda', 13.23, -8.84, 'Onde fica Luanda?', 'Luanda é a capital de Angola, em África. Em Angola fala-se português.'),
    mc('b79', 2, 'Maputo', 32.57, -25.97, 'Onde fica Maputo?', 'Maputo é a capital de Moçambique, no sudeste de África. Em Moçambique fala-se português.'),
    mc('b80', 3, 'Kinshasa', 15.27, -4.32, 'Onde fica Kinshasa?', 'Kinshasa é a capital da República Democrática do Congo, no centro de África. É uma das maiores cidades africanas.'),
    mc('b81', 3, 'Joanesburgo', 28.05, -26.20, 'Onde fica Joanesburgo?', 'Joanesburgo é a maior cidade da África do Sul. Vivem lá muitos portugueses e descendentes.'),
    mc('b82', 3, 'Nairobi', 36.82, -1.29, 'Onde fica Nairobi?', 'Nairobi é a capital do Quénia, no leste de África, muito perto do equador.'),
    mc('b83', 1, 'Rio de Janeiro', -43.17, -22.91, 'Onde fica o Rio de Janeiro?', 'O Rio de Janeiro fica no Brasil, junto ao oceano Atlântico. É famoso pelo Carnaval e pelo Cristo Redentor.'),
    mc('b84', 2, 'Buenos Aires', -58.38, -34.60, 'Onde fica Buenos Aires?', 'Buenos Aires é a capital da Argentina, na América do Sul.'),
    mc('b85', 3, 'Lima', -77.04, -12.05, 'Onde fica Lima?', 'Lima é a capital do Peru, na costa do oceano Pacífico.'),
    mc('b86', 3, 'Bogotá', -74.07, 4.71, 'Onde fica Bogotá?', 'Bogotá é a capital da Colômbia, no norte da América do Sul, nas montanhas dos Andes.'),
    mc('b87', 1, 'Nova Iorque', -74.01, 40.71, 'Onde fica Nova Iorque?', 'Nova Iorque é a maior cidade dos Estados Unidos, na costa do oceano Atlântico.'),
    mc('b88', 2, 'Los Angeles', -118.24, 34.05, 'Onde fica Los Angeles?', 'Los Angeles fica na costa oeste dos Estados Unidos, junto ao oceano Pacífico. É a cidade de Hollywood.'),
    mc('b89', 3, 'Toronto', -79.38, 43.65, 'Onde fica Toronto?', 'Toronto é a maior cidade do Canadá. Tem uma grande comunidade portuguesa.'),
    mc('b90', 2, 'Xangai', 121.47, 31.23, 'Onde fica Xangai?', 'Xangai é uma das maiores cidades da China, junto ao mar. Tem um dos portos mais movimentados do mundo.'),
    mc('b91', 2, 'Pequim', 116.41, 39.90, 'Onde fica Pequim?', 'Pequim é a capital da China.'),
    mc('b92', 3, 'Seul', 126.98, 37.57, 'Onde fica Seul?', 'Seul é a capital da Coreia do Sul, na Ásia oriental.'),
    mc('b93', 3, 'Daca', 90.41, 23.81, 'Onde fica Daca?', 'Daca é a capital do Bangladesh, um dos países com mais gente por km².'),
    mc('b94', 2, 'Deli', 77.21, 28.61, 'Onde fica Deli?', 'Em Deli fica Nova Deli, a capital da Índia. É uma das maiores aglomerações urbanas do mundo.'),
    mc('b95', 3, 'Carachi', 67.01, 24.86, 'Onde fica Carachi?', 'Carachi é a maior cidade do Paquistão, junto ao mar Arábico.'),
    mc('b96', 3, 'Jacarta', 106.85, -6.21, 'Onde fica Jacarta?', 'Jacarta é a maior cidade da Indonésia, um país feito de milhares de ilhas.'),
    mc('b97', 3, 'Manila', 120.98, 14.60, 'Onde fica Manila?', 'Manila é a capital das Filipinas, um país de ilhas no sudeste da Ásia.'),
    mc('b98', 2, 'Sydney', 151.21, -33.87, 'Onde fica Sydney?', 'Sydney é a maior cidade da Austrália. Quase toda a população australiana vive perto do mar.')
  );
  /* ---------- Mais jogos de mapa (países) ---------- */
  P.push(
    mp('b100', 1, 'Distribuição da população', ['CN'], 'Clica na China, o segundo país mais populoso do mundo.', 'A China fica na Ásia oriental. Tem mais de 1400 milhões de habitantes.'),
    mp('b101', 2, 'Distribuição da população', ['US'], 'Clica no terceiro país mais populoso do mundo, depois da Índia e da China.', 'São os Estados Unidos da América, na América do Norte.'),
    mp('b102', 2, 'Distribuição da população', ['NG'], 'Clica no país mais populoso de África.', 'É a Nigéria, no oeste de África, junto ao golfo da Guiné.'),
    mp('b103', 1, 'Distribuição da população', ['RU'], 'Clica no maior país do mundo (em área).', 'É a Rússia. É enorme, mas grande parte do território é muito fria e tem pouca gente.'),
    mp('b104', 2, 'Distribuição da população', ['AU'], 'Clica num país onde quase toda a gente vive junto ao mar, porque o interior é um deserto.', 'É a Austrália. O interior é muito seco e as cidades estão no litoral.'),
    mp('b105', 2, 'Distribuição da população', ['EG'], 'Clica no país onde quase toda a população vive junto ao rio Nilo.', 'É o Egito. À volta do Nilo há água e terras férteis; o resto é deserto.'),
    mp('b106', 1, 'Distribuição da população', ['JP'], 'Clica no Japão.', 'O Japão é um país de ilhas na Ásia oriental. Tóquio é a capital.'),
    mp('b107', 1, 'Mobilidade e migrações', ['AO'], 'Clica em Angola, um país onde se fala português.', 'Angola fica no sudoeste de África. Há muitos angolanos em Portugal e muitos portugueses em Angola.'),
    mp('b108', 1, 'Mobilidade e migrações', ['MZ'], 'Clica em Moçambique, um país onde se fala português.', 'Moçambique fica no sudeste de África, junto ao oceano Índico.'),
    mp('b109', 2, 'Mobilidade e migrações', ['CV'], 'Clica em Cabo Verde (é um ponto pequenino no Atlântico).', 'Cabo Verde é um arquipélago ao largo de África. Há uma grande comunidade cabo-verdiana em Lisboa.'),
    mp('b110', 2, 'Mobilidade e migrações', ['CH'], 'Clica na Suíça, um dos destinos da emigração portuguesa mais recente.', 'A Suíça fica no centro da Europa, entre França, Alemanha e Itália.', EUROPA),
    mp('b111', 2, 'Mobilidade e migrações', ['DE'], 'Clica na Alemanha, outro destino dos emigrantes portugueses nos anos 60 e 70.', 'A Alemanha fica no centro da Europa. Nos anos 60 precisava de muitos trabalhadores para as fábricas.', EUROPA),
    mp('b112', 2, 'Mobilidade e migrações', ['GB'], 'Clica no Reino Unido, um destino de muitos jovens portugueses nos últimos anos.', 'O Reino Unido fica nas ilhas a noroeste da Europa. Londres é a capital.', EUROPA),
    mp('b113', 3, 'Mobilidade e migrações', ['IN', 'NP', 'BD'], 'Clica num país da Ásia do Sul de onde vieram muitos imigrantes para Portugal nos últimos anos.', 'Índia, Nepal e Bangladesh. Muitos destes imigrantes trabalham na agricultura, na restauração e nas entregas.'),
    mp('b114', 1, 'Distribuição da população', ['BR'], 'Clica no Brasil.', 'O Brasil é o maior país da América do Sul. Fala-se português.')
  );

  /* =====================================================================
     8.º ANO — 2.º PERÍODO (Espaços urbanos), com imagens e mapas de Portugal
     ===================================================================== */
  var E = function (id, cont, d, enun, ops, expl, img) { var q = { id: id, tipo: 'escolha', unidade: 'pop', conteudo: cont, dificuldade: d, enunciado: enun, opcoes: ops, correta: 0, explicacao: expl }; if (img) q.imagem = { id: img }; return q; };
  var V = function (id, cont, d, enun, resp, expl, img, uni) { var q = { id: id, tipo: 'vf', unidade: uni || 'pop', conteudo: cont, dificuldade: d, enunciado: enun, resposta: resp, explicacao: expl }; if (img) q.imagem = { id: img }; return q; };
  var RQ = function (id, cont, d, enun, resp, expl, uni) { return { id: id, tipo: 'rapida', unidade: uni || 'pop', conteudo: cont, dificuldade: d, enunciado: enun, respostaTexto: resp, explicacao: expl }; };
  var ER = function (id, cont, d, frase, errado, corr, alt, expl, uni) { return { id: id, tipo: 'erro', unidade: uni || 'pop', conteudo: cont, dificuldade: d, enunciado: 'Encontra o erro e corrige-o.', erro: { frase: frase, errado: errado, correcao: corr, alternativas: alt }, explicacao: expl }; };
  /* mapa de Portugal ou da AML: clicar em regiões (distritos ou concelhos) */
  var MR = function (id, cont, d, base, alvos, enun, expl, uni) { return { id: id, tipo: 'mapa', unidade: uni || 'pop', conteudo: cont, dificuldade: d, enunciado: enun, mapa: { base: base, modo: 'pais', alvos: alvos }, explicacao: expl }; };
  /* mapa de Portugal: clicar no sítio de uma cidade */
  var MP = function (id, cont, d, nome, lon, lat, enun, expl, tol) { var p = window.geoProjBase('portugal', lon, lat); return { id: id, tipo: 'mapa', unidade: 'pop', conteudo: cont, dificuldade: d, enunciado: enun, mapa: { base: 'portugal', modo: 'cidade', ponto: { x: p[0], y: p[1], nome: nome }, tol: tol || 22 }, explicacao: expl }; };
  var RU = 'Espaço rural e espaço urbano', UR = 'Urbanização e áreas metropolitanas', MF = 'Morfologia e funções urbanas', PU = 'Problemas urbanos e qualidade de vida', DP = 'Distribuição da população';
  var URB_MUNDO = { tipo: 'linha', titulo: 'População que vive em áreas urbanas, no mundo', unidade: '%', fonte: 'ONU, World Urbanization Prospects 2018 (valores arredondados)', cab: ['Ano', '%'], linhas: [['1950', 30], ['1975', 38], ['2000', 47], ['2020', 56]] };
  var MARGEM_SUL = ['almada', 'seixal', 'barreiro', 'moita', 'montijo', 'alcochete', 'palmela', 'setubal', 'sesimbra'];
  var LITORAL = ['viana-do-castelo', 'braga', 'porto', 'aveiro', 'coimbra', 'leiria', 'lisboa', 'setubal', 'beja', 'faro'];
  var INTERIOR = ['braganca', 'vila-real', 'viseu', 'guarda', 'castelo-branco', 'portalegre', 'evora', 'santarem'];

  P.push(
    /* ---- Aula 1: rural ou urbano? (com imagens) ---- */
    E('c01', RU, 1, 'Esta paisagem é rural ou urbana?', ['Rural', 'Urbana'], 'Há campos, poucas casas e um trator. Muita gente trabalha na agricultura. É uma paisagem rural.', 'aldeia'),
    E('c02', RU, 1, 'Esta paisagem é rural ou urbana?', ['Urbana', 'Rural'], 'Há muitos prédios, muito trânsito e um elétrico. Vive e trabalha muita gente num espaço pequeno. É uma paisagem urbana.', 'cidade'),
    E('c03', RU, 2, 'Esta paisagem é rural ou urbana?', ['Urbana', 'Rural'], 'Há muitos prédios de habitação e um comboio cheio para Lisboa. É um subúrbio: faz parte do espaço urbano.', 'suburbio'),
    E('c04', RU, 1, 'Que pista mostra que esta paisagem é rural?', ['Os campos cultivados e o trator', 'Os prédios altos', 'O trânsito', 'O metro'], 'No espaço rural a paisagem tem campos, animais e poucas casas.', 'aldeia'),
    E('c05', RU, 1, 'Na cidade, a maior parte das pessoas trabalha…', ['No comércio e nos serviços', 'Na agricultura', 'Na pesca', 'Nas minas'], 'Na cidade há lojas, escolas, hospitais, bancos e escritórios. É o setor terciário.', 'cidade'),
    V('c06', RU, 1, 'No espaço rural vivem mais pessoas por km² do que no espaço urbano.', false, 'É ao contrário. Na cidade há muita gente num espaço pequeno: a densidade populacional é alta.'),
    E('c07', RU, 1, 'Qual destes critérios ajuda a distinguir o rural do urbano?', ['O número de habitantes', 'A cor das casas', 'O nome da terra', 'O clima'], 'Usamos o número de habitantes, a densidade, as atividades e a paisagem.'),
    E('c08', RU, 1, 'Alcântara é um espaço…', ['Urbano', 'Rural'], 'Alcântara tem muitos prédios, comércio, o porto, a LX Factory e muita gente. É espaço urbano.'),
    V('c09', RU, 1, 'Nesta paisagem há muitas pessoas a viver e a trabalhar num espaço pequeno.', true, 'É uma paisagem urbana: muitos prédios e muito trânsito.', 'cidade'),
    RQ('c10', RU, 1, 'Diz duas diferenças entre uma aldeia e uma cidade.', 'Ex.: a cidade tem mais gente, mais prédios, mais trânsito, mais lojas e serviços; a aldeia tem campos e agricultura.', 'Servem duas diferenças quaisquer: habitantes, prédios, atividades ou paisagem.'),

    /* ---- Aula 2: o mundo está a ficar urbano ---- */
    E('c11', UR, 1, 'O que é a urbanização?', ['O aumento da população que vive nas cidades', 'A construção de estradas no campo', 'A saída das pessoas da cidade para o campo', 'O aumento da agricultura'], 'Urbanização: cada vez mais pessoas vivem em cidades.'),
    { id: 'c12', tipo: 'grafico', unidade: 'pop', conteudo: UR, dificuldade: 1, enunciado: 'O que aconteceu à população urbana do mundo?', grafico: URB_MUNDO,
      opcoes: ['Aumentou sempre', 'Diminuiu sempre', 'Ficou igual', 'Subiu e depois desceu'], correta: 0, explicacao: 'A linha sobe sempre: de 30% em 1950 para 56% em 2020.' },
    { id: 'c13', tipo: 'grafico', unidade: 'pop', conteudo: UR, dificuldade: 2, enunciado: 'Em 2020, que parte da população do mundo vivia em áreas urbanas?', grafico: URB_MUNDO,
      opcoes: ['Mais de metade', 'Menos de um quarto', 'Quase toda', 'Ninguém'], correta: 0, explicacao: '56% é mais de metade (50%). Hoje, mais de metade das pessoas do mundo vive em áreas urbanas.' },
    E('c14', UR, 1, 'O que é o êxodo rural?', ['A saída de pessoas do campo para a cidade', 'A saída de pessoas da cidade para o campo', 'A chegada de turistas', 'O nascimento de muitos bebés'], 'Êxodo quer dizer saída. O êxodo rural é sair do campo para ir viver para a cidade.'),
    E('c15', UR, 1, 'Porque é que muitas pessoas saem do campo para a cidade?', ['Para procurar emprego e melhores serviços', 'Porque a cidade tem menos gente', 'Para trabalhar na agricultura', 'Porque as casas na cidade são mais baratas'], 'Na cidade há mais empregos, escolas, hospitais e transportes.'),
    E('c16', UR, 2, 'Uma vila tem 1000 habitantes. 600 vivem na parte urbana. Qual é a taxa de urbanização?', ['60%', '6%', '40%', '600%'], 'Taxa de urbanização = população urbana ÷ população total × 100. Aqui: 600 ÷ 1000 × 100 = 60%.'),
    V('c17', UR, 1, 'Em Portugal, mais de metade da população vive em áreas urbanas.', true, 'Cerca de 2 em cada 3 portugueses vivem em áreas urbanas.'),

    /* ---- Aula 3: Lisboa não acaba em Lisboa (pela rama) ---- */
    MR('c18', UR, 1, 'aml', ['lisboa'], 'Clica no concelho de Lisboa.', 'Lisboa é a capital e o centro da Área Metropolitana de Lisboa (AML).'),
    MR('c19', UR, 1, 'aml', ['almada'], 'Clica em Almada, do outro lado da Ponte 25 de Abril.', 'Almada fica na margem sul do Tejo. Muita gente atravessa a ponte todos os dias para trabalhar em Lisboa.'),
    MR('c20', UR, 2, 'aml', ['sintra'], 'Clica em Sintra. Depois de Lisboa, é o concelho da AML com mais habitantes.', 'Sintra fica a noroeste de Lisboa. Muitos moradores apanham o comboio para Lisboa todos os dias.'),
    MR('c21', UR, 2, 'aml', ['amadora'], 'Clica na Amadora. É pequena e fica colada a Lisboa.', 'A Amadora é pequena mas tem muita gente: tem muitos prédios de habitação.'),
    MR('c22', UR, 1, 'aml', MARGEM_SUL, 'Clica num concelho da margem sul do Tejo.', 'Na margem sul ficam, por exemplo, Almada, Seixal, Barreiro, Montijo e Setúbal.'),
    E('c23', UR, 1, 'O que quer dizer AML?', ['Área Metropolitana de Lisboa', 'Associação de Moradores de Lisboa', 'Avenida Marginal de Lisboa', 'Aeroporto Militar de Lisboa'], 'A AML é Lisboa mais os concelhos à volta, onde as pessoas vivem, trabalham e estudam.'),
    E('c24', UR, 2, 'Quantos concelhos tem a Área Metropolitana de Lisboa?', ['18', '5', '50', '2'], 'São 18 concelhos, dos dois lados do rio Tejo.'),
    E('c25', UR, 1, 'O que é um movimento pendular?', ['Ir de casa para o trabalho ou para a escola e voltar, todos os dias', 'Mudar de país para sempre', 'Ir de férias', 'Mudar de casa'], 'Chama-se pendular porque é como um pêndulo: vai e volta, todos os dias.'),
    E('c26', UR, 1, 'De manhã, este comboio vai cheio para Lisboa. Porquê?', ['Muitas pessoas moram nos subúrbios e trabalham em Lisboa', 'As pessoas vão para a praia', 'Lisboa tem poucos empregos', 'O comboio é grátis'], 'São movimentos pendulares: casa nos subúrbios, trabalho ou escola em Lisboa.', 'suburbio'),
    V('c27', UR, 1, 'Os movimentos pendulares causam muito trânsito nas horas de ponta.', true, 'De manhã e ao fim da tarde, milhares de pessoas viajam ao mesmo tempo.'),
    E('c28', UR, 2, 'Muitas famílias foram morar para os concelhos à volta de Lisboa. Porquê?', ['As casas são mais baratas', 'Há mais agricultura', 'Não há transportes', 'Lisboa não tem escolas'], 'Chama-se suburbanização: as pessoas vão viver para os subúrbios, onde as casas custam menos.'),

    /* ---- Aulas 4 e 5: formas e funções da cidade ---- */
    E('c29', MF, 1, 'Como são as ruas desta planta?', ['Retas e cruzam-se em ângulo reto', 'Estreitas e tortas', 'Em círculos à volta de uma praça'], 'É uma planta ortogonal (em xadrez), como a Baixa de Lisboa.', 'planta-ortogonal'),
    E('c30', MF, 1, 'Como são as ruas desta planta?', ['Estreitas e tortas', 'Retas e cruzam-se em ângulo reto', 'Em círculos à volta de uma praça'], 'É uma planta irregular, como Alfama. A cidade cresceu sem plano, à volta do castelo.', 'planta-irregular'),
    E('c31', MF, 2, 'Como se chama esta planta?', ['Radioconcêntrica', 'Ortogonal', 'Irregular'], 'Tem uma praça no centro, avenidas que saem como raios e ruas em círculo.', 'planta-radial'),
    E('c32', MF, 1, 'Que bairro de Lisboa tem ruas retas, em xadrez?', ['Baixa', 'Alfama', 'Mouraria'], 'A Baixa tem planta ortogonal. Alfama e Mouraria têm ruas estreitas e tortas.'),
    V('c33', MF, 1, 'Esta cidade foi planeada antes de ser construída.', true, 'As ruas retas e iguais mostram que houve um plano.', 'planta-ortogonal'),
    E('c34', MF, 2, 'Porque é que a Baixa de Lisboa tem ruas retas?', ['Foi reconstruída com um plano depois do terramoto de 1755', 'Porque é mais antiga do que Alfama', 'Por causa do rio', 'Foi por acaso'], 'Depois do terramoto de 1755, a Baixa foi reconstruída com um plano, com ruas retas e largas.'),
    E('c35', MF, 1, 'Na Baixa de Lisboa há muitas lojas, bancos e escritórios. Que função é esta?', ['Comércio e serviços', 'Residencial', 'Industrial', 'Agrícola'], 'Lojas, bancos e escritórios são comércio e serviços.'),
    E('c36', MF, 1, 'Uma zona com muitos prédios de habitação tem função…', ['Residencial', 'Industrial', 'Comercial', 'Portuária'], 'Residencial vem de residir, que quer dizer morar.'),
    E('c37', MF, 1, 'O terminal de contentores de Alcântara tem função…', ['Portuária e de transportes', 'Residencial', 'Agrícola', 'Religiosa'], 'No porto carregam-se e descarregam-se navios: é uma função portuária.'),
    V('c38', MF, 2, 'Na Baixa de Lisboa há muitas lojas e escritórios, mas mora lá pouca gente.', true, 'No centro da cidade o espaço é caro. Ocupam-no sobretudo lojas, escritórios e hotéis.'),
    RQ('c39', MF, 1, 'Diz uma função urbana que existe perto da escola.', 'Ex.: residencial (prédios), comercial (lojas, mercado), serviços (escola, centro de saúde), transportes (estação, porto)', 'Vale qualquer função com um exemplo do bairro.'),

    /* ---- Aulas 6 e 7: problemas e soluções ---- */
    E('c40', PU, 1, 'Qual destes NÃO é um problema urbano?', ['Ter muitos espaços verdes', 'Trânsito', 'Poluição do ar', 'Ruído'], 'Os espaços verdes melhoram a qualidade de vida. São uma solução, não um problema.'),
    E('c41', PU, 1, 'O que ajuda a ter menos lixo na rua?', ['Mais ecopontos e separar o lixo', 'Deitar o lixo ao rio', 'Recolher o lixo só uma vez por mês', 'Tirar os caixotes'], 'Com mais ecopontos e lixo separado, as ruas ficam mais limpas.'),
    V('c42', PU, 1, 'Andar a pé ou de bicicleta ajuda a diminuir a poluição do ar.', true, 'Menos carros quer dizer menos fumo e menos ruído.'),
    E('c43', PU, 2, 'Muitas famílias não conseguem pagar a renda de uma casa em Lisboa. Que problema é este?', ['Falta de casas a preços acessíveis', 'Trânsito', 'Ruído', 'Poluição da água'], 'As casas em Lisboa ficaram muito caras. É um dos maiores problemas da cidade.'),
    ER('c44', PU, 1, 'Para diminuir o trânsito, a câmara deve acabar com os autocarros.', 'acabar com os autocarros', 'melhorar os transportes públicos', ['construir mais estradas no centro', 'proibir as bicicletas'], 'Com bons transportes públicos, mais pessoas deixam o carro em casa.'),
    RQ('c45', PU, 1, 'Se mandasses no teu bairro, o que mudavas?', 'Resposta livre. Ex.: mais jardins, mais ecopontos, menos carros, ciclovias, um parque para jovens', 'Boas respostas resolvem um problema do bairro.'),
    E('c46', PU, 1, 'O que é a qualidade de vida?', ['Viver bem: ter casa, saúde, segurança, emprego e espaços verdes', 'Ter muito dinheiro', 'Viver numa cidade grande', 'Ter carro'], 'Qualidade de vida é ter as condições para viver bem.'),

    /* ---- Mapa de Portugal: litoral e interior ---- */
    MR('c47', DP, 1, 'portugal', ['lisboa'], 'Clica no distrito de Lisboa.', 'O distrito de Lisboa fica no litoral, junto ao rio Tejo e ao mar.'),
    MR('c48', DP, 1, 'portugal', ['porto'], 'Clica no distrito do Porto.', 'O Porto fica no litoral norte. A cidade do Porto é a segunda maior do país.'),
    MR('c49', DP, 1, 'portugal', ['faro'], 'Clica no distrito de Faro, o Algarve.', 'O distrito de Faro é o Algarve, no sul de Portugal.'),
    MR('c50', DP, 1, 'portugal', LITORAL, 'Clica num distrito do litoral (junto ao mar).', 'Os distritos do litoral têm mais gente, mais cidades e mais empregos.'),
    MR('c51', DP, 2, 'portugal', INTERIOR, 'Clica num distrito do interior (longe do mar).', 'No interior vive menos gente. Muitas pessoas saíram para o litoral e para o estrangeiro.'),
    MP('c52', DP, 1, 'Lisboa', -9.14, 38.72, 'Onde fica a cidade de Lisboa?', 'Lisboa fica junto ao rio Tejo, perto do mar.'),
    MP('c53', DP, 2, 'Porto', -8.61, 41.15, 'Onde fica a cidade do Porto?', 'O Porto fica no norte, junto ao rio Douro e ao mar.'),
    E('c54', DP, 1, 'Onde vive a maior parte da população portuguesa?', ['No litoral', 'No interior'], 'Chama-se litoralização: a população concentra-se perto do mar, sobretudo entre Viana do Castelo e Setúbal e no Algarve.')
  );

  /* =====================================================================
     7.º ANO — Escalas e localização (relativa e absoluta)
     ===================================================================== */
  var E7 = function (id, cont, d, enun, ops, expl, img) { var q = E(id, cont, d, enun, ops, expl, img); q.unidade = 't7'; return q; };
  var ES = 'Representação da superfície terrestre (mapas e escalas)', LO = 'Localização relativa e absoluta (coordenadas)';
  var MW7 = function (id, d, alvos, enun, expl) { return { id: id, tipo: 'mapa', unidade: 't7', conteudo: LO, dificuldade: d, enunciado: enun, mapa: { modo: 'pais', alvos: alvos }, explicacao: expl }; };
  P.push(
    /* ---- Escalas ---- */
    E7('s01', ES, 1, 'Para que serve a escala de um mapa?', ['Para saber a distância real entre dois lugares', 'Para saber a cor de cada país', 'Para saber a temperatura', 'Para saber o nome das ruas'], 'A escala diz quantas vezes a realidade foi reduzida para caber no mapa.'),
    E7('s02', ES, 1, 'Nesta escala gráfica, quanto vale 1 cm na realidade?', ['1 km', '1 m', '10 km', '100 km'], 'Cada bocado da barra mede 1 cm e vale 1 km.', 'escala-grafica'),
    E7('s03', ES, 1, 'Com esta escala, se medires 3 cm no mapa, qual é a distância real?', ['3 km', '30 km', '300 m', '1 km'], '1 cm vale 1 km, por isso 3 cm valem 3 km.', 'escala-grafica'),
    E7('s04', ES, 2, 'A escala 1:100 000 quer dizer que 1 cm no mapa vale…', ['100 000 cm, ou seja, 1 km', '100 000 km', '1 m', '10 km'], '100 000 cm = 1000 m = 1 km.'),
    E7('s05', ES, 2, 'No mapa, A e B estão a 4 cm. Qual é a distância real?', ['4 km', '40 km', '400 m', '4 m'], 'Na escala 1:100 000, 1 cm vale 1 km. Então 4 cm valem 4 km.', 'mapa-regua'),
    E7('s06', ES, 1, 'Que tipo de escala é esta: 1:200 000?', ['Escala numérica', 'Escala gráfica', 'Rosa dos ventos'], 'É escrita com números: é uma escala numérica.'),
    E7('s07', ES, 1, 'Que tipo de escala é esta?', ['Escala gráfica', 'Escala numérica', 'Rosa dos ventos'], 'É um desenho, uma barra dividida: é uma escala gráfica.', 'escala-grafica'),
    E7('s08', ES, 2, 'Para ver as ruas de Alcântara com pormenor, que mapa usas?', ['Um mapa de grande escala, como 1:5000', 'Um mapa-mundo', 'Um mapa da Europa', 'Um mapa de pequena escala, como 1:10 000 000'], 'Mapas de grande escala mostram uma área pequena com muitos pormenores.'),
    V('s09', ES, 2, 'A escala 1:25 000 é maior do que a escala 1:1 000 000.', true, 'Quanto mais pequeno o número de baixo, maior é a escala e mais pormenores se veem.', null, 't7'),
    V('s10', ES, 2, 'Uma escala gráfica continua certa se o mapa for ampliado na fotocopiadora.', true, 'A barra aumenta junto com o mapa, por isso continua certa. A escala numérica deixaria de estar certa.', null, 't7'),
    ER('s11', ES, 2, 'Num mapa de pequena escala vemos muitos pormenores, como as ruas de um bairro.', 'muitos pormenores, como as ruas de um bairro', 'poucos pormenores, mas uma área grande', ['as cores das casas', 'só o mar'], 'Os mapas de pequena escala (como o mapa-mundo) mostram áreas grandes com poucos pormenores.', 't7'),
    RQ('s12', ES, 3, 'Escala 1:50 000. Medes 2 cm no mapa. Quantos km são na realidade?', '1 km', '2 × 50 000 = 100 000 cm = 1 km.', 't7'),

    /* ---- Localização relativa ---- */
    E7('s13', LO, 1, 'Quais são os quatro pontos cardeais?', ['Norte, Sul, Este e Oeste', 'Nordeste, Sudeste, Sudoeste e Noroeste', 'Direita, Esquerda, Frente e Trás', 'Cima, Baixo, Dentro e Fora'], 'Os pontos cardeais são N, S, E e O. Os colaterais ficam entre eles (NE, SE, SO, NO).', 'rosa-ventos'),
    E7('s14', LO, 1, 'Entre o Norte e o Este fica o…', ['Nordeste', 'Noroeste', 'Sudeste', 'Sudoeste'], 'Nordeste (NE) = entre o Norte e o Este.', 'rosa-ventos'),
    E7('s15', LO, 1, 'O que fica a norte da escola?', ['O jardim', 'A estação', 'O mercado', 'A biblioteca'], 'O norte fica para cima, como mostra a seta N.', 'bairro-plano'),
    E7('s16', LO, 1, 'A estação fica a ___ da escola.', ['Sul', 'Norte', 'Este', 'Oeste'], 'A estação está por baixo da escola: fica a sul.', 'bairro-plano'),
    E7('s17', LO, 1, 'O que fica a oeste da escola?', ['A biblioteca', 'O mercado', 'O jardim', 'A piscina'], 'O oeste fica à esquerda. A biblioteca está a oeste da escola.', 'bairro-plano'),
    E7('s18', LO, 2, 'A piscina fica a ___ da escola.', ['Nordeste', 'Noroeste', 'Sudeste', 'Sudoeste'], 'A piscina está para cima (norte) e para a direita (este): fica a nordeste.', 'bairro-plano'),
    V('s19', LO, 1, 'O Sol nasce mais ou menos a Este.', true, 'O Sol nasce a Este (nascente) e põe-se a Oeste (poente).', null, 't7'),
    E7('s20', LO, 1, 'Portugal fica a ___ de Espanha.', ['Oeste', 'Este', 'Norte', 'Sul'], 'Portugal fica a oeste de Espanha, junto ao oceano Atlântico.'),
    E7('s21', LO, 1, 'O que é a localização relativa?', ['Dizer onde fica um lugar comparando com outros (perto de, a norte de…)', 'Dizer onde fica um lugar com latitude e longitude', 'Dizer a hora num lugar', 'Dizer a temperatura de um lugar'], 'Ex.: "A escola fica a sul do jardim" ou "Lisboa fica junto ao Tejo".'),
    MR('s22', LO, 1, 'portugal', ['faro'], 'Clica no distrito que fica mais a sul de Portugal.', 'É o distrito de Faro, o Algarve.', 't7'),
    MR('s23', LO, 2, 'portugal', ['braganca'], 'Clica no distrito que fica no canto nordeste de Portugal.', 'É o distrito de Bragança, em cima (norte) e à direita (este).', 't7'),
    MW7('s24', 1, ['ES'], 'Clica no único país que faz fronteira com Portugal.', 'É Espanha. Fica a norte e a este de Portugal.'),

    /* ---- Localização absoluta: latitude e longitude ---- */
    E7('s25', LO, 1, 'O Equador divide a Terra em…', ['Hemisfério Norte e Hemisfério Sul', 'Hemisfério Este e Hemisfério Oeste', 'Continentes e oceanos', 'Dia e noite'], 'O Equador é o paralelo 0°. Divide a Terra em duas metades: norte e sul.'),
    E7('s26', LO, 1, 'O meridiano de Greenwich divide a Terra em…', ['Hemisfério Este e Hemisfério Oeste', 'Hemisfério Norte e Hemisfério Sul', 'Continentes e oceanos', 'Dia e noite'], 'Greenwich é o meridiano 0°. Divide a Terra em este (oriental) e oeste (ocidental).'),
    E7('s27', LO, 1, 'Qual é o ponto com latitude 20° N e longitude 40° E?', ['A', 'B', 'C', 'D'], 'Sobe 20° a partir do Equador (N) e anda 40° para a direita de Greenwich (E): é o ponto A.', 'grelha-coordenadas'),
    E7('s28', LO, 2, 'Quais são as coordenadas do ponto B?', ['20° S, 40° O', '20° N, 40° O', '40° S, 20° O', '20° S, 40° E'], 'B está abaixo do Equador (S) e à esquerda de Greenwich (O).', 'grelha-coordenadas'),
    E7('s29', LO, 2, 'Que ponto fica no hemisfério sul e no hemisfério este?', ['C', 'A', 'B', 'D'], 'Abaixo do Equador = sul. À direita de Greenwich = este. É o ponto C.', 'grelha-coordenadas'),
    V('s30', LO, 1, 'A latitude do Equador é 0°.', true, 'O Equador é o ponto de partida da latitude: 0°.', null, 't7'),
    E7('s31', LO, 1, 'A latitude mede a distância de um lugar ao…', ['Equador', 'Meridiano de Greenwich', 'Sol', 'Mar'], 'Latitude: quanto um lugar está para norte ou para sul do Equador.'),
    E7('s32', LO, 1, 'A longitude mede a distância de um lugar ao…', ['Meridiano de Greenwich', 'Equador', 'Sol', 'Mar'], 'Longitude: quanto um lugar está para este ou para oeste de Greenwich.'),
    MW7('s33', 2, ['AU', 'NZ', 'AR', 'CL', 'UY', 'PY', 'BO', 'ZA', 'NA', 'BW', 'ZW', 'ZM', 'MZ', 'AO', 'MG', 'MW', 'LS', 'SZ'], 'Clica num país que fique todo no hemisfério sul.', 'Por exemplo: Austrália, Argentina, África do Sul, Angola e Moçambique ficam todos abaixo do Equador.'),
    MW7('s34', 2, ['EC', 'CO', 'BR', 'GA', 'CG', 'CD', 'UG', 'KE', 'SO', 'ID'], 'Clica num país atravessado pelo Equador.', 'Por exemplo: Equador, Brasil, Quénia, Indonésia e São Tomé e Príncipe (muito pequeno).'),
    RQ('s35', LO, 1, 'Em que hemisférios fica Portugal?', 'Hemisfério Norte e Hemisfério Oeste (ocidental)', 'Portugal fica acima do Equador (norte) e à esquerda de Greenwich (oeste).', 't7'),
    ER('s36', LO, 1, 'Lisboa fica no hemisfério sul, porque está abaixo do Equador.', 'no hemisfério sul, porque está abaixo', 'no hemisfério norte, porque está acima', ['no hemisfério sul, porque está acima', 'no hemisfério este, porque está abaixo'], 'Lisboa fica a norte do Equador, a cerca de 39° N.', 't7')
  );

  /* =====================================================================
     7.º ANO — resto do ano: paisagem, mapas, clima e biomas, relevo, rios, litoral
     Linguagem muito simples, muitas imagens, quase sempre 3 opções.
     ===================================================================== */
  var M7 = function (id, cont, d, enun, ops, expl, img) { var q = E(id, cont, d, enun, ops, expl, img); q.unidade = 'm7'; return q; };
  var PA = 'Descrição da paisagem', CL = 'Clima: elementos e fatores', BI = 'Climas e formações vegetais', RE = 'Relevo', RI = 'Rios e bacias hidrográficas', LI = 'Litoral';
  var MWm = function (id, cont, d, alvos, enun, expl) { return { id: id, tipo: 'mapa', unidade: 'm7', conteudo: cont, dificuldade: d, enunciado: enun, mapa: { modo: 'pais', alvos: alvos }, explicacao: expl }; };
  var T_LX = { tipo: 'linha', titulo: 'Temperatura média em Lisboa', unidade: '°C', fonte: 'IPMA, normais climatológicas 1981-2010 (valores arredondados)', cab: ['Mês', '°C'], linhas: [['Jan', 12], ['Mar', 15], ['Mai', 18], ['Jul', 23], ['Set', 22], ['Nov', 15]] };
  var P_LX = { tipo: 'barras', titulo: 'Precipitação em Lisboa', unidade: 'mm', fonte: 'IPMA, normais climatológicas 1981-2010 (valores arredondados)', cab: ['Mês', 'mm'], linhas: [['Jan', 100], ['Mar', 54], ['Mai', 52], ['Jul', 4], ['Set', 34], ['Nov', 118]] };
  P.push(
    /* ---- Paisagem ---- */
    E7('s37', PA, 1, 'O que é uma paisagem?', ['Tudo o que vemos à nossa volta num lugar', 'Só as árvores', 'Só os prédios'], 'A paisagem é o que vemos num lugar: o relevo, a água, as plantas, as casas, as estradas…'),
    E7('s38', PA, 1, 'Qual destes é um elemento natural da paisagem?', ['Um rio', 'Uma estrada', 'Uma casa'], 'Os elementos naturais não foram feitos pelas pessoas: rios, montanhas, plantas, o mar.'),
    E7('s39', PA, 1, 'Qual destes é um elemento humano da paisagem?', ['Uma ponte', 'Uma montanha', 'O mar'], 'Os elementos humanos foram construídos pelas pessoas: pontes, casas, estradas, campos cultivados.'),
    E7('s40', PA, 1, 'O que está no primeiro plano (1)?', ['Um campo com flores', 'As montanhas', 'A aldeia'], 'O primeiro plano é o que está mais perto de quem observa, na parte de baixo da imagem.', 'planos-paisagem'),
    E7('s41', PA, 1, 'O que está no último plano (3)?', ['As montanhas', 'As flores', 'As casas'], 'O último plano é o que está mais longe, lá ao fundo.', 'planos-paisagem'),
    E7('s42', PA, 1, 'Esta paisagem é natural ou humanizada?', ['Humanizada', 'Natural'], 'Há prédios, carros e estradas: as pessoas mudaram muito a paisagem. É humanizada.', 'cidade'),
    E7('s43', PA, 2, 'Observar a paisagem através de uma fotografia é…', ['Observação indireta', 'Observação direta'], 'Direta: no próprio lugar, com os nossos olhos. Indireta: através de fotografias, vídeos ou mapas.'),
    V('s44', PA, 1, 'As pessoas podem transformar a paisagem.', true, 'Ex.: construir casas e estradas, cortar florestas, fazer campos de cultivo.', null, 't7'),
    RQ('s45', PA, 1, 'Diz um elemento natural e um elemento humano que vês da janela da escola.', 'Ex.: natural – o rio Tejo, o céu, as árvores; humano – a ponte 25 de Abril, os prédios, as ruas', 'Natural: não foi feito pelas pessoas. Humano: foi construído pelas pessoas.', 't7'),

    /* ---- Formas de representar e unidades territoriais ---- */
    E7('s46', ES, 1, 'Qual é a forma de representar a Terra que é redonda, como ela?', ['O globo', 'O planisfério', 'A planta'], 'O globo é uma bola, como a Terra. O planisfério é o mundo todo numa folha plana.'),
    E7('s47', ES, 1, 'Um mapa do mundo inteiro numa folha chama-se…', ['Planisfério', 'Planta', 'Itinerário'], 'Planisfério = planeta numa superfície plana.'),
    E7('s48', ES, 1, 'Para ver as ruas e os prédios de um bairro, usas…', ['Uma planta', 'Um planisfério', 'Um globo'], 'A planta mostra uma área pequena, como um bairro ou uma casa, com muitos pormenores.'),
    E7('s49', ES, 2, 'Uma fotografia tirada de um satélite, lá do espaço, é…', ['Uma imagem de satélite', 'Um mapa mental', 'Um itinerário'], 'Os satélites andam à volta da Terra e tiram fotografias. O Google Earth usa estas imagens.'),
    E7('s50', ES, 1, 'O desenho que fazes de memória do caminho de casa para a escola é…', ['Um mapa mental', 'Um planisfério', 'Uma imagem de satélite'], 'Mapa mental: desenhado de cabeça, com o que nos lembramos.'),
    E7('s51', ES, 2, 'Ordena do mais pequeno para o maior: freguesia, município, distrito.', ['Freguesia → município → distrito', 'Distrito → município → freguesia', 'Município → freguesia → distrito'], 'Um município (concelho) tem várias freguesias. Um distrito tem vários municípios.'),
    E7('s52', ES, 1, 'Alcântara é uma freguesia de que município?', ['Lisboa', 'Porto', 'Almada'], 'Alcântara é uma das freguesias do município (concelho) de Lisboa.'),
    MR('s53', ES, 1, 'portugal', ['lisboa'], 'Clica no distrito onde fica a nossa escola.', 'A escola fica em Alcântara, no município de Lisboa, no distrito de Lisboa.', 't7'),
    MR('s54', ES, 1, 'aml', ['lisboa'], 'Clica no município (concelho) de Lisboa.', 'Lisboa é o município onde fica Alcântara e a nossa escola.', 't7'),

    /* ---- Estado do tempo e clima ---- */
    M7('s55', CL, 1, '"Hoje está a chover em Lisboa." Isto é…', ['O estado do tempo', 'O clima'], 'O estado do tempo é o que acontece num momento: hoje, agora, amanhã.'),
    M7('s56', CL, 2, '"Em Lisboa, os verões costumam ser quentes e secos." Isto é…', ['O clima', 'O estado do tempo'], 'O clima é o que costuma acontecer, durante muitos anos (30 anos ou mais).'),
    M7('s57', CL, 1, 'Que instrumento mede a temperatura?', ['O termómetro (A)', 'O udómetro (B)'], 'O termómetro mede a temperatura, em graus Celsius (°C).', 'termometro-udometro'),
    M7('s58', CL, 1, 'Que instrumento mede a chuva?', ['O udómetro (B)', 'O termómetro (A)'], 'O udómetro recolhe a chuva. Mede-se em milímetros (mm).', 'termometro-udometro'),
    M7('s59', CL, 1, 'A chuva, a neve e o granizo são formas de…', ['Precipitação', 'Temperatura', 'Vento'], 'Precipitação é a água que cai do céu: chuva, neve ou granizo.'),
    { id: 's60', tipo: 'grafico', unidade: 'm7', conteudo: CL, dificuldade: 1, enunciado: 'Qual é o mês mais quente em Lisboa?', grafico: T_LX, opcoes: ['Julho', 'Janeiro', 'Novembro'], correta: 0, explicacao: 'O ponto mais alto da linha é julho: 23 °C.' },
    { id: 's61', tipo: 'grafico', unidade: 'm7', conteudo: CL, dificuldade: 1, enunciado: 'Em que mês chove menos em Lisboa?', grafico: P_LX, opcoes: ['Julho', 'Novembro', 'Janeiro'], correta: 0, explicacao: 'A barra mais pequena é a de julho: quase não chove.' },
    { id: 's62', tipo: 'grafico', unidade: 'm7', conteudo: CL, dificuldade: 2, enunciado: 'Em Lisboa chove mais…', grafico: P_LX, opcoes: ['No inverno', 'No verão'], correta: 0, explicacao: 'As barras de novembro e janeiro são as maiores. O verão é seco.' },
    M7('s63', CL, 1, 'Onde podes ver a previsão do estado do tempo para amanhã?', ['No site do IPMA', 'Num atlas antigo', 'Num globo'], 'O IPMA (Instituto Português do Mar e da Atmosfera) faz a previsão do tempo em Portugal.'),

    /* ---- Zonas climáticas e biomas ---- */
    M7('s64', BI, 1, 'Junto ao Equador fica a zona…', ['Quente (A)', 'Temperada (B)', 'Fria (C)'], 'No Equador o Sol aquece muito durante todo o ano.', 'zonas-climaticas'),
    M7('s65', BI, 1, 'Junto aos polos fica a zona…', ['Fria (C)', 'Quente (A)', 'Temperada (B)'], 'Nos polos faz muito frio: há gelo e neve quase todo o ano.', 'zonas-climaticas'),
    M7('s66', BI, 2, 'Portugal fica na zona…', ['Temperada', 'Quente', 'Fria'], 'Portugal fica entre o Equador e o polo norte, na zona temperada: verões quentes e invernos frescos.'),
    M7('s67', BI, 1, 'Que bioma é este?', ['Floresta equatorial', 'Deserto quente', 'Tundra'], 'Árvores altas, muito verde e muita chuva: é a floresta equatorial, como a Amazónia.', 'bioma-floresta'),
    M7('s68', BI, 1, 'Que bioma é este?', ['Savana', 'Tundra', 'Floresta equatorial'], 'Erva alta, poucas árvores e girafas: é a savana, em África.', 'bioma-savana'),
    M7('s69', BI, 1, 'Que bioma é este?', ['Deserto quente', 'Savana', 'Tundra'], 'Areia, muito calor e quase nenhuma chuva: é o deserto quente, como o Saara.', 'bioma-deserto'),
    M7('s70', BI, 2, 'Que bioma é este?', ['Tundra', 'Deserto quente', 'Savana'], 'Muito frio, plantas muito baixas e nenhuma árvore: é a tundra, perto do polo norte.', 'bioma-tundra'),
    V('s71', BI, 1, 'Na floresta equatorial chove muito durante todo o ano.', true, 'Muito calor e muita chuva fazem crescer muitas plantas.', 'bioma-floresta', 'm7'),
    MWm('s72', BI, 1, ['BR'], 'Clica no país onde fica a maior parte da floresta da Amazónia.', 'É o Brasil, na América do Sul.'),
    MWm('s73', BI, 2, ['DZ', 'LY', 'EG', 'ML', 'NE', 'TD', 'SD', 'MR', 'EH'], 'Clica num país onde fica o deserto do Saara.', 'O Saara fica no norte de África: Argélia, Líbia, Egito, Mali, Níger, Chade…'),
    M7('s74', BI, 1, 'Cortar muitas árvores de uma floresta chama-se…', ['Desflorestação', 'Urbanização', 'Precipitação'], 'A desflorestação destrói a casa de muitos animais e plantas.'),

    /* ---- Relevo ---- */
    M7('s75', RE, 1, 'Qual letra mostra uma montanha?', ['A', 'C', 'D'], 'A montanha é alta e tem o topo em bico.', 'relevo-formas'),
    M7('s76', RE, 1, 'Qual letra mostra uma planície?', ['D', 'A', 'C'], 'A planície é baixa e plana.', 'relevo-formas'),
    M7('s77', RE, 2, 'Qual letra mostra um planalto?', ['C', 'D', 'E'], 'O planalto é plano, como a planície, mas fica alto.', 'relevo-formas'),
    M7('s78', RE, 1, 'O que é a letra B, onde passa o rio?', ['Um vale', 'Uma montanha', 'Uma planície'], 'O vale é a parte baixa entre montanhas, por onde costuma passar um rio.', 'relevo-formas'),
    M7('s79', RE, 1, 'A altitude é…', ['A altura de um lugar em relação ao nível do mar', 'A distância ao Equador', 'A temperatura de um lugar'], 'O nível do mar é o 0 metros. A Serra da Estrela tem quase 2000 m de altitude.'),
    M7('s80', RE, 2, 'Em que elevação a subida é mais inclinada (maior declive)?', ['A, onde as curvas estão juntas', 'B, onde as curvas estão afastadas'], 'Curvas de nível muito juntas = terreno muito inclinado.', 'curvas-nivel'),
    M7('s81', RE, 2, 'Num mapa hipsométrico, as cores castanhas mostram…', ['As terras mais altas', 'As terras mais baixas', 'O mar'], 'Verde = terras baixas. Amarelo e castanho = terras cada vez mais altas.'),
    MR('s82', RE, 2, 'portugal', ['guarda', 'castelo-branco'], 'Clica num distrito onde fica a Serra da Estrela, a montanha mais alta de Portugal continental.', 'A Serra da Estrela fica entre os distritos da Guarda e de Castelo Branco. O ponto mais alto é a Torre, com quase 2000 m.', 'm7'),
    MWm('s83', RE, 2, ['NP', 'CN', 'IN', 'BT'], 'Clica num país onde ficam os Himalaias, as montanhas mais altas do mundo.', 'Nos Himalaias fica o Evereste, com mais de 8800 m. Ficam no Nepal, na China, na Índia e no Butão.'),
    MWm('s84', RE, 2, ['CL', 'AR', 'PE', 'BO', 'EC', 'CO', 'VE'], 'Clica num país atravessado pela cordilheira dos Andes.', 'Os Andes vão de norte a sul da América do Sul, junto ao oceano Pacífico.'),

    /* ---- Rios ---- */
    M7('s85', RI, 1, 'Onde começa o rio (A)?', ['Na nascente', 'Na foz', 'No afluente'], 'A nascente é o sítio onde o rio nasce, normalmente numa montanha.', 'rio-percurso'),
    M7('s86', RI, 1, 'Onde o rio chega ao mar (C) chama-se…', ['Foz', 'Nascente', 'Afluente'], 'A foz é o fim do rio, onde ele entra no mar.', 'rio-percurso'),
    M7('s87', RI, 1, 'O rio mais pequeno que se junta ao rio principal (B) chama-se…', ['Afluente', 'Foz', 'Nascente'], 'Os afluentes levam água para o rio principal.', 'rio-percurso'),
    M7('s88', RI, 1, 'Que rio passa em Lisboa, ao lado de Alcântara?', ['Tejo', 'Douro', 'Guadiana'], 'O Tejo nasce em Espanha e chega ao mar em Lisboa.'),
    V('s89', RI, 2, 'O rio Tejo nasce em Espanha.', true, 'O Tejo nasce em Espanha e é o rio mais comprido da Península Ibérica.', null, 'm7'),
    M7('s90', RI, 2, 'A quantidade de água que passa num rio chama-se…', ['Caudal', 'Altitude', 'Foz'], 'No inverno o caudal costuma ser maior, porque chove mais.'),
    M7('s91', RI, 2, 'A bacia hidrográfica é…', ['Toda a área que leva água para um rio e os seus afluentes', 'Uma bacia para lavar a roupa', 'O sítio onde o rio nasce'], 'É como um grande funil: a chuva que cai nessa área vai parar ao mesmo rio.'),
    MWm('s92', RI, 1, ['EG'], 'Clica no país onde o rio Nilo chega ao mar.', 'É o Egito. O Nilo é um dos maiores rios do mundo.'),
    V('s93', RI, 2, 'A água dos rios desgasta as rochas e transporta areia e pedras.', true, 'Chama-se erosão fluvial: o rio vai escavando o vale.', null, 'm7'),

    /* ---- Litoral ---- */
    M7('s94', LI, 1, 'O litoral é…', ['A zona onde a terra encontra o mar', 'O interior do país', 'O alto de uma montanha'], 'Portugal tem muito litoral, virado para o oceano Atlântico.'),
    M7('s95', LI, 1, 'O que é a letra B, junto ao mar, com areia?', ['Uma praia', 'Uma arriba', 'Uma ilha'], 'A praia é feita de areia ou de pequenas pedras, junto ao mar.', 'litoral-formas'),
    M7('s96', LI, 2, 'A parede de rocha alta junto ao mar (A) chama-se…', ['Arriba', 'Praia', 'Baía'], 'As arribas são rochas altas que o mar vai desgastando.', 'litoral-formas'),
    M7('s97', LI, 1, 'Um bocado de terra com mar à volta (E) é…', ['Uma ilha', 'Um cabo', 'Uma praia'], 'Uma ilha tem água por todos os lados. Um conjunto de ilhas é um arquipélago (ex.: Açores).', 'litoral-formas'),
    M7('s98', LI, 2, 'A terra que entra pelo mar dentro (C) chama-se…', ['Cabo', 'Baía', 'Ilha'], 'O cabo entra pelo mar. A baía é o contrário: é o mar que entra pela terra.', 'litoral-formas'),
    M7('s99', LI, 2, 'O mar que entra pela terra (D) chama-se…', ['Baía', 'Cabo', 'Arriba'], 'Na baía o mar fica mais calmo. Muitas vezes há lá uma praia.', 'litoral-formas'),
    MR('s100', LI, 2, 'aml', ['sintra'], 'Clica no concelho onde fica o Cabo da Roca, o ponto mais a oeste da Europa continental.', 'O Cabo da Roca fica no concelho de Sintra.', 'm7'),
    V('s101', LI, 1, 'O Tejo chega ao mar em Lisboa através de um estuário.', true, 'O estuário é a foz larga de um rio, onde a água doce se mistura com a água do mar.', null, 'm7'),
    M7('s102', LI, 2, 'Construir muitos prédios mesmo em cima das praias e das dunas…', ['Estraga o litoral', 'Protege o litoral', 'Não muda nada'], 'Chama-se pressão urbanística. Destrói as dunas e deixa a costa mais exposta ao mar.')
  );

  var todos = function (ids) { return ids; };
  var Q = [
    { id: 'z01', titulo: 'Demografia: revisão do 1.º período', descricao: 'Natalidade, mortalidade, crescimento natural e efetivo, migrações.', perguntas: todos(['b01','b02','b03','b04','b05','b06','b07','b26','b28','b08','b09','b10','b11']) },
    { id: 'z02', titulo: 'Rural ou urbano?', descricao: 'Aula 1 e 2: critérios para distinguir espaço rural e urbano, urbanização.', perguntas: ['b31','b32','b33','b34','b37','b35','b36','b27'] },
    { id: 'z03', titulo: 'Lisboa não acaba em Lisboa', descricao: 'Aula 3: AML, suburbanização, movimentos pendulares, conurbação.', perguntas: ['b38','b42','b39','b40','b41','b49','b35'] },
    { id: 'z04', titulo: 'As formas e as funções da cidade', descricao: 'Aulas 4 e 5: plantas (Alfama, Baixa), funções urbanas, Alcântara.', perguntas: ['b50','b51','b52','b58','b53','b54','b55','b56','b57'] },
    { id: 'z05', titulo: 'O que corre mal nas cidades?', descricao: 'Aula 6: problemas urbanos e soluções.', perguntas: ['b59','b61','b60','b62','b63'] },
    { id: 'z06', titulo: 'Mapa: grandes cidades do mundo', descricao: 'Jogo de localização no mapa-mundo. São 35 cidades: em cada jogo saem só as que escolheres, sorteadas.', perguntas: ['b48','b70','b71','b72','b73','b74','b75','b76','b77','b78','b79','b80','b81','b82','b83','b84','b85','b86','b87','b88','b89','b43','b44','b45','b46','b47','b90','b91','b92','b93','b94','b95','b96','b97','b98'] },
    { id: 'z07', titulo: 'Mapa: população e migrações', descricao: 'Localizar países ligados à distribuição da população e às migrações. São 20 países, sorteados em cada jogo.', perguntas: ['b17','b100','b101','b102','b103','b18','b104','b105','b106','b19','b114','b24','b111','b110','b112','b25','b107','b108','b109','b113'] },
    { id: 'z12', titulo: 'Mapa: capitais da Europa', descricao: 'Para começar devagar: mapa já aproximado à Europa.', perguntas: ['b48','b70','b71','b72','b73','b74','b75','b76'] },
    { id: 'z08', titulo: 'Desafio relâmpago: cidades', descricao: 'Respostas rápidas e verdadeiro/falso. Bom para os últimos 10 minutos.', perguntas: ['b39','b27','b58','b22','b32','b37','b54','b61','b05','b63'], relampago: true },
    { id: 'z09', titulo: 'Pirâmides etárias', descricao: 'Ler pirâmides e perceber o envelhecimento.', perguntas: ['b12','b13','b14','b15','b16'] },
    { id: 'z10', titulo: 'Atividades económicas: primeiros passos', descricao: 'Setores de atividade.', perguntas: ['b64','b66','b65','b34','b67'] },
    { id: 'z11', titulo: 'Revisão: áreas de fixação humana', descricao: 'Aula 8: jogo de revisão antes da questão-aula.', perguntas: ['b31','b35','b38','b40','b50','b51','b53','b56','b59','b62','b52','b42','b43'] },
    /* 8.º ano, 2.º período: um quiz por aula */
    { id: 'z17', titulo: 'Rural ou urbano? Com imagens', descricao: 'Aula 1: olhar para a paisagem e decidir. Bom para os alunos NEE.', perguntas: ['c01','c02','c04','c03','c05','c06','c07','c08','c09','c10'] },
    { id: 'z18', titulo: 'O mundo está a ficar urbano', descricao: 'Aula 2: urbanização, êxodo rural e um cálculo simples.', perguntas: ['c11','c12','c13','c14','c15','c16','c17'] },
    { id: 'z19', titulo: 'Mapa da Área Metropolitana de Lisboa', descricao: 'Aula 3: os concelhos à volta de Lisboa e os movimentos pendulares.', perguntas: ['c23','c18','c19','c22','c20','c21','c24','c25','c26','c27','c28'] },
    { id: 'z20', titulo: 'Plantas e funções da cidade', descricao: 'Aulas 4 e 5: ruas em xadrez ou tortas, e para que serve cada parte da cidade.', perguntas: ['c29','c30','c32','c33','c34','c31','c35','c36','c37','c38','c39'] },
    { id: 'z21', titulo: 'Problemas e soluções no meu bairro', descricao: 'Aulas 6 e 7: o que corre mal e o que podemos mudar.', perguntas: ['c40','c41','c42','c43','c44','c46','b60','c45'] },
    { id: 'z22', titulo: 'Mapa de Portugal: litoral e interior', descricao: 'Distritos, cidades e litoralização no mapa de Portugal.', perguntas: ['c47','c48','c49','c52','c53','c50','c51','c54'] },
    /* 7.º ano */
    { id: 'z13', titulo: 'Escalas: medir no mapa', descricao: 'Escala numérica e gráfica, medir com a régua, grande e pequena escala.', perguntas: ['s01','s02','s03','s07','s06','s04','s05','s08','s09','s10','s11','s12'], turmas: ['7.º A', '7.º B'] },
    { id: 'z14', titulo: 'Onde fica? Localização relativa', descricao: 'Pontos cardeais e colaterais, rosa dos ventos e planta do bairro.', perguntas: ['s13','s14','s15','s16','s17','s18','s19','s20','s21','s24','s22','s23'], turmas: ['7.º A', '7.º B'] },
    { id: 'z15', titulo: 'Latitude e longitude', descricao: 'Equador, Greenwich, hemisférios e coordenadas geográficas.', perguntas: ['s25','s26','s30','s31','s32','s27','s28','s29','s35','s36','s33','s34'], turmas: ['7.º A', '7.º B'] },
    { id: 'z16', titulo: 'Revisão 7.º ano: escalas e localização', descricao: 'Um pouco de tudo, para rever antes da questão-aula.', perguntas: ['s02','s05','s06','s08','s13','s15','s18','s21','s25','s27','s29','s35'], turmas: ['7.º A', '7.º B'] },
    { id: 'z23', titulo: 'O que é a paisagem?', descricao: '1.º período: elementos naturais e humanos, planos de observação.', perguntas: ['s37','s38','s39','s40','s41','s42','s43','s44','s45'], turmas: ['7.º A', '7.º B'] },
    { id: 'z24', titulo: 'Mapas, plantas e globos', descricao: '1.º período: formas de representar a Terra; freguesia, município e distrito.', perguntas: ['s46','s47','s48','s50','s49','s52','s51','s53','s54'], turmas: ['7.º A', '7.º B'] },
    { id: 'z25', titulo: 'Estado do tempo e clima', descricao: '2.º período: tempo ou clima, temperatura e precipitação, gráficos de Lisboa.', perguntas: ['s55','s56','s57','s58','s59','s60','s61','s62','s63'], turmas: ['7.º A', '7.º B'] },
    { id: 'z26', titulo: 'Zonas climáticas e biomas', descricao: '2.º período: zona quente, temperada e fria; floresta, savana, deserto e tundra.', perguntas: ['s64','s65','s66','s67','s68','s69','s70','s71','s72','s73','s74'], turmas: ['7.º A', '7.º B'] },
    { id: 'z27', titulo: 'Formas de relevo', descricao: '2.º e 3.º períodos: montanha, planície, planalto, vale, altitude e grandes montanhas.', perguntas: ['s75','s76','s78','s77','s79','s80','s81','s82','s83','s84'], turmas: ['7.º A', '7.º B'] },
    { id: 'z28', titulo: 'Os rios', descricao: '3.º período: nascente, afluente, foz, caudal, o Tejo e o Nilo.', perguntas: ['s85','s86','s87','s88','s89','s90','s91','s92','s93'], turmas: ['7.º A', '7.º B'] },
    { id: 'z29', titulo: 'O litoral', descricao: '3.º período: praia, arriba, cabo, baía, ilha e estuário.', perguntas: ['s94','s95','s96','s97','s98','s99','s100','s101','s102'], turmas: ['7.º A', '7.º B'] },
    { id: 'z30', titulo: 'Revisão 7.º ano: meio natural', descricao: 'Um pouco de tudo: clima, biomas, relevo, rios e litoral.', perguntas: ['s55','s57','s64','s67','s69','s75','s78','s85','s86','s88','s95','s97'], turmas: ['7.º A', '7.º B'] }
  ];
  Q.forEach(function (q) { q.turmas = q.turmas || ['8.º A', '8.º B']; q.base = true; });
  /* No banco a opção certa está escrita em primeiro lugar; aqui roda-se para
     que a posição da resposta certa varie mesmo sem baralhar na aula. */
  P.forEach(function (p, i) {
    p.base = true;
    if (p.opcoes && p.correta === 0) { var n = p.opcoes.length, k = (i * 3 + 1) % n, o = p.opcoes.slice(); p.opcoes = o.map(function (_, j) { return o[(j - k + n) % n]; }); p.correta = k; }
  });
  window.BANCO = { perguntas: P, quizzes: Q };
})();
