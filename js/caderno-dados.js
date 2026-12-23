/* =====================================================================
   APONTAMENTOS DE CADERNO do 8.º ano: a matéria que os alunos passam do
   quadro, pela ordem do índice do manual (texto original). Sem sumários,
   por decisão do Nuno (23/12/2026).
   Cada parte: { id, p: páginas do manual, t: título, b: [blocos] }
   Blocos:  ['d', termo, definição]      ['l', título, [itens]]   ['n', título, [passos numerados]]
            ['f', fórmula]               ['e', exemplo]
            ['p', frase]                 ['q', [cabeçalho], [[linha], …]]  quadro
            ['g', figura]                (figuras em js/caderno.js)
   Regra: cerca de 60 palavras por parte, no máximo 75 (copiam devagar).
   As definições batem certo com as da avaliação (pasta avaliacao/).
   ===================================================================== */
var CADERNO = [
{ ano: 8, tema: 'Tema 1', nome: 'População e povoamento', sub: [
  { n: 1, nome: 'População', partes: [
    { id: 'pop-evolucao', p: '10–11', t: 'A evolução da população', b: [
      ['p', 'Hoje somos mais de 8 mil milhões de pessoas no mundo.'],
      ['l', 'Como cresceu a população', ['**Até 1750:** cresceu devagar. Nascia muita gente, mas também morria muita.', '**A partir de 1750:** começou a crescer mais.', '**Depois de 1950:** cresceu muito depressa.', '**Hoje:** continua a crescer, mas mais devagar.']],
      ['l', 'Porque começou a morrer menos gente?', ['Melhor alimentação.', 'Mais higiene.', 'Vacinas e medicamentos.']]] },
    { id: 'pop-demografia', p: '12–13', t: 'Demografia', b: [
      ['d', 'Demografia', 'ciência que estuda a população.'],
      ['d', 'População absoluta', 'número total de habitantes de um território.'],
      ['e', 'Portugal, em 2021: 10,3 milhões de habitantes.'],
      ['d', 'Censo', 'contagem de toda a população, de 10 em 10 anos.'],
      ['d', 'Natalidade (N)', 'número de nascimentos num ano.'],
      ['d', 'Mortalidade (M)', 'número de óbitos (mortes) num ano.']] },
    { id: 'pop-natural', p: '12–13', t: 'Crescimento natural', b: [
      ['d', 'Crescimento natural (CN)', 'diferença entre os nascimentos e as mortes.'],
      ['f', 'CN = N − M'],
      ['q', ['Se…', 'o CN é…'], [['nascem mais do que morrem', 'positivo'], ['morrem mais do que nascem', 'negativo'], ['são iguais', 'nulo (zero)']]],
      ['e', 'nasceram 100 000 e morreram 80 000. CN = 100 000 − 80 000 = 20 000']] },
    { id: 'pop-taxas', p: '12–13', t: 'Taxas demográficas', b: [
      ['p', 'As taxas servem para comparar países de tamanhos diferentes. Escrevem-se em ‰ (por mil).'],
      ['d', 'Taxa de natalidade (TN)', 'nascimentos por cada 1000 habitantes, num ano.'],
      ['f', 'TN = nascimentos ÷ população total × 1000'],
      ['d', 'Taxa de mortalidade (TM)', 'mortes por cada 1000 habitantes, num ano.'],
      ['f', 'TM = mortes ÷ população total × 1000'],
      ['d', 'Taxa de crescimento natural (TCN)', 'diferença entre as duas taxas.'],
      ['f', 'TCN = TN − TM'],
      ['e', 'TN = 10‰ e TM = 12‰. TCN = −2‰']] },
    { id: 'pop-natalidade', p: '14–17', t: 'Natalidade no mundo', b: [
      ['d', 'Índice sintético de fecundidade', 'número médio de filhos por mulher.'],
      ['p', 'Para haver renovação de gerações são precisos 2,1 filhos por mulher.'],
      ['q', ['Natalidade alta', 'Natalidade baixa'], [['Países em desenvolvimento, sobretudo em África', 'Países desenvolvidos, como Portugal'], ['Há pouco planeamento familiar', 'Usam-se contracetivos'], ['As mulheres têm filhos mais cedo', 'As mulheres estudam, trabalham e têm filhos mais tarde']]]] },
    { id: 'pop-mortalidade', p: '14–19', t: 'Mortalidade no mundo', b: [
      ['d', 'Taxa de mortalidade infantil', 'crianças que morrem antes de fazer 1 ano, por cada 1000 nascimentos.'],
      ['d', 'Esperança de vida à nascença', 'número de anos que, em média, se espera que uma pessoa viva.'],
      ['l', 'As pessoas morrem mais cedo onde há:', ['Fome e falta de água potável.', 'Poucos médicos e poucas vacinas.', 'Guerra.']],
      ['p', 'Na Europa a taxa de mortalidade também é alta, porque há muitos idosos.']] },
    { id: 'pop-etaria', p: '22–23', t: 'A estrutura etária e a pirâmide etária', b: [
      ['d', 'Estrutura etária', 'divisão da população por idades e por sexo.'],
      ['q', ['Grupo', 'Idade'], [['Jovens', '0 aos 14 anos'], ['Adultos', '15 aos 64 anos'], ['Idosos', '65 anos ou mais']]],
      ['d', 'Pirâmide etária', 'gráfico que mostra a população por idade e por sexo.'],
      ['l', 'Como se lê', ['**Base:** os mais novos. **Topo:** os mais velhos.', '**Esquerda:** homens. **Direita:** mulheres.']]] },
    { id: 'pop-piramides', p: '24–25', t: 'A estrutura etária no mundo', b: [
      ['g', 'piramides'],
      ['q', ['População jovem', 'População envelhecida'], [['Base larga: nascem muitas crianças', 'Base estreita: nascem poucas crianças'], ['Topo estreito: há poucos idosos', 'Topo largo: há muitos idosos'], ['Exemplo: Níger', 'Exemplo: Portugal']]],
      ['d', 'Classe oca', 'barra mais curta do que as barras acima e abaixo dela. Pode ser por causa de uma guerra ou da emigração.']] },
    { id: 'pop-politicas', p: '28–29', t: 'Problemas e políticas demográficas', b: [
      ['d', 'Política demográfica', 'medidas do governo para mudar o número de nascimentos.'],
      ['q', ['', 'População muito jovem', 'População envelhecida'], [['Problema', 'Faltam escolas, alimentos e emprego', 'Faltam trabalhadores e gasta-se mais em saúde e reformas'], ['Política', '**Antinatalista:** ter menos filhos', '**Natalista:** ter mais filhos'], ['Medidas', 'Planeamento familiar', 'Abonos, creches e licenças para os pais']]]] },
    { id: 'pop-portugal', p: '30–31', t: 'Os problemas demográficos de Portugal', b: [
      ['p', 'Portugal tem uma população envelhecida.'],
      ['l', 'Problemas', ['Nascem poucas crianças.', 'Há cada vez mais idosos.', 'O interior perde população.']],
      ['l', 'Soluções', ['Creches gratuitas e mais apoio às famílias.', 'Emprego e casas para os jovens.', 'Receber bem os imigrantes.']]] }
  ] },
  { n: 2, nome: 'Mobilidade', partes: [
    { id: 'mob-movimentos', p: '36–39', t: 'Os movimentos populacionais', b: [
      ['d', 'Migração', 'mudança de pessoas para viver noutro lugar.'],
      ['d', 'Emigração', 'saída de pessoas de um país para viver noutro.'],
      ['d', 'Imigração', 'entrada de pessoas num país para lá viver.'],
      ['e', 'a Ana saiu de Portugal para viver em França. Para Portugal é emigrante. Para França é imigrante.'],
      ['d', 'Movimento pendular', 'viagem diária entre a casa e o trabalho ou a escola.']] },
    { id: 'mob-tipos', p: '38–39', t: 'Tipos de migração', b: [
      ['q', ['Quanto…', 'Tipos'], [['ao espaço', '**Interna:** dentro do país. **Externa:** para outro país.'], ['ao tempo', '**Temporária:** por algum tempo. **Definitiva:** para sempre.'], ['à vontade', '**Voluntária:** a pessoa escolhe. **Forçada:** é obrigada a fugir.']]],
      ['d', 'Êxodo rural', 'saída de muitas pessoas do campo para a cidade.'],
      ['d', 'Refugiado', 'pessoa que foge do seu país para salvar a vida.']] },
    { id: 'mob-saldo', p: '38–39', t: 'Saldo migratório e crescimento efetivo', b: [
      ['d', 'Saldo migratório (SM)', 'diferença entre os imigrantes (I) e os emigrantes (E).'],
      ['f', 'SM = I − E'],
      ['e', 'entraram 50 000 e saíram 20 000. SM = 50 000 − 20 000 = 30 000'],
      ['d', 'Crescimento efetivo (CE)', 'variação total da população.'],
      ['f', 'CE = CN + SM'],
      ['e', 'CN = 20 000 e SM = 30 000. CE = 20 000 + 30 000 = 50 000']] },
    { id: 'mob-fluxos', p: '37 e 40–43', t: 'Os principais fluxos migratórios no mundo', b: [
      ['d', 'Fluxo migratório', 'deslocação de muitas pessoas de um lugar para outro.'],
      ['l', 'Causas das migrações', ['**Económicas:** emprego e melhores salários.', '**Políticas:** guerras e perseguições.', '**Naturais:** secas, cheias e sismos.']],
      ['l', 'Principais fluxos', ['Da América Latina para os Estados Unidos.', 'De África e da Ásia para a Europa.', 'Do Sul da Ásia para os países do Golfo Pérsico.']]] },
    { id: 'mob-portugal', p: '40–43', t: 'As migrações em Portugal', b: [
      ['l', 'Anos 60 do século XX', ['Muitos portugueses emigraram, sobretudo para França e para a Alemanha.', 'Fugiam da pobreza, da ditadura e da guerra colonial.']],
      ['l', 'Hoje', ['Chegam mais pessoas do que as que saem.', 'Os imigrantes vêm sobretudo do Brasil, dos PALOP e do Sul da Ásia.', 'Ainda saem muitos jovens, à procura de melhores salários.']]] },
    { id: 'mob-consequencias', p: '44–45', t: 'Consequências das migrações', b: [
      ['q', ['', 'País de onde saem', 'País para onde vão'], [['Vantagens', 'Menos desemprego. Os emigrantes enviam dinheiro à família.', 'Mais trabalhadores. Mais nascimentos. Novas culturas.'], ['Problemas', 'Saem os mais jovens. A população envelhece.', 'Falta de casas. Racismo e exploração no trabalho.']]]] }
  ] },
  { n: 3, nome: 'Diversidade cultural', partes: [
    { id: 'div-cultura', p: '50–51', t: 'A diversidade cultural no mundo', b: [
      ['d', 'Cultura', 'modo de vida de um povo.'],
      ['l', 'O que faz parte da cultura', ['Língua e religião.', 'Comida e roupa.', 'Música, festas e tradições.']],
      ['d', 'Diversidade cultural', 'existência de muitas culturas diferentes.'],
      ['d', 'Património cultural', 'o que um povo recebeu dos antepassados e quer guardar.'],
      ['e', 'o fado e o Mosteiro dos Jerónimos.']] },
    { id: 'div-globalizacao', p: '52–53', t: 'Cultura e globalização', b: [
      ['d', 'Globalização', 'ligação cada vez maior entre os países do mundo.'],
      ['q', ['Vantagem', 'Desvantagem'], [['Conhecemos músicas, comidas e línguas de outros países', 'As culturas ficam mais parecidas e perdem-se tradições']]],
      ['d', 'Espaço lusófono', 'conjunto dos países e regiões onde se fala português.'],
      ['d', 'PALOP', 'países africanos de língua oficial portuguesa, como Angola, Cabo Verde e Moçambique.']] },
    { id: 'div-convivencia', p: '54–55', t: 'Convivência entre diferentes culturas', b: [
      ['d', 'Multiculturalidade', 'várias culturas vivem no mesmo lugar.'],
      ['d', 'Interculturalidade', 'as culturas convivem, respeitam-se e aprendem umas com as outras.'],
      ['d', 'Racismo', 'tratar mal alguém por causa da cor da pele ou da origem.'],
      ['d', 'Xenofobia', 'medo ou ódio de pessoas de outros países.'],
      ['l', 'Para convivermos bem', ['Respeitar todas as pessoas.', 'Conversar e ter curiosidade.', 'Não ficar calado perante o racismo.']]] }
  ] },
  { n: 4, nome: 'Áreas de fixação humana', partes: [
    { id: 'fix-distribuicao', p: '58–59', t: 'A distribuição da população no mundo', b: [
      ['p', 'A população está mal distribuída: há lugares com muita gente e lugares quase vazios.'],
      ['d', 'Densidade populacional', 'número de habitantes por km².'],
      ['f', 'Densidade = população total ÷ área (km²)'],
      ['l', 'Onde vive mais gente (focos populacionais)', ['Ásia Oriental (China e Japão).', 'Sul da Ásia (Índia).', 'Europa Ocidental e Central.']],
      ['d', 'Vazio humano', 'área com muito pouca gente ou sem ninguém.']] },
    { id: 'fix-repulsivas', p: '60–61', t: 'Áreas repulsivas', b: [
      ['d', 'Área repulsiva', 'lugar que afasta as pessoas.'],
      ['q', ['Lugar', 'Porque é difícil viver lá'], [['Deserto do Sara', 'Muito calor e falta de água'], ['Antártida', 'Muito frio e gelo'], ['Himalaias', 'Montanhas muito altas'], ['Amazónia', 'Floresta muito densa']]],
      ['p', 'As guerras, a pobreza e a falta de emprego também afastam as pessoas.']] },
    { id: 'fix-atrativas', p: '62–65', t: 'Áreas atrativas', b: [
      ['d', 'Área atrativa', 'lugar que atrai as pessoas.'],
      ['q', ['Fatores naturais', 'Fatores humanos'], [['Clima ameno', 'Emprego'], ['Terrenos planos', 'Escolas e hospitais'], ['Solo fértil', 'Transportes'], ['Água e mar perto', 'Paz e segurança']]]] },
    { id: 'fix-portugal', p: '62–65', t: 'A distribuição da população em Portugal', b: [
      ['q', ['Litoral', 'Interior'], [['Muita população', 'Pouca população'], ['Mais emprego, serviços e transportes', 'Menos emprego e menos serviços'], ['Mais jovens', 'Mais idosos']]],
      ['d', 'Litoralização', 'concentração da população junto ao mar.'],
      ['d', 'Bipolarização', 'concentração da população em duas grandes áreas: Lisboa e Porto.'],
      ['d', 'Despovoamento', 'perda de população de um lugar.']] },
    { id: 'fix-rural-urbano', p: '66–69', t: 'Espaço rural e espaço urbano', b: [
      ['q', ['Espaço rural (campo)', 'Espaço urbano (cidade)'], [['Poucos habitantes', 'Muitos habitantes'], ['Casas baixas e campos', 'Prédios e muitas ruas'], ['Mais agricultura', 'Mais comércio e serviços'], ['Poucos transportes', 'Muitos transportes']]],
      ['e', 'Alcântara é um espaço urbano.']] },
    { id: 'fix-urbanizacao', p: '66–69', t: 'As maiores cidades e a urbanização', b: [
      ['d', 'Urbanização', 'aumento da população que vive em cidades.'],
      ['p', 'Mais de metade da população mundial vive em cidades.'],
      ['e', 'Tóquio, Deli e São Paulo são cidades muito grandes.'],
      ['d', 'Taxa de urbanização', 'percentagem da população que vive em cidades.'],
      ['f', 'Taxa de urbanização = população urbana ÷ população total × 100'],
      ['e', 'num país com 10 milhões de pessoas, 6 milhões vivem em cidades. 6 ÷ 10 × 100 = 60%']] },
    { id: 'fix-aml', p: '68–69', t: 'A cidade cresce: subúrbios e áreas metropolitanas', b: [
      ['d', 'Suburbanização', 'crescimento da cidade para os concelhos à sua volta.'],
      ['p', 'Muitas famílias vão viver para os subúrbios porque as casas são mais baratas.'],
      ['d', 'Área metropolitana', 'uma grande cidade e os concelhos ligados a ela.'],
      ['e', 'a Área Metropolitana de Lisboa tem 18 concelhos, como Amadora, Sintra e Almada.'],
      ['d', 'Conurbação', 'cidades que cresceram até se juntarem.']] },
    { id: 'fix-plantas', p: '70–73', t: 'Organização das cidades: a planta', b: [
      ['g', 'plantas'],
      ['d', 'Planta irregular', 'ruas estreitas e curvas, sem plano. Exemplo: Alfama.'],
      ['d', 'Planta ortogonal', 'ruas direitas que se cruzam, como uma grelha. Exemplo: Baixa de Lisboa.'],
      ['d', 'Planta radioconcêntrica', 'ruas que saem do centro e ruas em círculo. Exemplo: Moscovo.']] },
    { id: 'fix-funcoes', p: '70–73', t: 'Organização das cidades: as funções urbanas', b: [
      ['q', ['Função', 'Para que serve', 'Exemplo'], [['Residencial', 'Morar', 'Casalinho da Ajuda'], ['Comercial e de serviços', 'Comprar e tratar de assuntos', 'Baixa'], ['Industrial', 'Fabricar', 'Fábricas'], ['Portuária', 'Carregar navios', 'Porto de Alcântara'], ['Lazer', 'Passear e descansar', 'Jardins']]],
      ['d', 'Planta funcional', 'mapa que mostra para que serve cada área da cidade.'],
      ['p', 'No centro, o solo é mais caro. Na periferia, há mais espaço e é mais barato.']] },
    { id: 'fix-problemas', p: '76–77', t: 'Os problemas urbanos', b: [
      ['d', 'Qualidade de vida', 'condições que as pessoas têm para viver bem.'],
      ['l', 'Problemas urbanos', ['**Ambiente:** poluição do ar, ruído, lixo e poucos jardins.', '**Transportes:** trânsito e autocarros cheios.', '**Habitação:** casas caras e prédios em mau estado.', '**Pessoas:** pobreza, solidão e insegurança.']]] },
    { id: 'fix-solucoes', p: '78–79', t: 'Problemas e soluções para os espaços urbanos', b: [
      ['q', ['Problema', 'Solução'], [['Trânsito e poluição', 'Mais transportes públicos e ciclovias'], ['Lixo nas ruas', 'Mais ecopontos e mais recolha'], ['Falta de jardins', 'Criar parques e plantar árvores'], ['Casas caras', 'Construir casas a preços baixos'], ['Prédios em ruínas', 'Recuperar os edifícios antigos'], ['Solidão', 'Centros de dia e apoio em casa']]]] }
  ] }
] },
{ ano: 8, tema: 'Tema 2', nome: 'Atividades económicas', sub: [
  { n: 1, nome: 'Recursos, processos de produção e sustentabilidade', partes: [
    { id: 'rec-naturais', p: '88–91', t: 'Os recursos naturais', b: [
      ['d', 'Recurso natural', 'o que a natureza dá e as pessoas usam.'],
      ['q', ['Recurso renovável', 'Recurso não renovável'], [['Renova-se e não se esgota, se for bem usado', 'Pode acabar, porque demora milhões de anos a formar-se'], ['Sol, vento, água', 'Petróleo, carvão, gás natural, minerais']]],
      ['d', 'Matéria-prima', 'material usado para fazer um produto.'],
      ['e', 'o algodão da camisola.'],
      ['d', 'Fonte de energia', 'recurso usado para produzir energia.'],
      ['e', 'o vento.']] },
    { id: 'rec-consumo', p: '92–93', t: 'Consumo sustentável: como concretizar?', b: [
      ['d', 'Consumo sustentável', 'usar só o necessário, para não faltar às pessoas do futuro.'],
      ['l', 'A regra dos 3 R', ['**Reduzir:** comprar e gastar menos.', '**Reutilizar:** usar outra vez.', '**Reciclar:** separar o lixo para fazer produtos novos.']],
      ['l', 'O que posso fazer', ['Apagar as luzes.', 'Fechar a torneira.', 'Levar um saco de pano às compras.', 'Andar a pé ou de transportes públicos.']]] },
    { id: 'rec-setores', p: '94–95', t: 'Os setores de atividade', b: [
      ['q', ['Setor', 'O que faz', 'Exemplos'], [['Primário', 'Retira recursos da natureza', 'Agricultura, pesca'], ['Secundário', 'Transforma matérias-primas em produtos', 'Fábricas, construção'], ['Terciário', 'Vende e presta serviços', 'Comércio, saúde, escolas']]],
      ['p', 'Em Portugal, a maior parte das pessoas trabalha no setor terciário.']] },
    { id: 'rec-ativa', p: '94–95', t: 'População ativa e inativa', b: [
      ['d', 'População ativa', 'pessoas que trabalham ou procuram trabalho.'],
      ['d', 'População inativa', 'pessoas que não trabalham nem procuram trabalho.'],
      ['e', 'estudantes e reformados.'],
      ['d', 'Desempregado', 'pessoa que não tem trabalho, mas procura. Faz parte da população ativa.']] }
  ] },
  { n: 2, nome: 'Setor primário', partes: [
    { id: 'min-extracao', p: '98–101', t: 'A extração mineira', b: [
      ['d', 'Indústria extrativa', 'retira minerais e rochas da Terra.'],
      ['d', 'Mina', 'lugar de onde se tiram minerais.'],
      ['d', 'Pedreira', 'lugar de onde se tira pedra.'],
      ['q', ['Recurso', 'Para que serve'], [['Cobre', 'Fios elétricos'], ['Ferro', 'Carros e pontes'], ['Mármore', 'Casas e estátuas'], ['Petróleo', 'Combustíveis e plásticos']]],
      ['e', 'em Portugal há cobre em Neves-Corvo e mármore em Estremoz (Alentejo).']] },
    { id: 'min-sustentavel', p: '102–103', t: 'Sustentabilidade da extração mineira', b: [
      ['q', ['Problemas', 'Soluções'], [['Polui a água e o solo', 'Tratar as águas e os resíduos'], ['Estraga a paisagem', 'Plantar árvores quando a mina fecha'], ['Faz poeira e ruído', 'Afastar as minas das casas'], ['Os minerais acabam', 'Reciclar os metais']]],
      ['p', 'As minas também têm vantagens: criam emprego e dão matérias-primas à indústria.']] },
    { id: 'min-petroleo', p: '104–105', t: 'A produção e o consumo de petróleo e gás natural', b: [
      ['p', 'O petróleo e o gás natural são recursos não renováveis.'],
      ['l', 'Produzem muito', ['Estados Unidos, Arábia Saudita e Rússia.']],
      ['l', 'Consomem muito', ['Estados Unidos, China e Europa.']],
      ['l', 'Problemas', ['Vão acabar.', 'Poluem o ar e aquecem o planeta.', 'Causam guerras e subidas de preços.']],
      ['p', '**Solução:** usar energias renováveis, como o sol e o vento.']] },
    { id: 'agr-fatores', p: '106–109', t: 'A agricultura', b: [
      ['d', 'Agricultura', 'cultivo da terra para produzir alimentos e matérias-primas.'],
      ['q', ['Fatores naturais', 'Fatores humanos'], [['Clima', 'Máquinas e tecnologia'], ['Relevo', 'Trabalhadores'], ['Solo', 'Dinheiro'], ['Água', 'Clientes que compram']]],
      ['p', 'Nos terrenos planos é mais fácil usar máquinas.']] },
    { id: 'agr-tipos', p: '112–113', t: 'Tipos de agricultura: intensiva e extensiva', b: [
      ['q', ['Agricultura intensiva', 'Agricultura extensiva'], [['O solo é usado todo o ano', 'O solo descansa (pousio)'], ['Muita rega e muitos adubos', 'Pouca rega e poucos adubos'], ['Produz muito por hectare', 'Produz pouco por hectare'], ['Exemplo: estufa de tomate', 'Exemplo: trigo no Alentejo']]],
      ['d', 'Pousio', 'tempo em que o solo fica a descansar.']] },
    { id: 'agr-culturas', p: '112–113', t: 'Tipos de agricultura: culturas e rega', b: [
      ['g', 'campos'],
      ['d', 'Monocultura', 'uma só cultura no terreno.'],
      ['d', 'Policultura', 'várias culturas no mesmo terreno.'],
      ['d', 'Regadio', 'culturas que precisam de rega. Exemplo: arroz.'],
      ['d', 'Sequeiro', 'culturas que vivem só com a água da chuva. Exemplo: trigo.']] },
    { id: 'agr-mundo', p: '110–115', t: 'A agricultura no mundo', b: [
      ['q', ['Agricultura tradicional', 'Agricultura moderna'], [['Para comer (subsistência)', 'Para vender (mercado)'], ['Trabalho à mão ou com animais', 'Máquinas e tecnologia'], ['Muitos agricultores', 'Poucos agricultores'], ['Produz pouco', 'Produz muito'], ['Mais comum nos países em desenvolvimento', 'Mais comum nos países desenvolvidos']]]] },
    { id: 'agr-portugal', p: '114–115', t: 'A agricultura em Portugal', b: [
      ['q', ['Região', 'O que se produz'], [['Minho', 'Milho e vinho verde, em campos pequenos'], ['Douro', 'Vinha, em socalcos'], ['Ribatejo', 'Arroz e tomate'], ['Alentejo', 'Trigo e azeite, em campos grandes'], ['Algarve', 'Laranjas'], ['Açores', 'Pastagens para as vacas'], ['Madeira', 'Bananas']]]] },
    { id: 'agr-impactes', p: '116–119', t: 'Impactes negativos da agricultura', b: [
      ['l', 'A agricultura pode prejudicar o ambiente', ['Os adubos e os pesticidas poluem o solo e a água.', 'Os pesticidas matam outros animais, como as abelhas.', 'A rega gasta muita água.', 'O solo fica cansado e pobre.', 'Cortam-se florestas para fazer campos.']],
      ['d', 'Pesticida', 'produto químico que mata as pragas das plantas.']] },
    { id: 'agr-sustentavel', p: '120–121', t: 'Sustentabilidade da agricultura', b: [
      ['d', 'Agricultura biológica', 'agricultura sem adubos nem pesticidas químicos.'],
      ['q', ['Vantagens', 'Desvantagens'], [['Protege o solo, a água e a saúde', 'Produz menos e é mais cara']]],
      ['l', 'Outras soluções', ['Rega gota a gota.', 'Mudar a cultura de ano para ano.', 'Comprar produtos da região e da época.', 'Não desperdiçar comida.']]] },
    { id: 'gado-criacao', p: '122–125', t: 'A criação de gado', b: [
      ['d', 'Pecuária', 'criação de animais para produzir carne, leite, ovos, lã e pele.'],
      ['q', ['Pecuária intensiva', 'Pecuária extensiva'], [['Muitos animais em pouco espaço', 'Poucos animais em muito espaço'], ['Vivem em estábulos ou pavilhões', 'Andam ao ar livre, em pastagens'], ['Comem ração', 'Comem erva'], ['Produz muito e depressa', 'Produz menos, com mais qualidade']]]] },
    { id: 'gado-sustentavel', p: '126–127', t: 'Sustentabilidade da criação de gado', b: [
      ['q', ['Problemas', 'Soluções'], [['As vacas libertam gases que aquecem o planeta', 'Comer menos carne'], ['Os dejetos poluem a água', 'Tratar os dejetos'], ['Cortam-se florestas para fazer pastagens', 'Proteger as florestas'], ['Animais fechados e doentes', 'Dar mais espaço aos animais']]]] },
    { id: 'silv-floresta', p: '128–131', t: 'A silvicultura', b: [
      ['d', 'Silvicultura', 'cultivo e exploração da floresta.'],
      ['q', ['Árvore', 'Produto'], [['Sobreiro', 'Cortiça'], ['Eucalipto', 'Papel'], ['Pinheiro-bravo', 'Madeira e resina']]],
      ['l', 'A floresta é importante porque', ['Limpa o ar e dá oxigénio.', 'Protege o solo.', 'Abriga muitos animais.']],
      ['d', 'Montado', 'floresta de sobreiros ou azinheiras, com pastagem. É comum no Alentejo.']] },
    { id: 'silv-sustentavel', p: '132–133', t: 'Sustentabilidade da silvicultura', b: [
      ['d', 'Desflorestação', 'corte ou destruição de grandes áreas de floresta.'],
      ['l', 'Problemas da floresta', ['Incêndios.', 'Corte de árvores a mais.', 'Plantar só uma espécie, como o eucalipto.']],
      ['l', 'Soluções', ['Limpar as matas e vigiar no verão.', 'Plantar árvores novas, de várias espécies.', 'Reciclar o papel.']]] },
    { id: 'pes-tipos', p: '136–137', t: 'A pesca', b: [
      ['d', 'Pesca', 'captura de peixe, marisco e outros animais da água.'],
      ['q', ['Tipo', 'Barcos', 'Tempo no mar'], [['Local', 'Pequenos, perto da costa', 'Voltam no mesmo dia'], ['Costeira', 'Médios', 'Alguns dias'], ['Do alto', 'Grandes', 'Algumas semanas'], ['Longínqua', 'Muito grandes, em mares distantes', 'Meses']]]] },
    { id: 'pes-fatores', p: '138–139', t: 'Fatores que influenciam a pesca', b: [
      ['p', 'Há mais peixe onde há mais alimento.'],
      ['d', 'Plataforma continental', 'fundo do mar junto à costa, pouco profundo. Tem luz e muito alimento.'],
      ['d', 'Corrente marítima', 'grande quantidade de água que se desloca no mar. As correntes frias têm mais peixe.'],
      ['d', 'Upwelling', 'subida de água fria do fundo do mar, que traz alimento para os peixes. Acontece na costa portuguesa, no verão.']] },
    { id: 'pes-mundo', p: '140–141', t: 'Pesca no mundo e em Portugal', b: [
      ['p', '**Países que pescam muito:** China, Indonésia, Índia e Peru.'],
      ['d', 'Zona Económica Exclusiva (ZEE)', 'área do mar, até 200 milhas da costa, onde o país gere os recursos.'],
      ['l', 'Em Portugal', ['A ZEE é muito grande, por causa dos Açores e da Madeira.', '**Peixes:** sardinha, carapau e cavala.', '**Portos de pesca:** Matosinhos, Peniche, Sesimbra e Olhão.']]] },
    { id: 'pes-impactes', p: '142–143', t: 'Os impactes da pesca', b: [
      ['d', 'Sobrepesca', 'pescar mais peixe do que aquele que nasce.'],
      ['l', 'Outros problemas', ['As redes de arrasto destroem o fundo do mar.', 'Pescam-se peixes pequenos e outros animais, como os golfinhos.', 'As redes perdidas e o plástico poluem o mar.']],
      ['p', '**Consequência:** há menos peixe e menos trabalho para os pescadores.']] },
    { id: 'pes-sustentavel', p: '144–145', t: 'Sustentabilidade da pesca', b: [
      ['d', 'Defeso', 'tempo em que é proibido pescar uma espécie, para ela se reproduzir.'],
      ['d', 'Quota de pesca', 'quantidade máxima de peixe que se pode pescar.'],
      ['d', 'Aquacultura', 'criação de peixe e marisco em tanques ou jaulas.'],
      ['l', 'Outras medidas', ['Não pescar peixe pequeno.', 'Usar redes com malha larga.', 'Criar áreas marinhas protegidas.']]] }
  ] },
  { n: 3, nome: 'Setor secundário', partes: [
    { id: 'ind-transformadora', p: '152–155', t: 'A indústria transformadora', b: [
      ['d', 'Indústria transformadora', 'transforma matérias-primas em produtos.'],
      ['f', 'Matéria-prima → Fábrica → Produto'],
      ['e', 'algodão → fábrica de roupa → camisola'],
      ['q', ['Indústria pesada', 'Indústria ligeira'], [['Fábricas grandes, muita energia', 'Fábricas mais pequenas, menos energia'], ['Aço, cimento, navios', 'Roupa, calçado, alimentos']]]] },
    { id: 'ind-localizacao', p: '156–157', t: 'Onde localizar uma determinada indústria?', b: [
      ['d', 'Fatores de localização industrial', 'razões para escolher o lugar de uma fábrica.'],
      ['q', ['Fator', 'Exemplo'], [['Matéria-prima', 'Fábrica de papel perto da floresta'], ['Mão de obra', 'Muitas pessoas para trabalhar'], ['Transportes', 'Perto da autoestrada e do porto'], ['Mercado', 'Perto dos clientes'], ['Energia', 'Eletricidade suficiente'], ['Terreno', 'Plano, grande e barato']]]] },
    { id: 'ind-mundo', p: '158–159', t: 'Indústria transformadora no mundo', b: [
      ['p', '**Grandes países industriais:** China, Estados Unidos, Japão e Alemanha.'],
      ['d', 'País emergente', 'país que cresce depressa e tem cada vez mais indústria. Exemplos: China, Índia e Brasil.'],
      ['d', 'Deslocalização industrial', 'mudar uma fábrica para um país onde os salários são mais baixos.'],
      ['d', 'Empresa transnacional', 'empresa que tem fábricas ou lojas em vários países.']] },
    { id: 'ind-portugal', p: '158–159', t: 'Indústria transformadora em Portugal', b: [
      ['p', 'A indústria portuguesa concentra-se no litoral, entre Braga e Setúbal.'],
      ['l', 'Porquê no litoral?', ['Há mais trabalhadores e mais clientes.', 'Há portos, autoestradas e aeroportos.']],
      ['q', ['Região', 'Indústria'], [['Norte', 'Roupa e calçado'], ['Aveiro', 'Cerâmica e metal'], ['Setúbal', 'Automóveis (Palmela)']]]] },
    { id: 'ind-impactes', p: '160–161', t: 'Os impactes da indústria transformadora', b: [
      ['q', ['Impactes positivos', 'Impactes negativos'], [['Cria emprego', 'Polui o ar, a água e o solo'], ['Traz riqueza à região', 'Gasta muita água e energia'], ['Atrai pessoas e comércio', 'Produz muito lixo'], ['Produz o que usamos todos os dias', 'Faz ruído']]]] },
    { id: 'ind-sustentavel', p: '162–163', t: 'Sustentabilidade da indústria transformadora', b: [
      ['q', ['Problema', 'Solução'], [['Fumo', 'Filtros nas chaminés'], ['Águas sujas', 'Estações de tratamento'], ['Lixo', 'Reciclar e reutilizar'], ['Muita energia', 'Energias renováveis'], ['Fábricas junto às casas', 'Parques industriais fora da cidade']]],
      ['p', '**Nós também ajudamos:** comprar menos, arranjar e reutilizar.']] }
  ] },
  { n: 4, nome: 'Setor terciário', partes: [
    { id: 'ter-setor', p: '166–169', t: 'O setor terciário', b: [
      ['d', 'Setor terciário', 'comércio e serviços.'],
      ['d', 'Serviço', 'trabalho feito para ajudar ou atender outras pessoas.'],
      ['q', ['Tipo de serviço', 'Exemplo'], [['Saúde', 'Hospital'], ['Educação', 'Escola'], ['Transportes', 'Carris e metro'], ['Segurança', 'Polícia e bombeiros'], ['Turismo', 'Hotel']]],
      ['p', 'Nos países desenvolvidos, é o setor onde trabalha mais gente.']] },
    { id: 'com-tipos', p: '170–173', t: 'O comércio', b: [
      ['d', 'Comércio', 'compra e venda de produtos.'],
      ['q', ['Tipo', 'O que é'], [['Interno', 'Dentro do país'], ['Externo', 'Entre países'], ['Por grosso', 'Vende grandes quantidades às lojas'], ['A retalho', 'Vende ao cliente, na loja ou na internet']]],
      ['d', 'Consumo de massas', 'compra de muitos produtos por muitas pessoas.']] },
    { id: 'com-balanca', p: '172–173', t: 'A balança comercial', b: [
      ['d', 'Importar', 'comprar produtos a outros países.'],
      ['d', 'Exportar', 'vender produtos a outros países.'],
      ['f', 'Balança comercial = exportações − importações'],
      ['q', ['Se o país…', 'a balança é…'], [['vende mais do que compra', 'positiva'], ['compra mais do que vende', 'negativa']]],
      ['e', '80 − 100 = −20 milhões de euros. A balança é negativa.']] },
    { id: 'com-sustentavel', p: '174–175', t: 'Sustentabilidade do comércio', b: [
      ['l', 'Problemas', ['Compramos coisas de que não precisamos.', 'Há muitas embalagens e muito lixo.', 'Os produtos fazem viagens longas, que poluem.', 'Alguns trabalhadores são mal pagos.']],
      ['l', 'Soluções', ['Comprar produtos locais.', 'Comprar em segunda mão.', 'Usar menos plástico.']],
      ['d', 'Comércio justo', 'comércio que paga um preço justo a quem produz.']] },
    { id: 'tur-tipos', p: '176–179', t: 'O turismo: tipos', b: [
      ['d', 'Turismo', 'viajar para fora do lugar onde se vive e ficar pelo menos uma noite.'],
      ['q', ['Tipo', 'Exemplo'], [['Balnear', 'Praia no Algarve'], ['Cultural', 'Mosteiro dos Jerónimos'], ['De natureza', 'Caminhada no Gerês'], ['Religioso', 'Fátima'], ['Termal', 'Termas'], ['De negócios', 'Congresso em Lisboa']]]] },
    { id: 'tur-destinos', p: '178–179', t: 'O turismo no mundo e em Portugal', b: [
      ['l', 'Porque há cada vez mais turistas?', ['Mais férias e mais dinheiro.', 'Aviões mais rápidos e baratos.', 'Internet para escolher e reservar.']],
      ['p', '**Países com mais turistas:** França, Espanha e Estados Unidos.'],
      ['p', '**Em Portugal:** Lisboa, Algarve, Porto e Madeira.'],
      ['l', 'O que atrai turistas a Portugal', ['Sol e praia.', 'Monumentos e comida.', 'Segurança.']]] },
    { id: 'tur-impactes', p: '180–181', t: 'Os impactes do turismo', b: [
      ['q', ['Impactes positivos', 'Impactes negativos'], [['Cria emprego', 'As casas ficam mais caras'], ['Traz dinheiro', 'Os moradores têm de sair'], ['Recuperam-se prédios e monumentos', 'Há mais lixo e ruído'], ['Há mais clientes nas lojas e nos cafés', 'Os transportes ficam cheios']]],
      ['e', 'Alfama, em Lisboa.']] },
    { id: 'tur-sustentavel', p: '182–183', t: 'Sustentabilidade do turismo', b: [
      ['d', 'Turismo sustentável', 'turismo que respeita o ambiente, a cultura e os moradores.'],
      ['l', 'Um bom turista', ['Não deixa lixo.', 'Não faz barulho à noite.', 'Não estraga plantas nem monumentos.', 'Compra produtos da região.', 'Anda a pé ou de transportes públicos.']],
      ['p', '**A cidade pode:** limitar o número de turistas e de alojamentos.']] }
  ] },
  { n: 5, nome: 'Redes e meios de transportes e telecomunicações', partes: [
    { id: 'tra-modos', p: '188–191', t: 'Os modos de transporte', b: [
      ['q', ['Modo', 'Meios', 'Vantagem', 'Desvantagem'], [['Rodoviário', 'Carro, camião', 'Vai de porta a porta', 'Trânsito e poluição'], ['Ferroviário', 'Comboio, metro', 'Leva muita gente', 'Só anda nos carris'], ['Marítimo', 'Navio', 'Leva muita carga', 'É lento'], ['Aéreo', 'Avião', 'É o mais rápido', 'É caro e polui muito']]],
      ['p', 'O petróleo e o gás também viajam por tubos.']] },
    { id: 'tra-rede', p: '189', t: 'A análise de uma rede topológica', b: [
      ['d', 'Rede topológica', 'esquema simples de uma rede de transportes. Os pontos são lugares e as linhas são ligações.'],
      ['g', 'rede'],
      ['e', 'o lugar com mais ligações é o B. É o mais acessível.'],
      ['d', 'Acessibilidade', 'facilidade em chegar a um lugar.']] },
    { id: 'tra-escolha', p: '192–193', t: 'Escolha do modo de transporte mais adequado', b: [
      ['l', 'Antes de escolher, pensa', ['O que vou transportar?', 'Para onde vou?', 'Quanto tempo e quanto dinheiro tenho?']],
      ['d', 'Distância-tempo', 'tempo que se demora numa viagem.'],
      ['d', 'Distância-custo', 'dinheiro que se gasta numa viagem.'],
      ['d', 'Transporte multimodal', 'usar vários transportes na mesma viagem.'],
      ['e', 'autocarro + comboio + metro.']] },
    { id: 'tra-redes', p: '196–199', t: 'As redes de transporte no mundo e em Portugal', b: [
      ['d', 'Rede de transportes', 'conjunto de ligações entre lugares: estradas, linhas de comboio, portos e aeroportos.'],
      ['p', '**No mundo:** há mais ligações nos países desenvolvidos.'],
      ['l', 'Em Portugal', ['Há mais ligações no litoral do que no interior.', '**Portos:** Sines, Leixões, Lisboa e Setúbal.', '**Aeroportos:** Lisboa, Porto, Faro, Funchal e Ponta Delgada.']]] },
    { id: 'tra-impactes', p: '200–201', t: 'Os impactes dos transportes', b: [
      ['q', ['Impactes positivos', 'Impactes negativos'], [['Ligam pessoas e lugares', 'Poluem o ar'], ['Levam produtos a todo o lado', 'Fazem ruído'], ['Criam emprego', 'Causam trânsito e acidentes'], ['Ajudam o turismo', 'Gastam muito petróleo']]]] },
    { id: 'tra-sustentavel', p: '202–203', t: 'Sustentabilidade dos transportes', b: [
      ['d', 'Mobilidade sustentável', 'deslocarmo-nos sem prejudicar o ambiente.'],
      ['l', 'O que se pode fazer', ['Andar a pé e de bicicleta.', 'Usar autocarro, metro e comboio.', 'Partilhar o carro.', 'Usar veículos elétricos.', 'Criar ciclovias.', 'Ter passes gratuitos ou mais baratos.']]] },
    { id: 'tel-telecom', p: '204–207', t: 'As telecomunicações', b: [
      ['d', 'Telecomunicações', 'meios que enviam informação para longe.'],
      ['e', 'telemóvel, internet, rádio e televisão.'],
      ['p', 'A informação viaja por antenas, satélites e cabos no fundo do mar.'],
      ['d', 'Ciberespaço', 'espaço virtual onde comunicamos pela internet.'],
      ['p', 'O acesso à internet é desigual: nos países mais pobres há muito menos pessoas com internet.']] },
    { id: 'tel-riscos', p: '208–209', t: 'Telecomunicações: oportunidades e riscos', b: [
      ['q', ['Oportunidades', 'Riscos'], [['Falar com quem está longe', 'Notícias falsas'], ['Estudar e trabalhar em casa', 'Burlas e roubo de dados'], ['Encontrar informação depressa', 'Insultos (ciberbullying)'], ['Comprar sem sair de casa', 'Perder muito tempo ao ecrã']]],
      ['p', '**Regra:** nunca dar a palavra-passe nem a morada a desconhecidos.']] }
  ] }
] }
];
