/* =====================================================================
   APP: navegação e páginas públicas (Início, Quizzes, Ajuda)
   ===================================================================== */
var HOME = { turma: '', grupo: '' };
var TREINO = { u: '', c: '', d: '', n: 10, tempo: false };

/* Ícones de linha do Início e dos menus (24×24, todos com o mesmo traço). */
var ICONES = {
  favoritos: '<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 3 1.1-6.1L3.2 9.6l6.1-.8z"/>',
  caderno: '<path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6zM9 3v18M12 8h4M12 12h4M4 7h3M4 12h3M4 17h3"/>',
  quizzes: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
  jogos: '<path d="M12 3v18M3 12h18M12 3L9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>',
  desafios: '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M2.5 19.5c0-3.4 2.4-5.5 5.5-5.5s5.5 2.1 5.5 5.5M15.5 14.4c3-.6 6 1 6 4.6"/>',
  bingo: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
  mapas: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.6 4 5.6 4 9s-1 6.4-4 9c-3-2.6-4-5.6-4-9s1-6.4 4-9z"/>',
  portugal: '<path d="M12 3l9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5"/>',
  lugares: '<path d="M4 7h4l1.5-2.5h5L16 7h4a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
  videos: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
  fichas: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  espacos: '<path d="M4 20h16M5 16l1-4L15.5 2.5l3 3L9 15z"/>',
  cartoes: '<rect x="3" y="6.5" width="11" height="14" rx="1.6"/><path d="M8 3.5h11a2 2 0 0 1 2 2v11M6 17l2.5-7 2.5 7M6.9 14.8h3.2"/>',
  desenhos: '<path d="M4 20l1.2-4.6L16 4.6a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8 4 20zM14 6.6l3.4 3.4"/>',
  bandeiras: '<path d="M5 21V4M5 4.5c4-2 7 2 14 0v9.5c-7 2-10-2-14 0"/>',
  voz: '<path d="M4 5h16v11h-8l-4.5 4V16H4zM8 9h8M8 12.3h5"/>',
  imprimir: '<path d="M9 4L3.5 6v14L9 18l6 2 5.5-2V4L15 6zM9 4v14M15 6v14"/>'
};
function icone(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONES[k] + '</svg>'; }

/* Fotografias do Início (Wikimedia Commons, livres de direitos). A primeira é a do topo. */
var FOTO_TOPO = { alt: 'Ponte 25 de Abril iluminada à noite, com o Cristo Rei ao fundo e as casas de Lisboa à frente',
  foto: { autor: 'Alexkom000', licenca: 'CC BY 4.0', pagina: 'https://commons.wikimedia.org/wiki/File:2025-08-09_View_of_the_25_de_Abril_Bridge_at_night_1.jpg' } };
var ALCANTARA = [
  { id: 'alcantara-1700', n: 'Cerca de 1700', q: 'A ponte e a ribeira de Alcântara, num painel de azulejos.', alt: 'Painel de azulejos azuis e brancos com a antiga ponte de Alcântara, barcos e casas',
    foto: { autor: 'RickMorais', licenca: 'CC BY-SA 4.0', pagina: 'https://commons.wikimedia.org/wiki/File:Ponte_de_Alc%C3%A2ntara_(Grande_Panorama_de_Lisboa,_MNAz).png' } },
  { id: 'alcantara-1830', n: 'Cerca de 1830', q: 'O vale e o aqueduto, desenhados por André Monteiro da Cruz.', alt: 'Desenho antigo do vale de Alcântara, com o Aqueduto das Águas Livres',
    foto: { autor: 'GualdimG', licenca: 'CC BY-SA 4.0', pagina: 'https://commons.wikimedia.org/wiki/File:Vista_do_vale_de_Alc%C3%A2ntara,_Lisboa,_c._1830,_MNAA_01.jpg' } },
  { id: 'alcantara-1917', n: '1917', q: 'Um comboio com soldados chega ao cais de Alcântara.', alt: 'Fotografia antiga a preto e branco de um comboio com soldados junto ao cais de Alcântara',
    foto: { autor: 'Joshua Benoliel', licenca: 'Domínio público', pagina: 'https://commons.wikimedia.org/wiki/File:1917_-_Chegada_ao_cais_de_Alc%C3%A2ntara_(Lisboa,Portugal)_de_um_transporte_de_tropas.jpg' } },
  { id: 'alcantara-hoje', n: 'Hoje', q: 'Na Doca de Santo Amaro, os armazéns do porto são agora restaurantes.', alt: 'Esplanadas em antigos armazéns da Doca de Santo Amaro, com a Ponte 25 de Abril ao fundo',
    foto: { autor: 'DimiTalen', licenca: 'CC0', pagina: 'https://commons.wikimedia.org/wiki/File:Restaurants,_Doca_de_Santo_Amaro,_Lisbon,_2010.jpg' } }
];
function inicioAlcantara() {
  return '<section class="alc"><div class="wrap"><h2>Alcântara, ontem e hoje</h2><div class="alc-g">' + ALCANTARA.map(function (f) {
    return '<figure><img src="img/inicio/' + f.id + '.jpg" width="640" height="427" loading="lazy" alt="' + esc(f.alt) + '"><figcaption><b>' + esc(f.n) + '</b><span>' + esc(f.q) + '</span><small>' + creditoFoto(f.foto) + '</small></figcaption></figure>';
  }).join('') + '</div></div></section>';
}

function render() {
  var r = (location.hash || '#inicio').slice(1) || 'inicio', parte = '';
  if (r.indexOf('caderno/') === 0) { parte = r.slice(8); r = 'caderno'; }
  if (r.indexOf('arrastar/') === 0) { parte = r.slice(9); r = 'arrastar'; }
  if (r.indexOf('cartoes/') === 0) { parte = r.slice(8); r = 'cartoes'; }
  if (r.indexOf('desafios/') === 0) { parte = r.slice(9); r = 'desafios'; }
  if (r.indexOf('bandeiras/') === 0) { parte = r.slice(10); r = 'bandeiras'; }
  if (r.indexOf('desenhos/') === 0) { parte = r.slice(9); r = 'desenhos'; }
  if (r === 'praticar' || r === 'atividades') r = 'quizzes';
  if (r === 'murdoku') r = 'fichas';
  if (r === 'aulas') r = 'favoritos';
  if (['inicio', 'favoritos', 'quizzes', 'mapas', 'portugal', 'imprimir', 'bandeiras', 'desenhos', 'caderno', 'fichas', 'bingo', 'espacos', 'cartoes', 'arrastar', 'desafios', 'lugares', 'videos', 'links', 'professor', 'ajuda'].indexOf(r) < 0) r = 'inicio';
  menuMarcar(r === 'desafios' ? 'arrastar' : r);
  if (r !== FAV.voltar) FAV.voltar = '';
  if (r !== 'favoritos') FAV.saiu = null;
  var app = $('#app');
  if (r !== 'imprimir') IMP.sel = '';
  if (r !== 'fichas') MUR.sel = '';
  if (r !== 'bingo') BING.ver = '';
  if (r !== 'espacos') ESP.ver = false;
  cadChip(r);
  if (r !== 'arrastar') arrFechar();
  if (r !== 'desafios') desFechar();
  if (r === 'inicio') renderInicio(app);
  else if (r === 'favoritos') renderFavoritos(app);
  else if (r === 'quizzes') renderQuizzes(app);
  else if (r === 'mapas') renderMapas(app);
  else if (r === 'portugal') renderPortugal(app);
  else if (r === 'imprimir') renderImprimir(app);
  else if (r === 'bandeiras') renderBandeiras(app, parte);
  else if (r === 'desenhos') renderDesenhos(app, parte);
  else if (r === 'caderno') renderCaderno(app, parte);
  else if (r === 'fichas') renderFichas(app);
  else if (r === 'bingo') renderBingo(app);
  else if (r === 'arrastar') renderArrastar(app, parte);
  else if (r === 'desafios') renderDesafios(app, parte);
  else if (r === 'espacos') renderEspacos(app);
  else if (r === 'cartoes') renderCartoes(app, parte);
  else if (r === 'lugares') renderLugares(app);
  else if (r === 'videos') renderVideos(app);
  else if (r === 'links') renderLinks(app);
  else if (r === 'professor') renderProfessor(app);
  else renderAjuda(app);
  $('#modoDados').textContent = { nuvem: 'Dados guardados na conta do professor', firebase: 'Dados guardados na nuvem', cache: 'Sem ligação: a usar a última cópia deste computador', local: 'Dados guardados neste navegador' }[Dados.modo];
  if (Dados.modo === 'cache' && r !== 'professor') { var av = document.createElement('div'); av.className = 'wrap'; av.innerHTML = '<p class="aviso">Sem ligação à base de dados. Estás a usar a última cópia guardada neste computador. Os resultados ficam guardados aqui e são enviados mais tarde.</p>'; app.prepend(av); }
}

/* O ano vem das perguntas e dos temas: um quiz ligado ao Caderno de dois anos aparece nos dois. */
function quizInfo(q) { var t = temasDoQuiz(q), a = anosDoQuiz(q); return { q: q, temas: t, anos: a.concat(anosDosTemas(t).filter(function (x) { return a.indexOf(x) < 0; })) }; }
/* A ordem em que a matéria é dada em cada ano (a do índice do manual e do Caderno), como nas Fichas de aula.
   Um quiz que não esteja aqui (por exemplo, feito na Área do professor) entra sozinho a seguir aos do seu tema. */
var QUIZ_ORDEM = {
  7: [/* paisagem e mapas */ 'z23', 'z24', 'z13', 'z48', /* localização */ 'z14', 'z15', 'z22', 'z12', 'z49', 'z16',
    /* clima e biomas */ 'z25', 'z26', 'z50', /* relevo, rios e litoral */ 'z27', 'z28', 'z29', 'z51', 'z33', 'z30'],
  8: [/* população e migrações */ 'z09', 'z01', 'z44', 'z07', /* cidades */ 'z17', 'z02', 'z18', 'z22', 'z12', 'z06', 'z03', 'z19', 'z20', 'z04', 'z31', 'z05', 'z21', 'z45', 'z32', 'z08', 'z11',
    /* recursos e setores */ 'z34', 'z10', /* agricultura e pesca */ 'z35', 'z36', 'z37', 'z46', /* indústria */ 'z38', 'z43', /* comércio e turismo */ 'z39', /* transportes */ 'z40', 'z47', 'z42', 'z41']
};
function quizzesPorOrdem(l, ano) {
  var ordem = QUIZ_ORDEM[ano] || [], ts = TEMAS.filter(function (t) { return t.ano === ano; }).map(function (t) { return t.id; });
  /* O último tema do quiz, pela ordem do ano: uma revisão só serve depois de tudo dado. */
  var tema = function (x) { return Math.max.apply(null, [-1].concat(x.temas.map(function (t) { return ts.indexOf(t); }))); };
  var lugar = function (x) {
    var i = ordem.indexOf(x.q.id), t = tema(x); if (i >= 0) return i;
    if (t < 0) return 1000;
    return l.reduce(function (m, y) { var k = ordem.indexOf(y.q.id); return k > m && tema(y) <= t ? k : m; }, -1) + 0.5 + t / 100;
  };
  return l.map(function (x, i) { return { x: x, p: lugar(x), i: i }; }).sort(function (a, b) { return a.p - b.p || a.i - b.i; }).map(function (y) { return y.x; });
}
function cartaoQuiz(q) {
  var ps = perguntasDoQuiz(q), tipos = tiposDoQuiz(q);
  return '<article class="cartao">' + favBt('quiz:' + q.id, q.titulo) + '<h3>' + esc(q.titulo) + '</h3><p>' + esc(q.descricao || '') + '</p>' +
    '<div class="meta"><span class="etq">' + ps.length + ' perguntas</span>' + tipos.map(function (t) { return '<span class="etq">' + TIPOS[t].n + '</span>'; }).join('') + '</div>' +
    '<div class="acoes"><button class="btn p" data-proj="' + q.id + '">Projetar</button><button class="btn o" data-treino="' + q.id + '" title="Fazer o quiz sozinho, com correção imediata">Experimentar</button></div></article>';
}
function ligarCartoes(el) {
  $$('[data-proj]', el).forEach(function (b) { b.onclick = function () { prepararSessao(b.dataset.proj); }; });
  $$('[data-treino]', el).forEach(function (b) { b.onclick = function () { var q = getQuiz(b.dataset.treino); iniciarTreino(q, perguntasDoQuiz(q), false); }; });
}

/* Tudo o que o site tem, pelo uso: projetar na aula ou imprimir antes dela.
   Daqui saem os dois menus e o Início. [endereço, ícone, nome, descrição] */
var ATALHOS = {
  projetar: [
    ['#mapas', 'mapas', 'Mapa interativo', 'Continentes, biomas, população, economia e outros.'],
    ['#portugal', 'portugal', 'Mapa de Portugal', 'Liga camadas: comboios, rios, castelos.'],
    ['#quizzes', 'quizzes', 'Quizzes', 'Com equipas ou com a turma toda.'],
    ['#arrastar', 'jogos', 'Jogos', 'Jogos rápidos e desafios em grupo.'],
    ['#bingo', 'bingo', 'Bingo de conceitos', 'Definições no quadro, cartões na mesa.'],
    ['#videos', 'videos', 'Vídeos', 'Curtos, com uma pergunta para a turma.'],
    ['#lugares', 'lugares', 'Lugares', 'Fotografias de sítios reais.'],
    ['#caderno', 'caderno', 'Caderno', 'A matéria para passar do quadro.']
  ],
  imprimir: [
    ['#fichas', 'fichas', 'Fichas de aula', 'Com soluções. Inclui os Murdokus.'],
    ['#imprimir', 'imprimir', 'Mapas', 'Mudos, com nomes ou para escrever os nomes.'],
    ['#bandeiras', 'bandeiras', 'Bandeiras', 'Para pintar. Uma por folha A4, para a parede.'],
    ['#desenhos', 'desenhos', 'Desenhos', 'Para pintar. Monumentos, Lisboa e animais.'],
    ['#cartoes', 'cartoes', 'Cartões', 'De resposta, do porta-voz e do bingo.'],
    ['#espacos', 'espacos', 'Caderno com espaços', 'A matéria para completar.']
  ]
};
/* Os Links têm entrada própria no menu; no Início, os três primeiros abrem logo (pedido do Nuno, 23 e 28/12/2026). */
function inicioLinks() {
  return '<div class="ini-links"><h3>Links</h3><div>' + LINKS.slice(0, 3).map(function (l) { return '<a class="btn" href="' + esc(l.u) + '" target="_blank" rel="noopener">' + esc(l.t) + '</a>'; }).join('') + '<a class="btn o" href="#links">Ver todos os links</a></div></div>';
}
/* No Início só está o essencial; o resto abre-se pelos menus (pedido do Nuno, 24/12/2026). */
var FORA_DO_INICIO = ['#caderno', '#espacos', '#bingo', '#cartoes', '#bandeiras', '#desenhos', '#videos'];
/* Os Favoritos estão na secção Professor, no lugar das Aulas preparadas (pedido do Nuno, 28/12/2026), e têm atalho no Início. */
var ATALHO_FAVORITOS = ['#favoritos', 'favoritos', 'Favoritos', 'O que escolheste para as próximas aulas.'];
/* A seguir vêm estes, por esta ordem; os outros seguem a ordem do menu. */
var PRIMEIRO_NO_INICIO = ['#quizzes', '#arrastar'];
/* Página "Cartões" do menu Imprimir: uma entrada, com os tipos lá dentro (pedido do Nuno, 28/12/2026). */
var CARTOES = [
  ['#cartoes/resposta', 'cartoes', 'Cartões de resposta', 'A, B, C e D, para cada grupo.'],
  ['#cartoes/porta-voz', 'voz', 'Cartões do porta-voz', 'Frases para começar a falar.'],
  ['#bingo', 'bingo', 'Cartões do bingo', 'Escolhe o tema e imprime.']
];
function atalhoHtml(a) { return '<a class="atalho" href="' + a[0] + '"><span class="ic">' + icone(a[1]) + '</span><span><h3>' + a[2] + '</h3><p>' + a[3] + '</p></span></a>'; }
function renderCartoes(app, parte) {
  if (parte === 'resposta') return renderLadoCartoes(app, 'letras');
  if (parte === 'porta-voz') return renderLadoCartoes(app, 'voz');
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Cartões</h1></div><div class="atalhos">' + CARTOES.map(atalhoHtml).join('') + '</div></div>';
}
function renderInicio(app) {
  var grupo = function (l, fim) {
    return '<div class="atalhos' + (fim ? '' : ' dois') + '">' + l.filter(function (a) { return FORA_DO_INICIO.indexOf(a[0]) < 0; }).map(atalhoHtml).join('') + (fim || '') + '</div>';
  };
  app.innerHTML =
    '<section class="hero"><img class="hero-f" src="img/inicio/topo.jpg" srcset="img/inicio/topo-p.jpg 900w, img/inicio/topo.jpg 1920w" sizes="100vw" alt="' + esc(FOTO_TOPO.alt) + '" fetchpriority="high"><div class="wrap"><img class="hero-s" src="img/simbolo-escola.png" width="96" height="94" alt="Símbolo do Agrupamento de Escolas Francisco de Arruda"><div><h1>Geografia</h1><p>3.º ciclo · Agrupamento de Escolas Francisco de Arruda</p></div></div><small class="hero-c">' + creditoFoto(FOTO_TOPO.foto) + '</small></section>' +
    '<section class="sec inicio"><div class="wrap"><h2>Projetar na aula</h2>' + grupo([ATALHO_FAVORITOS].concat(PRIMEIRO_NO_INICIO.map(function (h) { return ATALHOS.projetar.filter(function (a) { return a[0] === h; })[0]; }).concat(ATALHOS.projetar.filter(function (a) { return PRIMEIRO_NO_INICIO.indexOf(a[0]) < 0; }))), inicioLinks()) + '<h2>Imprimir antes da aula</h2>' + grupo(ATALHOS.imprimir) + '</div></section>' + inicioAlcantara();
}

/* ---------------- Menus Projetar e Imprimir ---------------- */
function menuFechar() { $$('[data-menu]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); b.nextElementSibling.hidden = true; }); }
function menuMarcar(r) {
  menuFechar();
  var on = function (a, sim) { a.classList.toggle('on', sim); if (sim) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); };
  $$('.top nav a').forEach(function (a) { on(a, a.getAttribute('href') === '#' + (r === 'favoritos' ? 'professor' : r)); });
  var dono = Object.keys(ATALHOS).filter(function (k) { return ATALHOS[k].some(function (a) { return a[0] === '#' + r; }); })[0];
  $$('[data-menu]').forEach(function (b) { b.classList.toggle('on', b.dataset.menu === dono); });
}
$$('[data-menu]').forEach(function (b) {
  var l = b.nextElementSibling;
  l.innerHTML = ATALHOS[b.dataset.menu].map(function (a) { return '<a href="' + a[0] + '">' + icone(a[1]) + a[2] + '</a>'; }).join('');
  b.onclick = function () { var abre = l.hidden; menuFechar(); l.hidden = !abre; b.setAttribute('aria-expanded', String(abre)); };
  /* Fecha também quando se escolhe a página que já está aberta. */
  l.onclick = function (e) { if (e.target.closest('a')) menuFechar(); };
});
document.addEventListener('click', function (e) { if (!e.target.closest('.mn')) menuFechar(); });
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  var b = $('[data-menu][aria-expanded=true]'); if (b) { menuFechar(); b.focus(); }
});

function renderQuizzes(app) {
  var turmas = cfg().turmas, t = TREINO;
  var todos = todosQuizzes().filter(function (q) { return perguntasDoQuiz(q).length && (!HOME.turma || (q.turmas || []).indexOf(HOME.turma) >= 0); }).map(quizInfo);
  /* Um grupo por ano, com os quizzes pela ordem da matéria. O que serve dois anos aparece nos dois; o que não tem ano fica em "Outros". */
  var grupos = ANOS.concat(0).map(function (a) { return { id: String(a), n: a ? a + '.º ano' : 'Outros', l: quizzesPorOrdem(todos.filter(function (x) { return a ? x.anos.indexOf(a) >= 0 : !x.anos.length; }), a) }; }).filter(function (g) { return g.l.length; });
  if (!grupos.some(function (g) { return g.id === HOME.grupo; })) HOME.grupo = '';
  var falhas = turmas.filter(function (x) { return !HOME.turma || x === HOME.turma; }).map(function (x) { return [x, falhadasDaTurma(x).length]; }).filter(function (x) { return x[1]; });
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Quizzes</h1></div>' +
    '<p class="imp-intro"><b>Projetar</b> abre o quiz para a turma, com equipas. <b>Experimentar</b> deixa-te fazê-lo sozinho, com correção imediata, para preparar a aula.</p>' +
    '<div class="filtro"><div class="filtro-l curta">' + gruposChips(grupos.map(function (g) { return [g.id, g.n]; }), HOME.grupo) + '<label class="filtro-t">Turma <select id="qT"><option value="">Todas</option>' + turmas.map(function (x) { return '<option' + (HOME.turma === x ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></label></div></div>' +
    (falhas.length ? '<div class="falhas"><b>Repetir o que a turma falhou:</b>' + falhas.map(function (x) { return '<button class="btn o s" data-falha="' + esc(x[0]) + '">' + esc(x[0]) + ' (' + x[1] + (x[1] === 1 ? ' pergunta' : ' perguntas') + ')</button>'; }).join('') + '</div>' : '') +
    (grupos.length ? grupos.filter(function (g) { return !HOME.grupo || g.id === HOME.grupo; }).map(function (g) {
      return '<h2 class="imp-g fic-ano">' + g.n + '</h2><div class="grelha">' + g.l.map(function (x) { return cartaoQuiz(x.q); }).join('') + '</div>';
    }).join('') : '<div class="vazio">Ainda não há quizzes para esta turma.</div>') +
    '<details class="cartao treino-box"' + (t.aberto ? ' open' : '') + ' id="tBox"><summary>Experimentar perguntas soltas, por tema e dificuldade</summary><div class="linha2" style="align-items:end">' +
    '<label class="campo"><span>Tema</span><select id="tU">' + opcoesUnidades(t.u, true) + '</select></label>' +
    '<label class="campo"><span>Conteúdo</span><select id="tC">' + opcoesConteudos(t.u, t.c, true) + '</select></label>' +
    '<label class="campo"><span>Dificuldade</span><select id="tD"><option value="">Qualquer</option>' + [1, 2, 3].map(function (d) { return '<option value="' + d + '"' + (t.d === String(d) ? ' selected' : '') + '>' + DIF[d] + '</option>'; }).join('') + '</select></label>' +
    '<label class="campo"><span>Perguntas</span><select id="tN">' + [5, 10, 15, 20].map(function (n) { return '<option' + (t.n === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label></div>' +
    '<label style="margin-bottom:12px;display:block"><input type="checkbox" id="tT"' + (t.tempo ? ' checked' : '') + '> Contra o relógio (20 segundos por pergunta)</label><div class="acoes"><button class="btn p" id="tGo">Começar</button><span id="tInfo" style="color:var(--ink2);align-self:center"></span></div></details>' + '</div>';
  gruposLigar(app, function (g) { HOME.grupo = g; renderQuizzes(app); });
  $('#qT').onchange = function () { HOME.turma = this.value; renderQuizzes(app); };
  $$('[data-falha]', app).forEach(function (b) { b.onclick = function () { prepararSessao(quizFalhadas(b.dataset.falha)); }; });
  var info = function () { var n = filtrarPerguntas({ u: t.u, c: t.c, d: t.d, t: '', x: '' }).length; $('#tInfo').textContent = n + ' perguntas disponíveis'; };
  $('#tBox').ontoggle = function () { t.aberto = this.open; };
  $('#tU').onchange = function () { t.u = this.value; t.c = ''; t.aberto = true; renderQuizzes(app); };
  $('#tC').onchange = function () { t.c = this.value; info(); };
  $('#tD').onchange = function () { t.d = this.value; info(); };
  $('#tN').onchange = function () { t.n = +this.value; };
  $('#tT').onchange = function () { t.tempo = this.checked; };
  $('#tGo').onclick = function () {
    var l = baralhar(filtrarPerguntas({ u: t.u, c: t.c, d: t.d, t: '', x: '' })).slice(0, t.n);
    if (!l.length) { toast('Não há perguntas com estas escolhas.'); return; }
    iniciarTreino({ id: 'treino', titulo: 'Treino' + (t.c ? ': ' + t.c : t.u ? ': ' + nomeUnidade(t.u) : '') }, l, t.tempo);
  };
  info(); ligarCartoes(app);
}

function renderAjuda(app) {
  var sec = function (t, c) { return '<section style="margin-bottom:28px"><h2 style="font-size:24px">' + t + '</h2>' + c + '</section>'; };
  app.innerHTML = '<div class="wrap sec" style="max-width:860px"><h1 style="font-size:clamp(30px,4vw,44px)">Ajuda</h1>' +
    sec('Usar na aula', '<ol><li>Liga o computador ao projetor e abre o endereço do site no navegador (Chrome ou Edge).</li><li>Em <b>Projetar</b> → <b>Quizzes</b>, escolhe o ano e carrega em <b>Projetar</b> no quiz que queres.</li><li>Escolhe a turma, se jogam em <b>equipas</b> (2 a 6) ou a <b>turma toda</b>, e o tempo por pergunta. Pelo meio entram algumas perguntas de cultura geral ligadas ao tema (podes tirá-las em <b>Mais opções</b>).</li><li>Lê a pergunta. Quando quiseres, carrega em <b>Mostrar resposta</b>: aparece a resposta certa e a explicação.</li><li>Marca as equipas que acertaram (ou se a turma acertou) e passa à seguinte. No fim aparece a classificação.</li><li>Se houve perguntas em que ninguém acertou, carrega em <b>Repetir as que falharam</b>. Também podes repeti-las noutra aula: na página <b>Quizzes</b> aparece um botão com o nome da turma. Para veres as que ficaram de outros computadores, entra na Área do professor.</li></ol>' +
      '<p>Se um aluno disser a resposta, podes clicar nela antes de a revelar: fica marcada e o site sugere logo se a turma acertou.</p>' +
      '<table class="t"><tbody><tr><td><kbd>→</kbd> ou <kbd>Espaço</kbd></td><td>Mostra a resposta; se já estiver à vista, passa à seguinte</td></tr><tr><td><kbd>←</kbd></td><td>Volta à pergunta anterior</td></tr><tr><td><kbd>R</kbd></td><td>Mostra a resposta (nos turnos, se a equipa ainda não respondeu, conta como ninguém acertou)</td></tr><tr><td><kbd>L</kbd></td><td>Lê a pergunta em voz alta (outra vez para parar). Também há o botão 🔊 Ouvir</td></tr><tr><td><kbd>T</kbd></td><td>Inicia ou pausa o cronómetro</td></tr><tr><td><kbd>F</kbd></td><td>Ecrã inteiro</td></tr><tr><td><kbd>Esc</kbd></td><td>Sair da atividade</td></tr></tbody></table>' +
      '<p>Funciona bem com um comando de apresentações sem fios (as setas avançam e recuam).</p>') +
    sec('Preparar uma aula com os favoritos', '<ol><li>Em casa, carrega na estrela dos recursos que queres usar: quizzes, jogos, apontamentos do Caderno e vídeos. Os vídeos do manual estão no Caderno, em <b>Recursos</b>. Na primeira vez é preciso entrares com a tua conta Google.</li><li>O favorito vai para a lista do 7.º ou do 8.º ano. Se servir para os dois, o site pergunta-te em qual fica.</li><li>Na sala, abre <b>Favoritos</b> no Início. Não precisas de entrar na conta. Com as setas ← e → mudas a ordem.</li><li>Depois da aula, carrega outra vez na estrela para tirares o que já deste.</li></ol><p>Os favoritos são os mesmos para todos os professores que usam o site.</p>') +
    sec('Tipos de atividade', '<ul><li><b>Escolha múltipla</b> e <b>Verdadeiro ou falso</b>.</li><li><b>Resposta rápida</b>: a pergunta aparece, os alunos respondem no caderno ou no quadro branco, tu mostras a resposta e marcas quem acertou.</li><li><b>Mapa</b>: clicar num país ou no sítio de uma cidade, no mapa-mundo, no mapa de Portugal (distritos) ou no mapa da Área Metropolitana de Lisboa (concelhos). Usa + e − para aproximar.</li><li><b>Imagens</b>: as perguntas de escolha múltipla, verdadeiro ou falso, resposta rápida e caça ao erro podem ter uma ilustração do site ou uma fotografia tua.</li><li><b>Gráfico ou tabela</b>: ler barras, linhas, pirâmides etárias ou tabelas e responder.</li><li><b>Caça ao erro</b>: encontrar a palavra errada na frase e escolher a correção.</li><li><b>Qual é o intruso?</b>: quatro palavras, e uma não pertence ao grupo. A equipa diz qual é e explica porquê. Estão nos quizzes, por tema.</li><li><b>Desafio relâmpago</b>: qualquer quiz com 10 ou 20 segundos e resposta automática no fim do tempo.</li></ul>') +
    sec('De que lado estás?', '<ol><li>Em <b>Projetar</b> → <b>Jogos</b> → <b>De que lado estás?</b>, imprime os cartões uma vez. Cada ilha (grupo de mesas) recebe os cartões A, B, C e D e um cartão do porta-voz.</li><li>Escolhe uma frase. Em <b>Debater</b>, diz quantas ilhas há e põe o relógio a contar. Se uma ilha estiver parada, carrega em <b>Dar uma ideia para cada lado</b>.</li><li>Em <b>Cartões</b>, as ilhas levantam o cartão ao mesmo tempo e tu marcas a letra de cada uma.</li><li>Em <b>Defender</b>, dá a palavra a uma ilha de cada vez. Só fala o porta-voz.</li><li>Em <b>E se…?</b> aparece uma pergunta nova. As ilhas voltam a levantar o cartão e vê-se quem mudou de ideias.</li></ol><p>Não há resposta certa: todos os lados se podem defender. As posições não ficam guardadas.</p><p>Em <b>Imprimir</b> → <b>Cartões</b> tens os mesmos em separado: os de resposta (A, B, C e D) e os do porta-voz.</p>') +
    sec('Desafios em grupo', '<ol><li>Em <b>Projetar</b> → <b>Jogos</b>, carrega em <b>Abrir os desafios em grupo</b>. Alguns têm mais do que um nível. Ao lado de <b>Folha</b>, abre a folha do nível que queres e imprime uma por grupo. Ao lado de <b>Guia</b> tens as soluções, os erros mais prováveis e ideias para o debate, para leres antes da aula.</li><li>Ao lado de <b>Projetar</b>, carrega no mesmo nível. No ecrã <b>Problema</b>, escolhe quantos grupos há, o dinheiro e quem ganha.</li><li>Em <b>Dados</b>, os grupos debatem e escrevem a decisão na folha. Podes pôr o relógio a contar 5, 10 ou 15 minutos.</li><li>Em <b>Folhas</b>, copia o que está nos quadrados «A nossa decisão» de cada folha e carrega em Enter. No ecrã só aparecem pontos.</li><li>Em <b>Resultados</b>, carrega em <b>Mostrar as soluções</b>: aparecem todas ao mesmo tempo. Cada porta-voz defende a do seu grupo. Podes mudar a regra para ganhar e ver se o vencedor muda, ou pôr a turma a votar.</li></ol><p>Uma solução que não cumpra as regras também aparece, com a razão, mas não ganha. No desafio <b>O mar é de todos</b>, os grupos entregam-te um papel por ano, cortado do fim da folha, e só no fim se vê quem pescou o quê. As decisões ficam guardadas só no computador onde foram registadas.</p>') +
    sec('Encontrar o que queres', '<p>O menu tem dois grupos: <b>Projetar</b>, com o que se usa na aula, e <b>Imprimir</b>, com as folhas A4. Em <b>Links</b> estão os sítios de fora: Google Maps, Google Earth, IPMA e outros. No Início estão só os mais usados: o Caderno e o Bingo abrem-se pelo menu.</p><p>Em <b>Quizzes</b>, <b>Jogos</b> e <b>Fichas de aula</b>, escolhe o ano. Dentro de cada ano, tudo segue a ordem em que a matéria é dada. Para voltares a ver tudo, carrega em <b>Tudo</b>.</p>') +
    sec('Mapa interativo, Lugares, mapas para imprimir e fichas', '<ul><li><b>Mapa interativo</b>: o mapa-mundo por cores (continentes, biomas, relevo e rios, natalidade, setores de atividade…). Passa a seta por um país, uma cidade ou um rio (ou toca) para ver o nome e o valor. Nas zonas climáticas e nos biomas, carrega num nome da legenda para o destacar. Podes comparar dois mapas e esconder os nomes.</li><li><b>Mapa de Portugal</b>: as camadas estão arrumadas por temas (Clima, Natureza, População, Economia…). Abre um tema, liga uma camada e junta outra, do mesmo tema ou de outro, para comparar. O × tira uma camada. Em “Para começar” e dentro de cada tema há ideias prontas, com uma pergunta para a turma. Com os rios ligados, carrega no nome de um rio para o destacar. Clica no mapa para saber o nome.</li><li><b>Lugares</b>: fotos de sítios reais. Clica na foto para a projetar em ecrã inteiro e usa as setas para passar à seguinte. “Ver no mapa” abre o Google Maps em satélite. Em “Lisboa que mudou” cada sítio diz o que era antes e o que é hoje. Em “Paisagens do mundo”, “Esconder nomes” baralha as fotos e esconde o nome e o mapa: os alunos adivinham e tu carregas em “Mostrar resposta”.</li><li><b>Mapas</b> (em Imprimir): escolhe o mapa, “Mudo” ou “Com nomes”, e carrega em Imprimir. Para os alunos escreverem os nomes (países, capitais, distritos…), abre a folha “Com ajuda”, que traz uma caixa com os nomes, ou “Sem ajuda”. “Soluções” é a do professor.</li><li><b>Bandeiras</b> (em Imprimir), para pintar: cada bandeira ocupa uma folha A4. Clica numa para abrir a folha, ou em “Abrir todas” para teres o continente inteiro num só documento. Depois, se quiseres, imprime.</li><li><b>Fichas de aula</b>: folhas A4 por ano e tema. “Ficha” abre a folha dos alunos, “Soluções” a do professor e “Word” descarrega a ficha para editares. Os Murdokus também estão aqui: projeta primeiro “Como se joga” e depois imprime um caso.</li></ul>') +
    sec('Apontamentos de caderno', '<p>Em <b>Caderno</b> está o índice dos manuais do 7.º e do 8.º ano. Escolhe o ano e clica numa parte para a projetar: aparece a matéria que os alunos passam para o caderno. A letra ajusta-se ao ecrã.</p><table class="t"><tbody><tr><td><kbd>→</kbd> e <kbd>←</kbd></td><td>Parte seguinte e parte anterior</td></tr><tr><td><kbd>F</kbd></td><td>Ecrã inteiro</td></tr></tbody></table><p>“Ver tudo seguido” mostra o documento completo, que podes imprimir para quem faltou.</p><p>O botão <b>Recursos</b> abre o que há no site sobre essa parte: quizzes, mapas, fotografias, fichas, bingo e sítios para ver no Google Maps e no Google Earth. Para regressar, carrega em “Voltar ao caderno”.</p><p>O botão <b>Completar</b> tapa algumas palavras do texto. Um aluno de cada vez vem ao computador e arrasta uma palavra para o espaço certo (ou clica na palavra e depois no espaço). Se errar, aparece uma pista. No fim fica o texto completo, para a turma passar.</p><p>Em <b>Imprimir</b> → <b>Caderno com espaços</b> tens a mesma matéria para completar, com uma caixa de palavras e as soluções. Serve para quem faltou ou demora muito a copiar.</p>') +
    sec('Bingo de conceitos', '<ol><li>Em <b>Projetar</b> → <b>Bingo de conceitos</b>, escolhe o tema e imprime os cartões. Cada folha A4 tem dois ou quatro cartões para cortar.</li><li>Carrega em <b>Projetar o jogo</b>. Aparece uma definição e os alunos procuram a palavra no cartão.</li><li>Carrega em <b>Mostrar a palavra</b> para confirmar e segue para a definição seguinte. Também funcionam as setas <kbd>→</kbd> e <kbd>←</kbd>.</li><li>Quando alguém gritar bingo, carrega em <b>Verificar cartão</b> e escreve o número do cartão.</li></ol>') +
    sec('Jogos', '<ol><li>Em <b>Projetar</b> → <b>Jogos</b>, escolhe o jogo e o nível, e projeta em ecrã inteiro (tecla <kbd>F</kbd>).</li><li>Chama um aluno de cada vez. Ele arrasta uma peça com o rato para o sítio certo.</li><li>Se acertar, a peça fica lá. Se errar, volta à lista e aparece uma <b>pista</b> em baixo.</li></ol><p>Também dá para clicar na peça e depois no sítio, sem arrastar. <b>Ver solução</b> põe as peças que faltam, a azul. <b>Recomeçar</b> baralha as peças outra vez.</p><p>Em <b>Latitude e longitude</b> (7.º ano), o site pede um ponto, por exemplo 20° N e 20° E, e o aluno clica no mapa. Em “Com ajuda”, duas linhas mostram os números de cada ponto. Em “Ao contrário”, o ponto está marcado e o aluno escolhe as coordenadas. Carrega em <b>Ponto seguinte</b> para chamar outro aluno.</p><p>Em <b>O cofre secreto</b> (7.º ano), cada pista diz onde fica um lugar em relação a outro, por exemplo “a norte do Marquês de Pombal”. O aluno clica no mapa e ganha um algarismo. Com quatro algarismos, o cofre abre. As pistas mudam de jogo para jogo.</p><p>Em <b>Mais ou menos?</b> (7.º e 8.º ano) joga a turma toda, sem sair do lugar. Aparecem dois países, cidades, montanhas ou rios, e os alunos votam de braço no ar: A ou B. Carregas na aposta da turma (ou nas teclas <kbd>A</kbd> e <kbd>B</kbd>) e aparecem os números, com uma frase a explicar. São oito pares, sorteados em cada jogo. Se quiseres que cada grupo diga a sua aposta, carrega só em <b>Ver resposta</b> no fim. A fonte dos dados está por baixo.</p><p>Em <b>Completa o apontamento</b> (7.º e 8.º ano), escolhes uma parte da matéria e aparece o texto do Caderno com espaços. Os alunos arrastam as palavras para o sítio certo. Em “Palavras a mais” há três que não servem. No fim fica o texto completo, para a turma passar.</p><p>Na <b>Imagem mistério</b> (7.º e 8.º ano), a turma responde sentada. Uma imagem está tapada com quadrados numerados: os alunos dizem um número e tu carregas nele, ou em <b>Destapar um quadrado</b>. Quem tiver uma ideia diz o que é e porquê. Se for preciso, dá uma pista, depois outra e, por fim, três hipóteses. Quando souberem, carrega em <b>Mostrar a imagem</b>. No fim há uma pergunta curta.</p><p>Na <b>Corrida de viajantes</b> (7.º e 8.º ano) jogam todos os grupos ao mesmo tempo, com os cartões A, B, C e D do “De que lado estás?”. Cada grupo tem o seu destino e os seus bilhetes, por isso não adianta copiar. Os grupos conversam e põem o cartão na mesa, virado para baixo. Carregas em <b>3, 2, 1… levantar!</b>, os cartões sobem todos ao mesmo tempo, e depois em <b>Ver a resposta</b> e nos grupos que acertaram. Cada resposta certa dá um algarismo. Com quatro, o cofre abre e o grupo escolhe um bilhete para viajar no mapa. Ganha quem chegar primeiro ao seu destino. Se tocar antes disso, carrega em <b>Acabar já</b>: ganha o grupo a quem faltarem menos respostas certas.</p>') +
    sec('Área do professor', '<p>' + (modoContas() ? 'Protegida por início de sessão com Google: só entram as contas de professores autorizadas.' : 'Protegida por um código teu (é uma fechadura simples, para os alunos não entrarem quando o ecrã está projetado; não é uma palavra-passe de segurança).') + ' Lá podes:</p><ul><li>criar, editar, duplicar e apagar perguntas, com pré-visualização;</li><li>montar quizzes à mão ou gerá-los por tema, conteúdo e dificuldade;</li><li>escolher para que turmas é cada quiz;</li><li>ver resultados por turma, os conteúdos com mais dificuldades e exportar para Excel;</li><li>abrir as questões-aula e as fichas de avaliação em <b>Avaliação</b> (PDF, Word, versão NEE e correção);</li><li>descarregar o documento base da escola, em Word, em <b>Documentos</b>;</li><li>em <b>Definições</b>, ver quem tem acesso, mudar as turmas, acrescentar conteúdos e fazer cópias de segurança.</li></ul>') +
    sec('Onde ficam os dados', '<p>' + (modoContas() ? 'Tudo o que crias fica guardado na nuvem (Firebase) e aparece em qualquer computador. Para alterar dados ou ver resultados, entra na Área do professor com a tua conta Google. Para projetar ou treinar não é preciso entrar. Se projetares sem sessão iniciada, os resultados ficam neste computador e são enviados quando entrares.' : Dados.modo === 'nuvem' ? 'Neste momento estás a usar a versão dentro do Claude: tudo o que crias fica guardado na tua conta e aparece em qualquer computador onde entres.' : 'Nesta versão, tudo o que crias fica guardado <b>neste navegador</b>. Para levar para outro computador: Área do professor → Definições → Cópias de segurança → Exportar tudo, e no outro computador, Importar.') + '</p>' +
      '<p>Para que as tuas perguntas apareçam em <b>todos</b> os computadores da escola sem importar nada: exporta o <b>dados.json</b> (Área do professor → Definições → Cópias de segurança) e coloca-o na pasta do site, ao lado do index.html. Se usares o GitHub: no teu repositório, <i>Add file → Upload files</i>, arrasta o dados.json e carrega em <i>Commit changes</i>. Em 1 a 2 minutos o site atualiza.</p>') +
    sec('Privacidade', '<p>O site não pede nomes, e-mails nem contas aos alunos. Só guarda nomes de equipas e quantas respostas certas houve. Não usa publicidade nem estatísticas de visitas.</p>') +
    '</div>';
}

/* ---------------- Arranque ---------------- */
window.addEventListener('hashchange', function () { if (S) return; render(); window.scrollTo(0, 0); });
$('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') fecharModal(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#modal').hidden) { e.stopPropagation(); fecharModal(); } }, true);
(async function () {
  var t = setTimeout(function () { $('#app').innerHTML = '<div class="wrap sec"><p>A carregar os teus dados…</p></div>'; }, 400);
  await iniciarDados();
  clearTimeout(t);
  render();
})();
