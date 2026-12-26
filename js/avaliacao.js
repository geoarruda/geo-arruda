/* =====================================================================
   INSTRUMENTOS DE AVALIAÇÃO (Área do professor): questões-aula (QA) e testes (FA, fichas de avaliação), arrumados por matéria.
   Cada entrada tem 8 ficheiros em avaliacao/: <id>, <id>_CORRECAO, <id>_ADAPTADA e <id>_ADAPTADA_CORRECAO, em .pdf e .docx.
   O ano lê-se no id: GEO_7ANO_… ou GEO_8ANO_…. Com novo: 1, o cartão mostra a etiqueta «Nova» ou «Novo».
   O nome no cartão é a matéria que a prova cobre: parte diz a parte; sem parte, a prova cobre a matéria toda.
   tem: uma frase a dizer o que lá vem, para distinguir duas provas sobre o mesmo.
   ===================================================================== */
/* A matéria de cada ano, pela ordem das aulas, e as partes que a formam. */
var AVA_MATERIAS = [
  { ano: '7', n: 'Paisagem, mapas e escalas', partes: ['Paisagem', 'Mapas', 'Escalas'] },
  { ano: '7', n: 'Localização, continentes e União Europeia', partes: ['Localização', 'Continentes e União Europeia'] },
  { ano: '7', n: 'Clima e formações vegetais', partes: ['Clima', 'Formações vegetais'] },
  { ano: '7', n: 'Relevo, rios e litoral', partes: ['Relevo', 'Rios', 'Litoral'] },
  { ano: '7', n: 'Ano todo', partes: [] },
  { ano: '8', n: 'População e migrações', partes: ['População', 'Migrações e culturas'] },
  { ano: '8', n: 'Cidades', partes: ['Urbanização', 'Organização e problemas das cidades'] },
  { ano: '8', n: 'Recursos e setor primário', partes: ['Recursos e setores de atividade', 'Agricultura e pecuária', 'Pesca, floresta e minas'] },
  { ano: '8', n: 'Indústria, serviços e transportes', partes: ['Indústria', 'Comércio e turismo', 'Transportes e telecomunicações'] },
  { ano: '8', n: 'Ano todo', partes: [] }
];
var AVALIACOES = [
  { id: 'GEO_7ANO_QA01_PAISAGEM_A', tipo: 'QA', materia: 'Paisagem, mapas e escalas', parte: 'Paisagem', tem: 'O miradouro, os planos da paisagem e fotografias do Evereste e de Lisboa.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA02_PAISAGEM_B', tipo: 'QA', materia: 'Paisagem, mapas e escalas', parte: 'Paisagem', tem: 'Alcântara em 1917 e em 2010, e a paisagem à porta da escola.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA03_MAPAS_A', tipo: 'QA', materia: 'Paisagem, mapas e escalas', parte: 'Mapas', tem: 'Para que serve cada mapa, globo ou planta, e o caminho desenhado de memória.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA04_MAPAS_B', tipo: 'QA', materia: 'Paisagem, mapas e escalas', parte: 'Mapas', tem: 'As cores do mapa topográfico e as deformações dos planisférios.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA05_ESCALAS_A', tipo: 'QA', materia: 'Paisagem, mapas e escalas', parte: 'Escalas', tem: 'Passar de centímetros para quilómetros e somar um caminho.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA06_ESCALAS_B', tipo: 'QA', materia: 'Paisagem, mapas e escalas', parte: 'Escalas', tem: 'A escala gráfica e uma tabela com distâncias a partir de Lisboa.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA21_DOCUMENTOS_PAISAGEM_A', tipo: 'QA', materia: 'Paisagem, mapas e escalas', tem: 'Fotografias, um texto, a planta de um bairro e o mapa de uma ilha.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_FA01_PAISAGEM_MAPAS_A', tipo: 'FA', materia: 'Paisagem, mapas e escalas', tem: 'Alcântara ontem e hoje, a Gronelândia no mapa e o passeio da Sara.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA02_PAISAGEM_MAPAS_B', tipo: 'FA', materia: 'Paisagem, mapas e escalas', tem: 'Evereste e Lisboa em fotografias, o esboço da paisagem e a escala gráfica.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA09_PAISAGEM_MAPAS_C', tipo: 'FA', materia: 'Paisagem, mapas e escalas', tem: 'Três paisagens da Península Ibérica e a Rita, que tem uma hora para chegar à praia.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_QA07_LOCALIZACAO_A', tipo: 'QA', materia: 'Localização, continentes e União Europeia', parte: 'Localização', tem: 'Completar a rosa dos ventos e escrever coordenadas.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA08_LOCALIZACAO_B', tipo: 'QA', materia: 'Localização, continentes e União Europeia', parte: 'Localização', tem: 'Encontrar o norte de noite, um caminho no bairro e dois aviões.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA09_CONTINENTES_UE_A', tipo: 'QA', materia: 'Localização, continentes e União Europeia', parte: 'Continentes e União Europeia', tem: 'O mapa da União Europeia e o dos oceanos.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA10_CONTINENTES_UE_B', tipo: 'QA', materia: 'Localização, continentes e União Europeia', parte: 'Continentes e União Europeia', tem: 'A área dos continentes, numa tabela, e as viagens da Ana.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA22_DOCUMENTOS_LOCALIZACAO_A', tipo: 'QA', materia: 'Localização, continentes e União Europeia', tem: 'A viagem de um navio e países para reconhecer pelo contorno.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_FA03_LOCALIZACAO_CONTINENTES_A', tipo: 'FA', materia: 'Localização, continentes e União Europeia', tem: 'Completar a rosa dos ventos e a ajuda da União Europeia a uma aldeia.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA04_LOCALIZACAO_CONTINENTES_B', tipo: 'FA', materia: 'Localização, continentes e União Europeia', tem: 'Um cinema para desenhar no mapa, a área dos continentes e viver em França ou no Brasil.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA10_LOCALIZACAO_CONTINENTES_C', tipo: 'FA', materia: 'Localização, continentes e União Europeia', tem: 'O bairro da Sara, seis pontos no planisfério e o navio que pediu ajuda.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_QA11_CLIMA_A', tipo: 'QA', materia: 'Clima e formações vegetais', parte: 'Clima', tem: 'O gráfico de Lisboa, a amplitude térmica e a temperatura média.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA12_CLIMA_B', tipo: 'QA', materia: 'Clima e formações vegetais', parte: 'Clima', tem: 'O gráfico de Moscovo e a zona climática de cinco lugares.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA13_BIOMAS_A', tipo: 'QA', materia: 'Clima e formações vegetais', parte: 'Formações vegetais', tem: 'Reconhecer fotografias e resistir ao verão seco.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA14_BIOMAS_B', tipo: 'QA', materia: 'Clima e formações vegetais', parte: 'Formações vegetais', tem: 'A savana, as adaptações das plantas e a ordem do Equador ao polo.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA23_DOCUMENTOS_CLIMA_A', tipo: 'QA', materia: 'Clima e formações vegetais', tem: 'A chuva em seis cidades, uma tabela de temperaturas e a desflorestação.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_FA05_CLIMA_VEGETACAO_A', tipo: 'FA', materia: 'Clima e formações vegetais', tem: 'Os gráficos de Lisboa e de Manaus, e a floresta do Brasil.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA06_CLIMA_VEGETACAO_B', tipo: 'FA', materia: 'Clima e formações vegetais', tem: 'Os gráficos de Moscovo e do Cairo, e a floresta de uma aldeia.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA11_CLIMA_VEGETACAO_C', tipo: 'FA', materia: 'Clima e formações vegetais', tem: 'Os gráficos de Lisboa e do Cairo, e a escolha da viagem da Marta.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_QA15_RELEVO_A', tipo: 'QA', materia: 'Relevo, rios e litoral', parte: 'Relevo', tem: 'Planície e montanha, e ler altitudes num mapa e num perfil.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA16_RELEVO_B', tipo: 'QA', materia: 'Relevo, rios e litoral', parte: 'Relevo', tem: 'Explicar as curvas de nível e situar as cadeias montanhosas.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA17_RIOS_A', tipo: 'QA', materia: 'Relevo, rios e litoral', parte: 'Rios', tem: 'As partes de uma bacia hidrográfica, o vale, as barragens e poupar água.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA18_RIOS_B', tipo: 'QA', materia: 'Relevo, rios e litoral', parte: 'Rios', tem: 'Os leitos, as cheias, a poluição e os grandes rios do mundo.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA19_LITORAL_A', tipo: 'QA', materia: 'Relevo, rios e litoral', parte: 'Litoral', tem: 'O recuo de uma arriba e uma praia que perde areia.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA20_LITORAL_B', tipo: 'QA', materia: 'Relevo, rios e litoral', parte: 'Litoral', tem: 'As formas de acumulação de areia e os cuidados na praia.', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA24_DOCUMENTOS_RELEVO_A', tipo: 'QA', materia: 'Relevo, rios e litoral', tem: 'Cinco montanhas, quatro rios, um troço de costa e uma casa junto ao rio.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_FA07_RELEVO_RIOS_LITORAL_A', tipo: 'FA', materia: 'Relevo, rios e litoral', tem: 'Curvas de nível, a forma do vale e o recuo de uma arriba.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA08_RELEVO_RIOS_LITORAL_B', tipo: 'FA', materia: 'Relevo, rios e litoral', tem: 'Cadeias montanhosas, os leitos do rio e uma praia que perde areia.', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA12_RELEVO_RIOS_LITORAL_C', tipo: 'FA', materia: 'Relevo, rios e litoral', tem: 'Cinco montanhas, as barragens e o melhor lugar para construir uma casa.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_QA25_REVISAO_GERAL_A', tipo: 'QA', materia: 'Ano todo', tem: 'Revisão com cultura geral: monumentos, países, oceanos e uma viagem à escolha.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA18_POPULACAO_A', tipo: 'QA', materia: 'População e migrações', parte: 'População', tem: 'Natalidade em seis países, pirâmides etárias e crescimento natural.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA19_MIGRACOES_A', tipo: 'QA', materia: 'População e migrações', parte: 'Migrações e culturas', tem: 'O saldo migratório, a família da Djamila e um colega novo na turma.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA10_POPULACAO_MIGRACOES_A', tipo: 'FA', materia: 'População e migrações', tem: 'Pirâmides etárias, fluxos migratórios e uma vila do interior.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA01_URBANIZACAO_A', tipo: 'QA', materia: 'Cidades', parte: 'Urbanização', tem: 'Cinco países comparados e a família da Rita, que foi viver para a Amadora.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA02_URBANIZACAO_B', tipo: 'QA', materia: 'Cidades', parte: 'Urbanização', tem: 'A evolução desde 1960 e as viagens de todos os dias à volta de Lisboa.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA03_ORGANIZACAO_CIDADES_A', tipo: 'QA', materia: 'Cidades', parte: 'Organização e problemas das cidades', tem: 'A Baixa e Alfama, e a função de cada área da cidade.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA04_ORGANIZACAO_CIDADES_B', tipo: 'QA', materia: 'Cidades', parte: 'Organização e problemas das cidades', tem: 'Funções urbanas em fotografias e a opinião de 100 moradores.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA05_CIDADES_GERAL_A', tipo: 'QA', materia: 'Cidades', tem: 'O essencial, em versão curta: urbanização, plantas e problemas de Alcântara.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA20_DOCUMENTOS_CIDADES_A', tipo: 'QA', materia: 'Cidades', tem: 'A Rocinha, a Baixa e o Colombo, e a população de quatro cidades.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA01_CIDADES_A', tipo: 'FA', materia: 'Cidades', tem: 'Urbanização em Portugal e no mundo, a área metropolitana e o teu bairro.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA02_CIDADES_B', tipo: 'FA', materia: 'Cidades', tem: 'Três lugares de Lisboa, o preço do terreno e a função de cada área.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA07_CIDADES_C', tipo: 'FA', materia: 'Cidades', tem: 'Seis grandes cidades, a Rocinha e uma obra à escolha para o bairro.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA06_RECURSOS_SETORES_A', tipo: 'QA', materia: 'Recursos e setor primário', parte: 'Recursos e setores de atividade', tem: 'Profissões, consumo sustentável e trabalhadores em três países.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA07_RECURSOS_SETORES_B', tipo: 'QA', materia: 'Recursos e setor primário', parte: 'Recursos e setores de atividade', tem: 'Energias renováveis, desemprego e petróleo.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA08_AGRICULTURA_A', tipo: 'QA', materia: 'Recursos e setor primário', parte: 'Agricultura e pecuária', tem: 'Dois campos vistos de cima, a estufa e os pesticidas.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA09_AGRICULTURA_B', tipo: 'QA', materia: 'Recursos e setor primário', parte: 'Agricultura e pecuária', tem: 'Duas quintas comparadas e a agricultura biológica.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA10_PESCA_FLORESTA_MINAS_A', tipo: 'QA', materia: 'Recursos e setor primário', parte: 'Pesca, floresta e minas', tem: 'Mais centrada na pesca: aquacultura, quotas e defeso.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA11_PESCA_FLORESTA_MINAS_B', tipo: 'QA', materia: 'Recursos e setor primário', parte: 'Pesca, floresta e minas', tem: 'O montado e a cortiça, e uma mina perto da aldeia.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA21_DOCUMENTOS_RECURSOS_A', tipo: 'QA', materia: 'Recursos e setor primário', tem: 'O caminho do pão, duas quintas e um tomate que veio de avião.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA03_RECURSOS_SETOR_PRIMARIO_A', tipo: 'FA', materia: 'Recursos e setor primário', tem: 'Trabalhadores em três países, uma mina de cobre e os incêndios.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA04_RECURSOS_SETOR_PRIMARIO_B', tipo: 'FA', materia: 'Recursos e setor primário', tem: 'A água gasta em casa, duas formas de criar galinhas e a aquacultura.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA08_RECURSOS_SETOR_PRIMARIO_C', tipo: 'FA', materia: 'Recursos e setor primário', tem: 'Agricultores em seis países, quintas com vacas e quatro barcos na mesma baía.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA12_INDUSTRIA_A', tipo: 'QA', materia: 'Indústria, serviços e transportes', parte: 'Indústria', tem: 'O melhor lugar para uma fábrica e uma fábrica que muda de país.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA13_INDUSTRIA_B', tipo: 'QA', materia: 'Indústria, serviços e transportes', parte: 'Indústria', tem: 'Os países emergentes e a escolha de um país para a fábrica.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA14_COMERCIO_TURISMO_A', tipo: 'QA', materia: 'Indústria, serviços e transportes', parte: 'Comércio e turismo', tem: 'Exportações e importações de Portugal, e o turismo em Alfama.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA15_COMERCIO_TURISMO_B', tipo: 'QA', materia: 'Indústria, serviços e transportes', parte: 'Comércio e turismo', tem: 'Calcular a balança comercial e a queda do turismo em 2020.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA16_TRANSPORTES_A', tipo: 'QA', materia: 'Indústria, serviços e transportes', parte: 'Transportes e telecomunicações', tem: 'Vantagens de cada transporte e o uso do automóvel.', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA17_TRANSPORTES_B', tipo: 'QA', materia: 'Indústria, serviços e transportes', parte: 'Transportes e telecomunicações', tem: 'O uso da internet no mundo e o caminho mais rápido.', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA22_DOCUMENTOS_INDUSTRIA_SERVICOS_A', tipo: 'QA', materia: 'Indústria, serviços e transportes', tem: 'Turistas em Portugal, três formas de viajar e o caminho de uma camisola.', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA05_INDUSTRIA_SERVICOS_TRANSPORTES_A', tipo: 'FA', materia: 'Indústria, serviços e transportes', tem: 'O lugar da fábrica, os telemóveis e uma viagem com três escolhas.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA06_INDUSTRIA_SERVICOS_TRANSPORTES_B', tipo: 'FA', materia: 'Indústria, serviços e transportes', tem: 'Turistas numa vila de praia, comércio externo e a ida para a escola.', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA09_INDUSTRIA_SERVICOS_TRANSPORTES_C', tipo: 'FA', materia: 'Indústria, serviços e transportes', tem: 'Exportações de Portugal, tipos de turismo e a viagem da turma a Évora.', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA23_REVISAO_GERAL_A', tipo: 'QA', materia: 'Ano todo', tem: 'Revisão com cultura geral: uma vila que ganha e perde gente, e campo ou cidade.', min: 45, pag: 2, novo: 1 }
];
var AVA = { ano: '7', materia: {} };

function avaLinha(nome, base, rotulo) {
  var f = 'avaliacao/' + base;
  return '<div class="ava-linha"><span>' + rotulo + '</span><a class="btn p s" href="' + f + '.pdf" target="_blank" rel="noopener" aria-label="PDF, ' + esc(nome) + ', ' + rotulo + '">PDF</a><a class="btn o s" href="' + f + '.docx" download aria-label="Word, ' + esc(nome) + ', ' + rotulo + '">Word</a></div>';
}
function avaCartao(a) {
  var teste = a.tipo === 'FA', tipo = teste ? 'Teste' : 'Questão-aula', nome = a.parte || a.materia, n = tipo + ', ' + nome + ', ' + a.tem;
  return '<article class="imp-cartao ava-cartao"><div class="meta"><span class="etq' + (teste ? ' ava-teste' : '') + '">' + tipo + '</span>' + (a.novo ? '<span class="etq">' + (teste ? 'Novo' : 'Nova') + '</span>' : '') + '</div><h3>' + esc(nome) + '</h3><p class="ava-tem">' + esc(a.tem) + '</p><p class="fic-d">' + a.min + ' min · ' + a.pag + ' páginas</p>' +
    '<div class="ava-fich">' + avaLinha(n, a.id, 'Turma') + avaLinha(n, a.id + '_ADAPTADA', 'NEE') +
    '<div class="ava-cor"><b>Correção · só professor</b>' + avaLinha(n, a.id + '_CORRECAO', 'Turma') + avaLinha(n, a.id + '_ADAPTADA_CORRECAO', 'NEE') + '</div></div></article>';
}
function vistaAvaliacao(pc) {
  var ms = AVA_MATERIAS.filter(function (m) { return m.ano === AVA.ano; }), m = ms.filter(function (x) { return x.n === AVA.materia[AVA.ano]; })[0] || ms[0];
  var l = AVALIACOES.filter(function (a) { return a.materia === m.n && a.id.indexOf('GEO_' + AVA.ano + 'ANO_') === 0; });
  var chip = function (dado, v, on) { return '<button class="chip' + (on ? ' on' : '') + '" data-' + dado + '="' + esc(v) + '" aria-pressed="' + on + '">' + esc(v) + (dado === 'anoava' ? '.º ano' : '') + '</button>'; };
  var grupo = function (t, x) { return x.length ? '<h2 class="imp-g">' + t + '</h2><div class="fic-cartoes">' + x.map(avaCartao).join('') + '</div>' : ''; };
  pc.innerHTML = '<div class="filtros">' + ['7', '8'].map(function (n) { return chip('anoava', n, AVA.ano === n); }).join('') + '</div><div class="filtros">' + ms.map(function (x) { return chip('materia', x.n, x === m); }).join('') + '</div>' +
    '<p class="imp-intro">O nome de cada prova é a matéria que ela cobre. Quando há mais do que uma sobre o mesmo, a frase por baixo diz o que cada uma tem. O PDF abre pronto a imprimir e o Word descarrega-se para mudares o que quiseres.</p>' +
    grupo('Só uma parte', l.filter(function (a) { return a.parte; })) +
    grupo(m.partes.length ? 'Tudo junto: ' + m.partes.map(esc).join(' + ') : 'Matéria do ano todo', l.filter(function (a) { return !a.parte; }));
  $$('[data-anoava]', pc).forEach(function (b) { b.onclick = function () { AVA.ano = b.dataset.anoava; vistaAvaliacao(pc); }; });
  $$('[data-materia]', pc).forEach(function (b) { b.onclick = function () { AVA.materia[AVA.ano] = b.dataset.materia; vistaAvaliacao(pc); }; });
}
