/* =====================================================================
   INSTRUMENTOS DE AVALIAÇÃO (Área do professor): questões-aula (QA) e fichas de avaliação (FA),
   numa lista por capítulo do Caderno: uma linha por prova, com os botões à vista (turma e NEE, cada uma com a sua correção).
   Cada entrada tem 8 ficheiros em avaliacao/: <id>, <id>_CORRECAO, <id>_ADAPTADA e <id>_ADAPTADA_CORRECAO, em .pdf e .docx.
   O ano lê-se no id: GEO_7ANO_… ou GEO_8ANO_…. Com novo: 1, a linha mostra «Nova».
   cobre: os troços do Caderno que a prova cobre, cada um com a primeira e a última parte. Diz em que capítulo ela aparece;
     se cobrir vários, fica em «Juntam vários capítulos», no fim do tema. Sem cobre: a matéria do ano todo.
   junta: 1 numa QA que junta matérias que também têm QA própria: aparece depois das outras QA.
   nome: a matéria que cobre e, quando há outra igual, o que a distingue. p: páginas do manual dessa matéria.
   tem: uma frase a dizer o que lá vem, que se vê ao passar o rato pela linha.
   ===================================================================== */
var AVALIACOES = [
  { id: 'GEO_7ANO_QA01_PAISAGEM_A', tipo: 'QA', cobre: ['ter-geografia ter-mudanca'], nome: 'Paisagem: planos e tipos de paisagem', p: '10–25', tem: 'O miradouro, os planos da paisagem e fotografias do Evereste e de Lisboa.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA02_PAISAGEM_B', tipo: 'QA', cobre: ['ter-geografia ter-mudanca'], nome: 'Paisagem: as paisagens em mudança', p: '10–25', tem: 'Alcântara em 1917 e em 2010, e a paisagem à porta da escola.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA03_MAPAS_A', tipo: 'QA', cobre: ['map-formas map-perspetivas'], nome: 'Mapas: elementos e mapa mental', p: '30–47 e 54–55', tem: 'Para que serve cada mapa, globo ou planta, e o caminho desenhado de memória.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA04_MAPAS_B', tipo: 'QA', cobre: ['map-formas map-perspetivas'], nome: 'Mapas: mapa topográfico e projeções', p: '30–47 e 54–55', tem: 'As cores do mapa topográfico e as deformações dos planisférios.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA05_ESCALAS_A', tipo: 'QA', cobre: ['map-escala map-escolher'], nome: 'Escalas: cálculo de distâncias', p: '48–53', tem: 'Passar de centímetros para quilómetros e somar um caminho.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA06_ESCALAS_B', tipo: 'QA', cobre: ['map-escala map-escolher'], nome: 'Escalas: escala gráfica', p: '48–53', tem: 'A escala gráfica e uma tabela com distâncias a partir de Lisboa.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA21_DOCUMENTOS_PAISAGEM_A', tipo: 'QA', junta: 1, cobre: ['ter-geografia map-escolher'], nome: 'Paisagem, mapas e escalas: a ilha e o bairro', p: '10–55', tem: 'Fotografias, um texto, a planta de um bairro e o mapa de uma ilha.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_FA01_PAISAGEM_MAPAS_A', tipo: 'FA', cobre: ['ter-geografia map-escolher'], nome: 'Paisagem, mapas e escalas: Alcântara ontem e hoje', p: '10–55', tem: 'Alcântara ontem e hoje, a Gronelândia no mapa e o passeio da Sara.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA02_PAISAGEM_MAPAS_B', tipo: 'FA', cobre: ['ter-geografia map-escolher'], nome: 'Paisagem, mapas e escalas: a aldeia e a barragem', p: '10–55', tem: 'A aldeia que ficou debaixo de água, fotografias do Evereste e de Lisboa, e a escala gráfica.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA09_PAISAGEM_MAPAS_C', tipo: 'FA', cobre: ['ter-geografia map-escolher'], nome: 'Paisagem, mapas e escalas: o passeio à praia', p: '10–55', tem: 'Três paisagens da Península Ibérica e a Rita, que tem uma hora para chegar à praia.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_QA07_LOCALIZACAO_A', tipo: 'QA', cobre: ['loc-rosa loc-absoluta'], nome: 'Localização: rosa dos ventos e coordenadas', p: '60–69', tem: 'Completar a rosa dos ventos e escrever coordenadas.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA08_LOCALIZACAO_B', tipo: 'QA', cobre: ['loc-rosa loc-absoluta'], nome: 'Localização: relativa e absoluta', p: '60–69', tem: 'Encontrar o norte de noite, um caminho no bairro e dois aviões.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA09_CONTINENTES_UE_A', tipo: 'QA', cobre: ['loc-continentes loc-adesao'], nome: 'Continentes e União Europeia: mapas', p: '72–87', tem: 'O mapa da União Europeia e o dos oceanos.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA10_CONTINENTES_UE_B', tipo: 'QA', cobre: ['loc-continentes loc-adesao'], nome: 'Continentes e União Europeia: áreas e viagens', p: '72–87', tem: 'A área dos continentes, numa tabela, e as viagens da Ana.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA22_DOCUMENTOS_LOCALIZACAO_A', tipo: 'QA', junta: 1, cobre: ['loc-rosa loc-adesao'], nome: 'Localização, continentes e União Europeia: a viagem do navio', p: '60–87', tem: 'A viagem de um navio e países para reconhecer pelo contorno.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_FA03_LOCALIZACAO_CONTINENTES_A', tipo: 'FA', cobre: ['loc-rosa loc-adesao'], nome: 'Localização, continentes e União Europeia: a aldeia do interior', p: '60–87', tem: 'Completar a rosa dos ventos e a ajuda da União Europeia a uma aldeia.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA04_LOCALIZACAO_CONTINENTES_B', tipo: 'FA', cobre: ['loc-rosa loc-adesao'], nome: 'Localização, continentes e União Europeia: viver noutro país', p: '60–87', tem: 'Um cinema para desenhar no mapa, a área dos continentes e viver em França ou no Brasil.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA10_LOCALIZACAO_CONTINENTES_C', tipo: 'FA', cobre: ['loc-rosa loc-adesao'], nome: 'Localização, continentes e União Europeia: o navio que pediu ajuda', p: '60–87', tem: 'O bairro da Sara, seis pontos no planisfério e o navio que pediu ajuda.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_QA11_CLIMA_A', tipo: 'QA', cobre: ['cli-tempo cli-zonas'], nome: 'Clima: o gráfico de Lisboa', p: '98–109', tem: 'O gráfico de Lisboa, a amplitude térmica e a temperatura média.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA12_CLIMA_B', tipo: 'QA', cobre: ['cli-tempo cli-zonas'], nome: 'Clima: o gráfico de Moscovo', p: '98–109', tem: 'O gráfico de Moscovo e a zona climática de cinco lugares.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA13_BIOMAS_A', tipo: 'QA', cobre: ['bio-quentes bio-destruicao'], nome: 'Formações vegetais: reconhecer e proteger', p: '106–113', tem: 'Reconhecer fotografias e resistir ao verão seco.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA14_BIOMAS_B', tipo: 'QA', cobre: ['bio-quentes bio-destruicao'], nome: 'Formações vegetais: adaptações e savana', p: '106–113', tem: 'A savana, as adaptações das plantas e a ordem do Equador ao polo.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA23_DOCUMENTOS_CLIMA_A', tipo: 'QA', junta: 1, cobre: ['cli-tempo bio-destruicao'], nome: 'Clima e formações vegetais: seis cidades', p: '98–113', tem: 'A chuva em seis cidades, uma tabela de temperaturas e a desflorestação.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_FA05_CLIMA_VEGETACAO_A', tipo: 'FA', cobre: ['cli-tempo bio-destruicao'], nome: 'Clima e formações vegetais: Lisboa e Manaus', p: '98–113', tem: 'Os gráficos de Lisboa e de Manaus, e a floresta do Brasil.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA06_CLIMA_VEGETACAO_B', tipo: 'FA', cobre: ['cli-tempo bio-destruicao'], nome: 'Clima e formações vegetais: Moscovo e Cairo', p: '98–113', tem: 'Os gráficos de Moscovo e do Cairo, e a floresta de uma aldeia.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA11_CLIMA_VEGETACAO_C', tipo: 'FA', cobre: ['cli-tempo bio-destruicao'], nome: 'Clima e formações vegetais: Lisboa e Cairo', p: '98–113', tem: 'Os gráficos de Lisboa e do Cairo, e a escolha da viagem da Marta.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_QA15_RELEVO_A', tipo: 'QA', cobre: ['rel-formas rel-perfil'], nome: 'Relevo: formas e altitudes', p: '118–125', tem: 'Planície e montanha, e ler altitudes num mapa e num perfil.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA16_RELEVO_B', tipo: 'QA', cobre: ['rel-formas rel-perfil'], nome: 'Relevo: curvas de nível e montanhas do mundo', p: '118–125', tem: 'Explicar as curvas de nível e situar as cadeias montanhosas.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA17_RIOS_A', tipo: 'QA', cobre: ['rio-mundo rio-agua'], nome: 'Rios: bacia hidrográfica e barragens', p: '126–139', tem: 'As partes de uma bacia hidrográfica, o vale, as barragens e poupar água.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA18_RIOS_B', tipo: 'QA', cobre: ['rio-mundo rio-agua'], nome: 'Rios: leitos, cheias e rios do mundo', p: '126–139', tem: 'Os leitos, as cheias, a poluição e os grandes rios do mundo.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA19_LITORAL_A', tipo: 'QA', cobre: ['lit-costa lit-avanco'], nome: 'Litoral: o recuo de uma arriba', p: '140–151', tem: 'O recuo de uma arriba e uma praia que perde areia.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA20_LITORAL_B', tipo: 'QA', cobre: ['lit-costa lit-avanco'], nome: 'Litoral: formas de areia', p: '140–151', tem: 'As formas de acumulação de areia e os cuidados na praia.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA24_DOCUMENTOS_RELEVO_A', tipo: 'QA', junta: 1, cobre: ['rel-formas lit-avanco'], nome: 'Relevo, rios e litoral: montanhas e rios', p: '118–151', tem: 'Cinco montanhas, quatro rios, um troço de costa e uma casa junto ao rio.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_FA07_RELEVO_RIOS_LITORAL_A', tipo: 'FA', cobre: ['rel-formas lit-avanco'], nome: 'Relevo, rios e litoral: a ação da água', p: '118–151', tem: 'Curvas de nível, a forma do vale e o recuo de uma arriba.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA08_RELEVO_RIOS_LITORAL_B', tipo: 'FA', cobre: ['rel-formas lit-avanco'], nome: 'Relevo, rios e litoral: viver com o perigo', p: '118–151', tem: 'Cadeias montanhosas, os leitos do rio e uma praia que perde areia.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA12_RELEVO_RIOS_LITORAL_C', tipo: 'FA', cobre: ['rel-formas lit-avanco'], nome: 'Relevo, rios e litoral: onde construir a casa', p: '118–151', tem: 'Cinco montanhas, as barragens e o melhor lugar para construir uma casa.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_QA26_LOCALIZACAO_RELATIVA_A', tipo: 'QA', cobre: ['loc-rosa loc-relativa'], nome: 'Localização relativa: o bairro e a rosa dos ventos', p: '60–63', tem: 'Pontos cardeais e colaterais, cidades de Portugal e um passeio num bairro.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_QA27_LOCALIZACAO_ABSOLUTA_A', tipo: 'QA', cobre: ['loc-linhas loc-absoluta'], nome: 'Localização absoluta: latitude e longitude', p: '64–69', tem: 'Equador e Greenwich, coordenadas num planisfério e três capitais.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_QA25_REVISAO_GERAL_A', tipo: 'QA', nome: 'Revisão do 7.º ano, com cultura geral', tem: 'Revisão com cultura geral: monumentos, países, oceanos e uma viagem à escolha.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA18_POPULACAO_A', tipo: 'QA', cobre: ['pop-evolucao pop-portugal'], nome: 'População: natalidade, pirâmides e crescimento', p: '10–31', tem: 'Natalidade em seis países, pirâmides etárias e crescimento natural.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA19_MIGRACOES_A', tipo: 'QA', cobre: ['mob-movimentos div-convivencia'], nome: 'Migrações e diversidade cultural', p: '36–55', tem: 'O saldo migratório, a família da Djamila e um colega novo na turma.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA10_POPULACAO_MIGRACOES_A', tipo: 'FA', cobre: ['pop-evolucao div-convivencia'], nome: 'População, migrações e diversidade cultural', p: '10–55', tem: 'Pirâmides etárias, fluxos migratórios e uma vila do interior.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA01_URBANIZACAO_A', tipo: 'QA', cobre: ['fix-portugal fix-aml'], nome: 'Urbanização: do campo para a cidade', p: '62–69', tem: 'Cinco países comparados e a família da Rita, que foi viver para a Amadora.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA02_URBANIZACAO_B', tipo: 'QA', cobre: ['fix-portugal fix-aml'], nome: 'Urbanização: áreas metropolitanas', p: '62–69', tem: 'A evolução desde 1960 e as viagens de todos os dias à volta de Lisboa.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA03_ORGANIZACAO_CIDADES_A', tipo: 'QA', cobre: ['fix-plantas fix-solucoes'], nome: 'Organização e problemas das cidades: Baixa e Alfama', p: '70–79', tem: 'A Baixa e Alfama, e a função de cada área da cidade.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA04_ORGANIZACAO_CIDADES_B', tipo: 'QA', cobre: ['fix-plantas fix-solucoes'], nome: 'Organização e problemas das cidades: as funções', p: '70–79', tem: 'Funções urbanas em fotografias e a opinião de 100 moradores.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA05_CIDADES_GERAL_A', tipo: 'QA', junta: 1, cobre: ['fix-rural-urbano fix-solucoes'], nome: 'Cidades: o essencial, em 30 minutos', p: '66–79', tem: 'O essencial, em versão curta: urbanização, plantas e problemas de Alcântara.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA20_DOCUMENTOS_CIDADES_A', tipo: 'QA', junta: 1, cobre: ['fix-rural-urbano fix-solucoes'], nome: 'Cidades: da Rocinha à Baixa', p: '66–79', tem: 'A Rocinha, a Baixa e o Colombo, e a população de quatro cidades.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA01_CIDADES_A', tipo: 'FA', cobre: ['fix-portugal fix-solucoes'], nome: 'Cidades: Portugal e o mundo', p: '62–79', tem: 'Urbanização em Portugal e no mundo, a área metropolitana e o teu bairro.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA02_CIDADES_B', tipo: 'FA', cobre: ['fix-rural-urbano fix-solucoes'], nome: 'Cidades: lugares de Lisboa', p: '66–79', tem: 'Três lugares de Lisboa, o preço do terreno e a função de cada área.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA07_CIDADES_C', tipo: 'FA', cobre: ['fix-rural-urbano fix-solucoes'], nome: 'Cidades: uma obra para o bairro', p: '66–79', tem: 'Seis grandes cidades, a Rocinha e uma obra à escolha para o bairro.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA06_RECURSOS_SETORES_A', tipo: 'QA', cobre: ['rec-naturais rec-ativa'], nome: 'Recursos e setores: profissões e consumo', p: '88–95', tem: 'Profissões, consumo sustentável e trabalhadores em três países.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA07_RECURSOS_SETORES_B', tipo: 'QA', cobre: ['rec-naturais rec-ativa'], nome: 'Recursos e setores: energia e desemprego', p: '88–95', tem: 'Energias renováveis, desemprego e petróleo.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA08_AGRICULTURA_A', tipo: 'QA', cobre: ['agr-fatores gado-sustentavel'], nome: 'Agricultura e pecuária: os campos e a estufa', p: '106–127', tem: 'Dois campos vistos de cima, a estufa e os pesticidas.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA09_AGRICULTURA_B', tipo: 'QA', cobre: ['agr-fatores gado-sustentavel'], nome: 'Agricultura e pecuária: duas quintas', p: '106–127', tem: 'Duas quintas comparadas e a agricultura biológica.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA10_PESCA_FLORESTA_MINAS_A', tipo: 'QA', cobre: ['min-extracao min-petroleo', 'silv-floresta pes-sustentavel'], nome: 'Pesca, floresta e minas: a pesca', p: '98–105 e 128–145', tem: 'Mais centrada na pesca: aquacultura, quotas e defeso.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA11_PESCA_FLORESTA_MINAS_B', tipo: 'QA', cobre: ['min-extracao min-petroleo', 'silv-floresta pes-sustentavel'], nome: 'Pesca, floresta e minas: o montado e a mina', p: '98–105 e 128–145', tem: 'O montado e a cortiça, e uma mina perto da aldeia.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA21_DOCUMENTOS_RECURSOS_A', tipo: 'QA', junta: 1, cobre: ['rec-naturais pes-sustentavel'], nome: 'Recursos e setor primário: o caminho do pão', p: '88–145', tem: 'O caminho do pão, duas quintas e um tomate que veio de avião.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA03_RECURSOS_SETOR_PRIMARIO_A', tipo: 'FA', cobre: ['rec-naturais pes-sustentavel'], nome: 'Recursos e setor primário: a mina de cobre', p: '88–145', tem: 'Trabalhadores em três países, uma mina de cobre e os incêndios.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA04_RECURSOS_SETOR_PRIMARIO_B', tipo: 'FA', cobre: ['rec-naturais pes-sustentavel'], nome: 'Recursos e setor primário: água e aquacultura', p: '88–145', tem: 'A água gasta em casa, duas formas de criar galinhas e a aquacultura.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA08_RECURSOS_SETOR_PRIMARIO_C', tipo: 'FA', cobre: ['rec-naturais pes-sustentavel'], nome: 'Recursos e setor primário: quatro barcos', p: '88–145', tem: 'Agricultores em seis países, quintas com vacas e quatro barcos na mesma baía.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA12_INDUSTRIA_A', tipo: 'QA', cobre: ['ind-transformadora ind-sustentavel'], nome: 'Indústria: onde pôr a fábrica', p: '152–163', tem: 'O melhor lugar para uma fábrica e uma fábrica que muda de país.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA13_INDUSTRIA_B', tipo: 'QA', cobre: ['ind-transformadora ind-sustentavel'], nome: 'Indústria: os países emergentes', p: '152–163', tem: 'Os países emergentes e a escolha de um país para a fábrica.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA14_COMERCIO_TURISMO_A', tipo: 'QA', cobre: ['ter-setor tur-sustentavel'], nome: 'Comércio e turismo: exportações e Alfama', p: '166–183', tem: 'Exportações e importações de Portugal, e o turismo em Alfama.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA15_COMERCIO_TURISMO_B', tipo: 'QA', cobre: ['ter-setor tur-sustentavel'], nome: 'Comércio e turismo: balança comercial', p: '166–183', tem: 'Calcular a balança comercial e a queda do turismo em 2020.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA16_TRANSPORTES_A', tipo: 'QA', cobre: ['tra-modos tel-riscos'], nome: 'Transportes: escolher o melhor transporte', p: '188–209', tem: 'Vantagens de cada transporte e o uso do automóvel.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA17_TRANSPORTES_B', tipo: 'QA', cobre: ['tra-modos tel-riscos'], nome: 'Transportes e telecomunicações: a internet', p: '188–209', tem: 'O uso da internet no mundo e o caminho mais rápido.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA22_DOCUMENTOS_INDUSTRIA_SERVICOS_A', tipo: 'QA', junta: 1, cobre: ['ind-transformadora tel-riscos'], nome: 'Indústria, serviços e transportes: turistas', p: '152–209', tem: 'Turistas em Portugal, três formas de viajar e o caminho de uma camisola.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA05_INDUSTRIA_SERVICOS_TRANSPORTES_A', tipo: 'FA', cobre: ['ind-transformadora tel-riscos'], nome: 'Indústria, serviços e transportes: o telemóvel', p: '152–209', tem: 'O lugar da fábrica, os telemóveis e uma viagem com três escolhas.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA06_INDUSTRIA_SERVICOS_TRANSPORTES_B', tipo: 'FA', cobre: ['ind-transformadora tel-riscos'], nome: 'Indústria, serviços e transportes: a vila de praia', p: '152–209', tem: 'Turistas numa vila de praia, comércio externo e a ida para a escola.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA09_INDUSTRIA_SERVICOS_TRANSPORTES_C', tipo: 'FA', cobre: ['ind-transformadora tel-riscos'], nome: 'Indústria, serviços e transportes: a viagem a Évora', p: '152–209', tem: 'Exportações de Portugal, tipos de turismo e a viagem da turma a Évora.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA24_MINAS_PETROLEO_A', tipo: 'QA', cobre: ['min-extracao min-petroleo'], nome: 'Minas e petróleo', p: '98–105', tem: 'Para que servem os minerais, quem vende petróleo e uma mina que se esgota.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA25_AGRICULTURA_MUNDO_A', tipo: 'QA', cobre: ['agr-fatores agr-sustentavel'], nome: 'Agricultura: no mundo e em Portugal', p: '106–121', tem: 'Agricultura tradicional e moderna, os cereais em seis países e as regiões de Portugal.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA26_CRIACAO_GADO_A', tipo: 'QA', cobre: ['gado-criacao gado-sustentavel'], nome: 'Criação de gado', p: '122–127', tem: 'Pecuária intensiva e extensiva, a água da carne e duas quintas de porcos.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA27_PESCA_A', tipo: 'QA', cobre: ['pes-tipos pes-sustentavel'], nome: 'Pesca: onde há mais peixe', p: '136–145', tem: 'Três barcos, o fundo do mar, a ZEE portuguesa e a falta de sardinha.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA28_INDUSTRIA_PORTUGAL_A', tipo: 'QA', cobre: ['ind-transformadora ind-sustentavel'], nome: 'Indústria: as fábricas em Portugal', p: '152–163', tem: 'O mapa da indústria em Portugal, duas vilas e como poluir menos.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA29_COMERCIO_A', tipo: 'QA', cobre: ['com-tipos com-sustentavel'], nome: 'Comércio: duas camisolas', p: '170–175', tem: 'Comércio interno e externo, balança comercial, o preço do café e comprar melhor.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA30_REDES_TRANSPORTE_A', tipo: 'QA', cobre: ['tra-modos tra-sustentavel'], nome: 'Transportes: as redes em Portugal', p: '188–203', tem: 'Portos, aeroportos e autoestradas, uma rede de cinco lugares e uma aldeia isolada.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA11_SETOR_PRIMARIO_A', tipo: 'FA', cobre: ['min-extracao pes-sustentavel'], nome: 'Setor primário: a aldeia e a mina', p: '98–145', tem: 'Petróleo, cereais, duas quintas de galinhas, floresta, pesca e aquacultura.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_FA12_INDUSTRIA_COMERCIO_TRANSPORTES_A', tipo: 'FA', cobre: ['ind-transformadora ind-sustentavel', 'com-tipos com-sustentavel', 'tra-modos tra-sustentavel'], nome: 'Indústria, comércio e transportes: os sapatos', p: '152–175 e 188–203', tem: 'A indústria no mapa, o comércio de três países e o caminho dos sapatos. Sem turismo.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA23_REVISAO_GERAL_A', tipo: 'QA', nome: 'Revisão do 8.º ano, com cultura geral', tem: 'Revisão com cultura geral: uma vila que ganha e perde gente, e campo ou cidade.', min: 45, pag: 2, novo: 1 }
];
/* Matérias que nenhuma questão-aula pergunta (visto pergunta a pergunta em 26/12/2026). O capítulo diz «Ainda sem QA». Ao fazer uma, tirar daqui. */
var AVA_SEM_QA = ['fix-distribuicao', 'fix-repulsivas', 'fix-atrativas'];
var AVA = { ano: 7 };

/* Um grupo de botões da linha: a versão da turma ou a adaptada, cada uma com a sua correção. */
function avaGrupo(a, sufixo, rotulo, nome) {
  var f = 'avaliacao/' + a.id + sufixo, r = ', ' + esc(nome) + ', ' + rotulo + '"';
  return '<span class="ava-g" role="group" aria-label="' + rotulo + '"><b>' + rotulo + '</b><a href="' + f + '.pdf" target="_blank" rel="noopener" aria-label="PDF' + r + '>PDF</a><a href="' + f + '.docx" download aria-label="Word' + r + '>Word</a><a class="cor" href="' + f + '_CORRECAO.pdf" target="_blank" rel="noopener" aria-label="Correção' + r + '>Correção</a></span>';
}
/* A matéria que a prova cobre, numa linha: os nomes das partes ou, se forem muitas, a primeira e a última. */
function avaCobre(partes) {
  if (!partes.length) return '';
  var nomes = partes.map(function (p) { return p.t; });
  return esc(nomes.length <= 3 ? nomes.join(' · ') : 'De «' + nomes[0] + '» a «' + nomes[nomes.length - 1] + '»');
}
function avaProva(a, partes, caps) {
  var ficha = a.tipo === 'FA', nome = (ficha ? 'Ficha de avaliação' : 'Questão-aula') + ', ' + a.nome, varios = caps.length > 1;
  var sub = [varios ? 'Capítulos ' + caps.slice(0, -1).join(', ') + ' e ' + caps[caps.length - 1] : '', a.p ? cadPag(a) : '', varios ? '' : avaCobre(partes)].filter(Boolean).join(' · ');
  return '<li class="ava-p" title="' + esc(a.tem) + '"><span class="ava-t' + (ficha ? ' fa' : '') + '">' + (ficha ? 'Ficha' : 'QA') + '</span><div class="ava-n"><b>' + esc(a.nome) + '</b>' + (a.novo ? ' <small class="nova">Nova</small>' : '') + (sub ? '<small>' + sub + '</small>' : '') + '</div>' +
    '<div class="ava-gs">' + avaGrupo(a, '', 'Turma', nome) + avaGrupo(a, '_ADAPTADA', 'NEE', nome) + '</div></li>';
}
function vistaAvaliacao(pc) {
  var temas = CADERNO.filter(function (t) { return t.ano === AVA.ano; }), linhas = [];
  temas.forEach(function (t, k) { t.sub.forEach(function (s) { s.partes.forEach(function (p) { linhas.push({ p: p, n: s.n, k: k, i: linhas.length }); }); }); });
  /* cada prova aparece uma só vez: no seu capítulo ou, se juntar vários, no fim do tema da última matéria que cobre */
  var l = AVALIACOES.filter(function (a) { return a.id.indexOf('GEO_' + AVA.ano + 'ANO_') === 0; }).map(function (a) {
    var pos = [];
    (a.cobre || []).forEach(function (c) {
      var x = c.split(' '), onde = function (id) { return linhas.findIndex(function (y) { return y.p.id === id; }); };
      pos = pos.concat(linhas.slice(onde(x[0]), onde(x[1]) + 1));
    });
    var caps = pos.map(function (y) { return y.n; }).filter(function (n, i, v) { return v.indexOf(n) === i; }), fim = pos[pos.length - 1];
    return { ordem: a.tipo === 'FA' ? 2 : a.junta ? 1 : 0, de: fim ? pos[0].i : 0, ate: fim ? fim.i : 0, k: fim ? fim.k : -1, n: caps.length === 1 ? caps[0] : 0, html: avaProva(a, pos.map(function (y) { return y.p; }), caps) };
  }).sort(function (x, y) { return x.ordem - y.ordem || x.de - y.de || x.ate - y.ate; });
  var lista = function (k, n) {
    var v = l.filter(function (x) { return x.k === k && x.n === n; });
    return v.length ? '<ul class="ava-l">' + v.map(function (x) { return x.html; }).join('') + '</ul>' : '';
  };
  pc.innerHTML = '<div class="ava-ind"><div class="filtros">' + [7, 8].map(function (n) { return '<button class="chip' + (AVA.ano === n ? ' on' : '') + '" data-anoava="' + n + '" aria-pressed="' + (AVA.ano === n) + '">' + n + '.º ano</button>'; }).join('') + '</div>' +
    temas.map(function (t, k) {
      var varios = lista(k, 0);
      return '<section><h2><small>' + t.tema + '</small>' + esc(t.nome) + '</h2>' + t.sub.map(function (s) {
        var falta = s.partes.filter(function (p) { return AVA_SEM_QA.indexOf(p.id) >= 0; }).map(function (p) { return esc(p.t); });
        return '<h3>' + s.n + '. ' + esc(s.nome) + '</h3>' + (lista(k, s.n) || '<p class="ava-falta">As provas estão mais abaixo, em «Juntam vários capítulos».</p>') + (falta.length ? '<p class="ava-falta"><b>Ainda sem QA:</b> ' + falta.join(' · ') + '</p>' : '');
      }).join('') + (varios ? '<h3>Juntam vários capítulos</h3>' + varios : '') + '</section>';
    }).join('') + '<section><h2>Matéria do ano todo</h2>' + lista(-1, 0) + '</section></div>';
  $$('[data-anoava]', pc).forEach(function (b) { b.onclick = function () { AVA.ano = +b.dataset.anoava; vistaAvaliacao(pc); }; });
}
