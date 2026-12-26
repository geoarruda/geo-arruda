/* =====================================================================
   INSTRUMENTOS DE AVALIAÇÃO (Área do professor): questões-aula (QA) e fichas de avaliação (FA), arrumadas por conteúdo.
   Cada entrada tem 8 ficheiros em avaliacao/: <id>, <id>_CORRECAO, <id>_ADAPTADA e <id>_ADAPTADA_CORRECAO, em .pdf e .docx.
   O ano lê-se no id: GEO_7ANO_… ou GEO_8ANO_…. Com novo: 1, o cartão mostra a etiqueta «Nova».
   ===================================================================== */
var AVALIACOES = [
  { id: 'GEO_7ANO_QA01_PAISAGEM_A', tipo: 'QA', bloco: 'Paisagem, mapas e escalas', tema: 'A paisagem', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA02_PAISAGEM_B', tipo: 'QA', bloco: 'Paisagem, mapas e escalas', tema: 'A paisagem', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA03_MAPAS_A', tipo: 'QA', bloco: 'Paisagem, mapas e escalas', tema: 'Mapas e outras representações', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA04_MAPAS_B', tipo: 'QA', bloco: 'Paisagem, mapas e escalas', tema: 'Mapas e outras representações', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA05_ESCALAS_A', tipo: 'QA', bloco: 'Paisagem, mapas e escalas', tema: 'Escalas e distâncias', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA06_ESCALAS_B', tipo: 'QA', bloco: 'Paisagem, mapas e escalas', tema: 'Escalas e distâncias', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA21_DOCUMENTOS_PAISAGEM_A', tipo: 'QA', bloco: 'Paisagem, mapas e escalas', tema: 'Documentos e aplicação: paisagem e mapas', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_QA07_LOCALIZACAO_A', tipo: 'QA', bloco: 'Localização, continentes e União Europeia', tema: 'Localização relativa e absoluta', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA08_LOCALIZACAO_B', tipo: 'QA', bloco: 'Localização, continentes e União Europeia', tema: 'Localização relativa e absoluta', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA09_CONTINENTES_UE_A', tipo: 'QA', bloco: 'Localização, continentes e União Europeia', tema: 'Continentes, oceanos e União Europeia', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA10_CONTINENTES_UE_B', tipo: 'QA', bloco: 'Localização, continentes e União Europeia', tema: 'Continentes, oceanos e União Europeia', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA22_DOCUMENTOS_LOCALIZACAO_A', tipo: 'QA', bloco: 'Localização, continentes e União Europeia', tema: 'Documentos e aplicação: localização e continentes', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_QA11_CLIMA_A', tipo: 'QA', bloco: 'Clima e formações vegetais', tema: 'Tempo, clima e zonas climáticas', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA12_CLIMA_B', tipo: 'QA', bloco: 'Clima e formações vegetais', tema: 'Tempo, clima e zonas climáticas', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA13_BIOMAS_A', tipo: 'QA', bloco: 'Clima e formações vegetais', tema: 'Formações vegetais', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA14_BIOMAS_B', tipo: 'QA', bloco: 'Clima e formações vegetais', tema: 'Formações vegetais', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA23_DOCUMENTOS_CLIMA_A', tipo: 'QA', bloco: 'Clima e formações vegetais', tema: 'Documentos e aplicação: clima e biomas', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_QA15_RELEVO_A', tipo: 'QA', bloco: 'Relevo, rios e litoral', tema: 'Relevo', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA16_RELEVO_B', tipo: 'QA', bloco: 'Relevo, rios e litoral', tema: 'Relevo', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA17_RIOS_A', tipo: 'QA', bloco: 'Relevo, rios e litoral', tema: 'Rios e bacias hidrográficas', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA18_RIOS_B', tipo: 'QA', bloco: 'Relevo, rios e litoral', tema: 'Rios e bacias hidrográficas', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA19_LITORAL_A', tipo: 'QA', bloco: 'Relevo, rios e litoral', tema: 'Dinâmica do litoral', ex: 'A', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA20_LITORAL_B', tipo: 'QA', bloco: 'Relevo, rios e litoral', tema: 'Dinâmica do litoral', ex: 'B', min: 45, pag: 2 },
  { id: 'GEO_7ANO_QA24_DOCUMENTOS_RELEVO_A', tipo: 'QA', bloco: 'Relevo, rios e litoral', tema: 'Documentos e aplicação: relevo, rios e litoral', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_QA25_REVISAO_GERAL_A', tipo: 'QA', bloco: 'Revisão geral', tema: 'Revisão do 7.º ano, com cultura geral', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_7ANO_FA01_PAISAGEM_MAPAS_A', tipo: 'FA', bloco: 'Paisagem, mapas e escalas', tema: 'Paisagem, mapas e escalas', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA02_PAISAGEM_MAPAS_B', tipo: 'FA', bloco: 'Paisagem, mapas e escalas', tema: 'Paisagem, mapas e escalas', ex: 'B', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA09_PAISAGEM_MAPAS_C', tipo: 'FA', bloco: 'Paisagem, mapas e escalas', tema: 'Paisagem, mapas e escalas', ex: 'C', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_FA03_LOCALIZACAO_CONTINENTES_A', tipo: 'FA', bloco: 'Localização, continentes e União Europeia', tema: 'Localização, continentes e União Europeia', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA04_LOCALIZACAO_CONTINENTES_B', tipo: 'FA', bloco: 'Localização, continentes e União Europeia', tema: 'Localização, continentes e União Europeia', ex: 'B', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA10_LOCALIZACAO_CONTINENTES_C', tipo: 'FA', bloco: 'Localização, continentes e União Europeia', tema: 'Localização, continentes e União Europeia', ex: 'C', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_FA05_CLIMA_VEGETACAO_A', tipo: 'FA', bloco: 'Clima e formações vegetais', tema: 'Clima e formações vegetais', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA06_CLIMA_VEGETACAO_B', tipo: 'FA', bloco: 'Clima e formações vegetais', tema: 'Clima e formações vegetais', ex: 'B', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA11_CLIMA_VEGETACAO_C', tipo: 'FA', bloco: 'Clima e formações vegetais', tema: 'Clima e formações vegetais', ex: 'C', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_7ANO_FA07_RELEVO_RIOS_LITORAL_A', tipo: 'FA', bloco: 'Relevo, rios e litoral', tema: 'Relevo, rios e litoral', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA08_RELEVO_RIOS_LITORAL_B', tipo: 'FA', bloco: 'Relevo, rios e litoral', tema: 'Relevo, rios e litoral', ex: 'B', min: 45, pag: 4 },
  { id: 'GEO_7ANO_FA12_RELEVO_RIOS_LITORAL_C', tipo: 'FA', bloco: 'Relevo, rios e litoral', tema: 'Relevo, rios e litoral', ex: 'C', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_QA18_POPULACAO_A', tipo: 'QA', bloco: 'População e mobilidade', tema: 'População', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA19_MIGRACOES_A', tipo: 'QA', bloco: 'População e mobilidade', tema: 'Migrações e diversidade cultural', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA01_URBANIZACAO_A', tipo: 'QA', bloco: 'Cidades', tema: 'Espaços urbanos e urbanização', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA02_URBANIZACAO_B', tipo: 'QA', bloco: 'Cidades', tema: 'Espaços urbanos e urbanização', ex: 'B', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA03_ORGANIZACAO_CIDADES_A', tipo: 'QA', bloco: 'Cidades', tema: 'Organização e problemas das cidades', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA04_ORGANIZACAO_CIDADES_B', tipo: 'QA', bloco: 'Cidades', tema: 'Organização e problemas das cidades', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA05_CIDADES_GERAL_A', tipo: 'QA', bloco: 'Cidades', tema: 'Cidades: matéria toda', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA20_DOCUMENTOS_CIDADES_A', tipo: 'QA', bloco: 'Cidades', tema: 'Documentos e aplicação: as cidades', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA06_RECURSOS_SETORES_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setores de atividade', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA07_RECURSOS_SETORES_B', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setores de atividade', ex: 'B', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA08_AGRICULTURA_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Agricultura e pecuária', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA09_AGRICULTURA_B', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Agricultura e pecuária', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA10_PESCA_FLORESTA_MINAS_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Pesca, floresta e minas', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA11_PESCA_FLORESTA_MINAS_B', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Pesca, floresta e minas', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA21_DOCUMENTOS_RECURSOS_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Documentos e aplicação: recursos e setor primário', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA12_INDUSTRIA_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA13_INDUSTRIA_B', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA14_COMERCIO_TURISMO_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Comércio, serviços e turismo', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA15_COMERCIO_TURISMO_B', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Comércio, serviços e turismo', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA16_TRANSPORTES_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Transportes e telecomunicações', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA17_TRANSPORTES_B', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Transportes e telecomunicações', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA22_DOCUMENTOS_INDUSTRIA_SERVICOS_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Documentos e aplicação: indústria, serviços e transportes', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_QA23_REVISAO_GERAL_A', tipo: 'QA', bloco: 'Revisão geral', tema: 'Revisão do 8.º ano, com cultura geral', ex: 'A', min: 45, pag: 2, novo: 1 },
  { id: 'GEO_8ANO_FA10_POPULACAO_MIGRACOES_A', tipo: 'FA', bloco: 'População e mobilidade', tema: 'População e migrações', ex: 'A', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_FA01_CIDADES_A', tipo: 'FA', bloco: 'Cidades', tema: 'Áreas de fixação humana: as cidades', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA02_CIDADES_B', tipo: 'FA', bloco: 'Cidades', tema: 'Áreas de fixação humana: as cidades', ex: 'B', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA07_CIDADES_C', tipo: 'FA', bloco: 'Cidades', tema: 'Áreas de fixação humana: as cidades', ex: 'C', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_FA03_RECURSOS_SETOR_PRIMARIO_A', tipo: 'FA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setor primário', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA04_RECURSOS_SETOR_PRIMARIO_B', tipo: 'FA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setor primário', ex: 'B', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA08_RECURSOS_SETOR_PRIMARIO_C', tipo: 'FA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setor primário', ex: 'C', min: 45, pag: 4, novo: 1 },
  { id: 'GEO_8ANO_FA05_INDUSTRIA_SERVICOS_TRANSPORTES_A', tipo: 'FA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria, serviços e transportes', ex: 'A', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA06_INDUSTRIA_SERVICOS_TRANSPORTES_B', tipo: 'FA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria, serviços e transportes', ex: 'B', min: 45, pag: 4 },
  { id: 'GEO_8ANO_FA09_INDUSTRIA_SERVICOS_TRANSPORTES_C', tipo: 'FA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria, serviços e transportes', ex: 'C', min: 45, pag: 4, novo: 1 }
];
var AVA = { ano: '7', tipo: 'QA' };

function avaLinha(nome, base, rotulo) {
  var f = 'avaliacao/' + base;
  return '<div class="ava-linha"><span>' + rotulo + '</span><a class="btn p s" href="' + f + '.pdf" target="_blank" rel="noopener" aria-label="PDF, ' + esc(nome) + ', ' + rotulo + '">PDF</a><a class="btn o s" href="' + f + '.docx" download aria-label="Word, ' + esc(nome) + ', ' + rotulo + '">Word</a></div>';
}
function avaCartao(a) {
  var n = a.tema + ', exemplar ' + a.ex;
  return '<article class="imp-cartao ava-cartao"><h3>Exemplar ' + a.ex + '</h3><div class="meta"><span class="etq">' + a.min + ' min</span><span class="etq">' + a.pag + ' páginas</span>' + (a.novo ? '<span class="etq">Nova</span>' : '') + '</div>' +
    avaLinha(n, a.id, 'Turma') + avaLinha(n, a.id + '_ADAPTADA', 'NEE') +
    '<div class="ava-cor"><b>Correção · só professor</b>' + avaLinha(n, a.id + '_CORRECAO', 'Turma') + avaLinha(n, a.id + '_ADAPTADA_CORRECAO', 'NEE') + '</div></article>';
}
function vistaAvaliacao(pc) {
  var l = AVALIACOES.filter(function (a) { return a.tipo === AVA.tipo && a.id.indexOf('GEO_' + AVA.ano + 'ANO_') === 0; }), unicos = function (v, c) { return v.map(function (x) { return x[c]; }).filter(function (x, i, t) { return t.indexOf(x) === i; }); };
  pc.innerHTML = '<div class="filtros">' + ['7', '8'].map(function (n) { return '<button class="chip' + (AVA.ano === n ? ' on' : '') + '" data-anoava="' + n + '" aria-pressed="' + (AVA.ano === n) + '">' + n + '.º ano</button>'; }).join('') + '</div><div class="filtros">' + [['QA', 'Questões-aula'], ['FA', 'Fichas de avaliação']].map(function (t) { return '<button class="chip' + (AVA.tipo === t[0] ? ' on' : '') + '" data-tipo="' + t[0] + '" aria-pressed="' + (AVA.tipo === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<p class="imp-intro">O PDF abre pronto a imprimir (frente e verso) e o Word descarrega-se para mudares o que quiseres. Os exemplares A, B e C têm perguntas diferentes sobre a mesma matéria. As provas com a etiqueta «Nova» são as mais recentes e vão da pergunta mais fácil para a mais exigente.</p>' +
    unicos(l, 'bloco').map(function (b) {
      var x = l.filter(function (a) { return a.bloco === b; });
      return '<h2 class="imp-g">' + esc(b) + '</h2><div class="fic-temas">' + unicos(x, 'tema').map(function (t) { return '<section><h3 class="fic-tema">' + esc(t) + '</h3><div class="fic-cartoes">' + x.filter(function (a) { return a.tema === t; }).map(avaCartao).join('') + '</div></section>'; }).join('') + '</div>';
    }).join('');
  $$('[data-anoava]', pc).forEach(function (b) { b.onclick = function () { AVA.ano = b.dataset.anoava; vistaAvaliacao(pc); }; });
  $$('[data-tipo]', pc).forEach(function (b) { b.onclick = function () { AVA.tipo = b.dataset.tipo; vistaAvaliacao(pc); }; });
}
