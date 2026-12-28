/* =====================================================================
   TEMAS: o filtro por ano e tema da página Vídeos, dos Desafios em grupo, das listas de
   "Completa o apontamento" e "De que lado estás?" e de quem prepara uma aula.
   As páginas Quizzes e Jogos só têm grupos por ano (gruposChips, no fim).
   Um recurso pode ter vários temas e aparece em todos eles.
   Os temas não se escrevem em cada recurso: saem
     - do Caderno ligado (CAD_LIGA e o campo "cad" dos jogos): se um recurso
       está ligado a uma parte do Caderno, tem o tema dessa parte;
     - nos quizzes, também dos conteúdos das perguntas, para apanhar os que
       o professor cria.
   TEMAS: pre = início dos ids das partes do Caderno; cont = conteúdos do
   currículo (js/banco.js); uni = unidades inteiras (9.º ano, sem Caderno);
   bingo = tema do bingo que fica escolhido com este filtro.
   ===================================================================== */
var TEMAS = [
  { id: 'terra', ano: 7, n: 'Paisagem e mapas', pre: ['ter', 'map'], bingo: 'terra', cont: ['Descrição da paisagem', 'Representação da superfície terrestre (mapas e escalas)'] },
  { id: 'localizacao', ano: 7, n: 'Localização', pre: ['loc'], bingo: 'localizacao', cont: ['Localização relativa e absoluta (coordenadas)', 'A Geografia e o território'] },
  { id: 'clima', ano: 7, n: 'Clima e biomas', pre: ['cli', 'bio'], bingo: 'clima', cont: ['Clima: elementos e fatores', 'Climas e formações vegetais'] },
  { id: 'relevo', ano: 7, n: 'Relevo, rios e litoral', pre: ['rel', 'rio', 'lit'], bingo: 'relevo', cont: ['Relevo', 'Rios e bacias hidrográficas', 'Litoral'] },
  { id: 'populacao', ano: 8, n: 'População', pre: ['pop'], bingo: 'populacao', cont: ['Crescimento da população', 'Estrutura etária e pirâmides'] },
  { id: 'migracoes', ano: 8, n: 'Migrações e culturas', pre: ['mob', 'div'], bingo: 'migracoes', cont: ['Mobilidade e migrações', 'Diversidade cultural'] },
  { id: 'cidades', ano: 8, n: 'Cidades e povoamento', pre: ['fix'], bingo: 'fixacao', cont: ['Distribuição da população', 'Espaço rural e espaço urbano', 'Urbanização e áreas metropolitanas', 'Morfologia e funções urbanas', 'Problemas urbanos e qualidade de vida'] },
  { id: 'recursos', ano: 8, n: 'Recursos e setores', pre: ['rec', 'min'], bingo: 'industria', cont: ['Recursos naturais', 'Setores de atividade'] },
  { id: 'primario', ano: 8, n: 'Agricultura e pesca', pre: ['agr', 'gado', 'silv', 'pes'], bingo: 'primario', cont: ['Agricultura', 'Pecuária e floresta', 'Pesca'] },
  { id: 'industria', ano: 8, n: 'Indústria', pre: ['ind'], bingo: 'industria', cont: ['Indústria'] },
  { id: 'comercio', ano: 8, n: 'Comércio e turismo', pre: ['ter', 'com', 'tur'], bingo: 'comercio', cont: ['Serviços e comércio', 'Turismo'] },
  { id: 'transportes', ano: 8, n: 'Transportes', pre: ['tra', 'tel'], bingo: 'comercio', cont: ['Transportes e comunicações'] },
  { id: 'desenvolvimento', ano: 9, n: 'Desenvolvimento', uni: ['d9'] },
  { id: 'riscos', ano: 9, n: 'Riscos e ambiente', uni: ['r9'] }
];
/* O filtro é o mesmo em todas as páginas: quem escolhe "Cidades" nos vídeos já o tem escolhido nos desafios. */
var FILTRO = { ano: 0, tema: '' };

function temaDe(id) { return TEMAS.filter(function (t) { return t.id === id; })[0]; }
function anosDosTemas(l) { return l.map(function (id) { return temaDe(id).ano; }).filter(function (a, i, x) { return x.indexOf(a) === i; }).sort(); }

/* 'quiz:z01' → ['populacao', …], a partir das ligações do Caderno */
var temasLigados = (function () {
  var mapa = null;
  return function (tipo, id) {
    if (!mapa) {
      mapa = {};
      var junta = function (k, t) { var l = mapa[k] = mapa[k] || []; if (l.indexOf(t) < 0) l.push(t); };
      cadPartes().forEach(function (x) {
        var pre = x.p.id.split('-')[0], t = TEMAS.filter(function (y) { return y.ano === x.t.ano && (y.pre || []).indexOf(pre) >= 0; })[0];
        if (!t) return;
        var r = cadRecursos(x.p.id);
        ['quiz', 'fichas', 'murdoku'].forEach(function (k) { (r[k] || []).forEach(function (v) { junta(k + ':' + v, t.id); }); });
        arrDoCaderno(x.p.id).forEach(function (j) { junta('jogo:' + j.id, t.id); });
        desDoCaderno(x.p.id).forEach(function (d) { junta('desafio:' + d.id, t.id); });
      });
    }
    return mapa[tipo + ':' + id] || [];
  };
})();

/* Conta para um tema quem tem pelo menos duas perguntas (ou um quinto do quiz) sobre ele. */
function temasDoQuiz(q) {
  var ps = perguntasDoQuiz(q), min = Math.min(2, ps.length / 5), lig = temasLigados('quiz', q.id);
  return TEMAS.filter(function (t) {
    var n = ps.filter(function (p) { return (t.cont || []).indexOf(p.conteudo) >= 0 || (t.uni || []).indexOf(p.unidade) >= 0; }).length;
    return (n > 0 && n >= min) || lig.indexOf(t.id) >= 0;
  }).map(function (t) { return t.id; });
}

function filtroPassa(anos, temas) { return (!FILTRO.ano || anos.indexOf(FILTRO.ano) >= 0) && (!FILTRO.tema || temas.indexOf(FILTRO.tema) >= 0); }
function filtroNome() { return FILTRO.tema ? temaDe(FILTRO.tema).n : FILTRO.ano ? FILTRO.ano + '.º ano' : ''; }
/* Uma linha por ano. Só aparecem os temas que têm alguma coisa nesta página (e o que estiver escolhido).
   itens: [{ anos, temas }]; inicio: html a seguir ao botão "Tudo"; livre: nada aqui está escolhido (pasta à parte) */
function filtroHtml(itens, inicio, livre) {
  var chip = function (a, t, n, on, cls) { return '<button class="chip' + (cls || '') + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-fa="' + a + '" data-ft="' + t + '">' + esc(n) + '</button>'; };
  var tem = function (t) { return FILTRO.tema === t.id || itens.some(function (x) { return x.temas.indexOf(t.id) >= 0; }); };
  return '<div class="filtro"><div class="filtro-l">' + chip(0, '', 'Tudo', !livre && !FILTRO.ano) + (inicio || '') + '</div>' + ANOS.map(function (a) {
    if (FILTRO.ano !== a && !itens.some(function (x) { return x.anos.indexOf(a) >= 0; })) return '';
    return '<div class="filtro-l" role="group" aria-label="' + a + '.º ano">' + chip(a, '', a + '.º ano', !livre && FILTRO.ano === a && !FILTRO.tema, ' ano') +
      TEMAS.filter(function (t) { return t.ano === a && tem(t); }).map(function (t) { return chip(a, t.id, t.n, !livre && FILTRO.tema === t.id); }).join('') + '</div>';
  }).join('') + '</div>';
}
function filtroLigar(app, redesenhar) {
  $$('[data-fa]', app).forEach(function (b) {
    b.onclick = function () {
      FILTRO.ano = +b.dataset.fa; FILTRO.tema = b.dataset.ft;
      if (FILTRO.tema && temaDe(FILTRO.tema).bingo) BING.tema = temaDe(FILTRO.tema).bingo;
      if (FILTRO.ano === 7 || FILTRO.ano === 8) cadAno(FILTRO.ano);
      var y = $$('.filtro-l', app).map(function (l) { return l.scrollLeft; });
      redesenhar();
      $$('.filtro-l', app).forEach(function (l, i) { l.scrollLeft = y[i] || 0; });
      var n = $('[data-fa="' + b.dataset.fa + '"][data-ft="' + b.dataset.ft + '"]', app); if (n) n.focus({ preventScroll: true });
    };
  });
}
function filtroVazio(que) { return '<div class="vazio">Ainda não há ' + que + ' sobre ' + esc(filtroNome()) + '. Escolhe outro tema ou carrega em “Tudo”.</div>'; }
/* Os botões das páginas Quizzes e Jogos, como nas Fichas de aula: "Tudo" e um por grupo. grupos: [[id, nome]] */
function gruposChips(grupos, atual) {
  return [['', 'Tudo']].concat(grupos).map(function (g) { var on = String(g[0]) === String(atual); return '<button class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-grupo="' + g[0] + '">' + esc(g[1]) + '</button>'; }).join('');
}
function gruposLigar(app, escolher) {
  $$('[data-grupo]', app).forEach(function (b) {
    b.onclick = function () { var g = b.dataset.grupo; escolher(g); var n = $('[data-grupo="' + g + '"]', app); if (n) n.focus({ preventScroll: true }); };
  });
}
