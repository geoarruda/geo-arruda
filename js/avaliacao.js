/* =====================================================================
   AVALIAÇÃO (Área do professor): questões-aula (QA) e fichas de avaliação (FA), arrumadas por conteúdo.
   Cada entrada tem 8 ficheiros em avaliacao/: <id>, <id>_CORRECAO, <id>_ADAPTADA e <id>_ADAPTADA_CORRECAO, em .pdf e .docx.
   ===================================================================== */
var AVALIACOES = [
  { id: 'GEO_8ANO_QA01_URBANIZACAO_A', tipo: 'QA', bloco: 'Cidades', tema: 'Espaços urbanos e urbanização', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA02_URBANIZACAO_B', tipo: 'QA', bloco: 'Cidades', tema: 'Espaços urbanos e urbanização', ex: 'B', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA03_ORGANIZACAO_CIDADES_A', tipo: 'QA', bloco: 'Cidades', tema: 'Organização e problemas das cidades', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA04_ORGANIZACAO_CIDADES_B', tipo: 'QA', bloco: 'Cidades', tema: 'Organização e problemas das cidades', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA05_CIDADES_GERAL_A', tipo: 'QA', bloco: 'Cidades', tema: 'Cidades: matéria toda', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA06_RECURSOS_SETORES_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setores de atividade', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA07_RECURSOS_SETORES_B', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setores de atividade', ex: 'B', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA08_AGRICULTURA_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Agricultura e pecuária', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA09_AGRICULTURA_B', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Agricultura e pecuária', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA10_PESCA_FLORESTA_MINAS_A', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Pesca, floresta e minas', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA11_PESCA_FLORESTA_MINAS_B', tipo: 'QA', bloco: 'Recursos e setor primário', tema: 'Pesca, floresta e minas', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA12_INDUSTRIA_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA13_INDUSTRIA_B', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA14_COMERCIO_TURISMO_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Comércio, serviços e turismo', ex: 'A', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA15_COMERCIO_TURISMO_B', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Comércio, serviços e turismo', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_QA16_TRANSPORTES_A', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Transportes e telecomunicações', ex: 'A', min: 30, pag: 2 },
  { id: 'GEO_8ANO_QA17_TRANSPORTES_B', tipo: 'QA', bloco: 'Indústria, serviços e transportes', tema: 'Transportes e telecomunicações', ex: 'B', min: 40, pag: 2 },
  { id: 'GEO_8ANO_FA01_CIDADES_A', tipo: 'FA', bloco: 'Cidades', tema: 'Áreas de fixação humana: as cidades', ex: 'A', min: 45, pag: 5 },
  { id: 'GEO_8ANO_FA02_CIDADES_B', tipo: 'FA', bloco: 'Cidades', tema: 'Áreas de fixação humana: as cidades', ex: 'B', min: 45, pag: 5 },
  { id: 'GEO_8ANO_FA03_RECURSOS_SETOR_PRIMARIO_A', tipo: 'FA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setor primário', ex: 'A', min: 45, pag: 5 },
  { id: 'GEO_8ANO_FA04_RECURSOS_SETOR_PRIMARIO_B', tipo: 'FA', bloco: 'Recursos e setor primário', tema: 'Recursos naturais e setor primário', ex: 'B', min: 45, pag: 5 },
  { id: 'GEO_8ANO_FA05_INDUSTRIA_SERVICOS_TRANSPORTES_A', tipo: 'FA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria, serviços e transportes', ex: 'A', min: 45, pag: 5 },
  { id: 'GEO_8ANO_FA06_INDUSTRIA_SERVICOS_TRANSPORTES_B', tipo: 'FA', bloco: 'Indústria, serviços e transportes', tema: 'Indústria, serviços e transportes', ex: 'B', min: 45, pag: 5 }
];
var AVA = { tipo: 'QA' };

function avaLinha(nome, base, rotulo) {
  var f = 'avaliacao/' + base;
  return '<div class="ava-linha"><span>' + rotulo + '</span><a class="btn p s" href="' + f + '.pdf" target="_blank" rel="noopener" aria-label="PDF, ' + esc(nome) + ', ' + rotulo + '">PDF</a><a class="btn o s" href="' + f + '.docx" download aria-label="Word, ' + esc(nome) + ', ' + rotulo + '">Word</a></div>';
}
function avaCartao(a) {
  var n = a.tema + ', exemplar ' + a.ex;
  return '<article class="imp-cartao ava-cartao"><h3>Exemplar ' + a.ex + '</h3><div class="meta"><span class="etq">' + a.min + ' min</span><span class="etq">' + a.pag + ' páginas</span></div>' +
    avaLinha(n, a.id, 'Turma') + avaLinha(n, a.id + '_ADAPTADA', 'NEE') +
    '<div class="ava-cor"><b>Correção · só professor</b>' + avaLinha(n, a.id + '_CORRECAO', 'Turma') + avaLinha(n, a.id + '_ADAPTADA_CORRECAO', 'NEE') + '</div></article>';
}
function vistaAvaliacao(pc) {
  var l = AVALIACOES.filter(function (a) { return a.tipo === AVA.tipo; }), unicos = function (v, c) { return v.map(function (x) { return x[c]; }).filter(function (x, i, t) { return t.indexOf(x) === i; }); };
  pc.innerHTML = '<div class="filtros">' + [['QA', 'QA'], ['FA', 'Fichas de avaliação']].map(function (t) { return '<button class="chip' + (AVA.tipo === t[0] ? ' on' : '') + '" data-tipo="' + t[0] + '" aria-pressed="' + (AVA.tipo === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<p class="imp-intro">8.º ano. O PDF abre pronto a imprimir (frente e verso) e o Word descarrega-se para mudares o que quiseres. Os exemplares A e B têm perguntas diferentes sobre a mesma matéria.</p>' +
    unicos(l, 'bloco').map(function (b) {
      var x = l.filter(function (a) { return a.bloco === b; });
      return '<h2 class="imp-g">' + esc(b) + '</h2><div class="fic-temas">' + unicos(x, 'tema').map(function (t) { return '<section><h3 class="fic-tema">' + esc(t) + '</h3><div class="fic-cartoes">' + x.filter(function (a) { return a.tema === t; }).map(avaCartao).join('') + '</div></section>'; }).join('') + '</div>';
    }).join('');
  $$('[data-tipo]', pc).forEach(function (b) { b.onclick = function () { AVA.tipo = b.dataset.tipo; vistaAvaliacao(pc); }; });
}
