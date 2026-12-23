/* =====================================================================
   APP: navegação e páginas públicas (Início, Quizzes, Ajuda)
   ===================================================================== */
var HOME = { turma: '' };
var TREINO = { u: '', c: '', d: '', n: 10, tempo: false };

var ILUSTRACAO = '<svg viewBox="0 0 600 330" role="img" aria-label="Ponte 25 de Abril sobre o Tejo, vista de Alcântara">' +
  '<g fill="none" stroke="#ffffff" stroke-opacity=".09" stroke-width="1.2"><path d="M-20 60q120-40 240 0t240 0 240 0"/><path d="M-20 90q120-40 240 0t240 0 240 0"/><path d="M-20 30q120-40 240 0t240 0 240 0"/><circle cx="520" cy="70" r="40"/><circle cx="520" cy="70" r="62"/><circle cx="520" cy="70" r="84"/></g>' +
  '<path d="M0 205 L0 150 Q40 128 70 140 Q100 120 130 150 L150 205Z" fill="#12405b"/>' +
  '<path d="M450 205 L470 160 Q520 132 560 150 Q585 140 600 148 L600 205Z" fill="#12405b"/>' +
  '<rect x="0" y="205" width="600" height="125" fill="#0f3a53"/>' +
  '<g fill="none" stroke="#5fb3b3" stroke-opacity=".55" stroke-width="2"><path d="M20 240q15-6 30 0t30 0"/><path d="M230 262q15-6 30 0t30 0 30 0"/><path d="M420 236q15-6 30 0t30 0"/><path d="M100 290q15-6 30 0t30 0 30 0"/><path d="M480 300q15-6 30 0t30 0"/></g>' +
  '<g stroke="#D8432A"><path d="M0 132 Q90 120 177 58 Q300 196 423 58 Q510 120 600 132" fill="none" stroke-width="4"/>' +
  '<g stroke-width="1.5">' + (function () { var s = ''; for (var x = 20; x < 600; x += 16) { var y; if (x < 177) y = 132 - (x / 177) * 74 + Math.sin(x / 177 * Math.PI) * 10; else if (x < 423) { var t = (x - 177) / 246; y = 58 + 4 * 138 * t * (1 - t) * 0.5 + 0; y = 58 + (1 - Math.pow(2 * t - 1, 2)) * 69 + 0; } else y = 58 + ((x - 423) / 177) * 74 - Math.sin((x - 423) / 177 * Math.PI) * 10; s += '<line x1="' + x + '" y1="' + y.toFixed(1) + '" x2="' + x + '" y2="196"/>'; } return s; })() + '</g>' +
  '<rect x="170" y="50" width="14" height="200" fill="#D8432A" stroke="none"/><rect x="416" y="50" width="14" height="200" fill="#D8432A" stroke="none"/>' +
  '<g stroke-width="3"><path d="M170 92h14M170 140h14M416 92h14M416 140h14"/></g></g>' +
  '<rect x="0" y="194" width="600" height="9" fill="#D8432A"/><rect x="0" y="203" width="600" height="3" fill="#8f2a1a"/>' +
  '<g><path d="M70 104c-11 0-19 8-19 18 0 14 19 30 19 30s19-16 19-30c0-10-8-18-19-18z" fill="#fff"/><circle cx="70" cy="122" r="7" fill="#D8432A"/>' +
  '<text x="96" y="118" fill="#fff" font-size="15" font-weight="700" font-family="Archivo,system-ui">EB Francisco de Arruda</text><text x="96" y="136" fill="#fff" fill-opacity=".7" font-size="13" font-family="Archivo,system-ui">Alcântara, Lisboa</text></g>' +
  '<g transform="translate(300 286)"><rect x="-36" y="-10" width="72" height="16" rx="4" fill="#E3A32B"/><rect x="-28" y="-20" width="30" height="10" fill="#178383"/><rect x="4" y="-20" width="24" height="10" fill="#2D5DA8"/></g>' +
  '</svg>';

function render() {
  var r = (location.hash || '#inicio').slice(1) || 'inicio', parte = '';
  if (r.indexOf('caderno/') === 0) { parte = r.slice(8); r = 'caderno'; }
  if (r.indexOf('arrastar/') === 0) { parte = r.slice(9); r = 'arrastar'; }
  if (r === 'praticar' || r === 'atividades') r = 'quizzes';
  if (r === 'murdoku') r = 'fichas';
  if (['inicio', 'quizzes', 'mapas', 'imprimir', 'caderno', 'fichas', 'bingo', 'espacos', 'arrastar', 'lugares', 'links', 'professor', 'ajuda'].indexOf(r) < 0) r = 'inicio';
  menuMarcar(r);
  var app = $('#app');
  if (r !== 'imprimir') IMP.sel = '';
  if (r !== 'fichas') MUR.sel = '';
  if (r !== 'bingo') BING.ver = '';
  if (r !== 'espacos') ESP.ver = false;
  cadChip(r);
  if (r !== 'arrastar') arrFechar();
  if (r === 'inicio') renderInicio(app);
  else if (r === 'quizzes') renderQuizzes(app);
  else if (r === 'mapas') renderMapas(app);
  else if (r === 'imprimir') renderImprimir(app);
  else if (r === 'caderno') renderCaderno(app, parte);
  else if (r === 'fichas') renderFichas(app);
  else if (r === 'bingo') renderBingo(app);
  else if (r === 'arrastar') renderArrastar(app, parte);
  else if (r === 'espacos') renderEspacos(app);
  else if (r === 'lugares') renderLugares(app);
  else if (r === 'links') renderLinks(app);
  else if (r === 'professor') renderProfessor(app);
  else renderAjuda(app);
  $('#modoDados').textContent = { nuvem: 'Dados guardados na conta do professor', firebase: 'Dados guardados na nuvem', cache: 'Sem ligação: a usar a última cópia deste computador', local: 'Dados guardados neste navegador' }[Dados.modo];
  if (Dados.modo === 'cache' && r !== 'professor') { var av = document.createElement('div'); av.className = 'wrap'; av.innerHTML = '<p class="aviso">Sem ligação à base de dados. Estás a usar a última cópia guardada neste computador. Os resultados ficam guardados aqui e são enviados mais tarde.</p>'; app.prepend(av); }
}

/* O ano vem das perguntas e dos temas: um quiz ligado ao Caderno de dois anos aparece nos dois. */
function quizInfo(q) { var t = temasDoQuiz(q), a = anosDoQuiz(q); return { q: q, temas: t, anos: a.concat(anosDosTemas(t).filter(function (x) { return a.indexOf(x) < 0; })) }; }
function cartaoQuiz(q) {
  var ps = perguntasDoQuiz(q), tipos = tiposDoQuiz(q), temas = temasDoQuiz(q);
  return '<article class="cartao"><span class="unid">' + anosDoQuiz(q).map(function (x) { return x + '.º ano'; }).join(', ') + ' · ' + (temas.length > 3 ? 'Vários temas' : temas.map(function (x) { return temaDe(x).n; }).join(' · ')) + '</span><h3>' + esc(q.titulo) + '</h3><p>' + esc(q.descricao || '') + '</p>' +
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
    ['#caderno', '📓', 'Caderno', 'A matéria para passar do quadro.'],
    ['#quizzes', '🎯', 'Quizzes', 'Com equipas ou com a turma toda.'],
    ['#arrastar', '🖐️', 'Jogos', 'Um aluno de cada vez, no computador.'],
    ['#bingo', '🎲', 'Bingo de conceitos', 'Definições no quadro, cartões na mesa.'],
    ['#mapas', '🌍', 'Mapas', 'Continentes, natalidade, IDH e outros.'],
    ['#lugares', '📷', 'Lugares', 'Fotografias de sítios reais.']
  ],
  imprimir: [
    ['#fichas', '📝', 'Fichas de aula', 'Com soluções. Inclui os Murdokus.'],
    ['#espacos', '✏️', 'Caderno com espaços', 'A matéria para completar.'],
    ['#bingo', '🎲', 'Cartões do bingo', 'Folhas A4 para cortar.'],
    ['#imprimir', '🗺️', 'Mapas para imprimir', 'Mudos ou com nomes.']
  ]
};
/* Os Links têm entrada própria no menu; no Início, os dois mais usados abrem logo (pedido do Nuno, 23/12/2026). */
function inicioLinks() {
  return '<div class="ini-links"><h3>Links</h3><div>' + LINKS.slice(0, 2).map(function (l) { return '<a class="btn" href="' + esc(l.u) + '" target="_blank" rel="noopener"><span aria-hidden="true">' + l.ic + '</span> ' + esc(l.t) + '</a>'; }).join('') + '<a class="btn o" href="#links">Ver todos os links</a></div></div>';
}
function renderInicio(app) {
  var grupo = function (l, fim) {
    return '<div class="atalhos">' + l.map(function (a) {
      return '<a class="atalho" href="' + a[0] + '"><span class="ic" aria-hidden="true">' + a[1] + '</span><span><h3>' + a[2] + '</h3><p>' + a[3] + '</p></span></a>';
    }).join('') + (fim || '') + '</div>';
  };
  app.innerHTML =
    '<section class="hero"><div class="wrap"><div><h1>Geografia · 3.º ciclo<br>AE Francisco de Arruda</h1><p>Pensar, localizar, compreender.</p></div><div class="ilus">' + ILUSTRACAO + '</div></div></section>' +
    '<section class="sec inicio"><div class="wrap"><h2>Projetar na aula</h2>' + grupo(ATALHOS.projetar, inicioLinks()) + '<h2>Imprimir antes da aula</h2>' + grupo(ATALHOS.imprimir) + '</div></section>';
}

/* ---------------- Menus Projetar e Imprimir ---------------- */
function menuFechar() { $$('[data-menu]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); b.nextElementSibling.hidden = true; }); }
function menuMarcar(r) {
  menuFechar();
  var on = function (a, sim) { a.classList.toggle('on', sim); if (sim) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); };
  $$('.top nav a').forEach(function (a) { on(a, a.getAttribute('href') === '#' + r); });
  /* O bingo está nos dois menus: conta como "Projetar". */
  var dono = Object.keys(ATALHOS).filter(function (k) { return ATALHOS[k].some(function (a) { return a[0] === '#' + r; }); })[0];
  $$('[data-menu]').forEach(function (b) { b.classList.toggle('on', b.dataset.menu === dono); });
}
$$('[data-menu]').forEach(function (b) {
  var l = b.nextElementSibling;
  l.innerHTML = ATALHOS[b.dataset.menu].map(function (a) { return '<a href="' + a[0] + '"><span aria-hidden="true">' + a[1] + '</span>' + a[2] + '</a>'; }).join('');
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
  var lista = todos.filter(function (x) { return filtroPassa(x.anos, x.temas); }), grelha = function (l) { return '<div class="grelha">' + l.map(function (x) { return cartaoQuiz(x.q); }).join('') + '</div>'; };
  var falhas = turmas.filter(function (x) { return !HOME.turma || x === HOME.turma; }).map(function (x) { return [x, falhadasDaTurma(x).length]; }).filter(function (x) { return x[1]; });
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Quizzes</h1></div>' +
    '<p class="imp-intro"><b>Projetar</b> abre o quiz para a turma, com equipas. <b>Experimentar</b> deixa-te fazê-lo sozinho, com correção imediata, para preparar a aula.</p>' +
    filtroHtml(todos, '<label class="filtro-t">Turma <select id="qT"><option value="">Todas</option>' + turmas.map(function (x) { return '<option' + (HOME.turma === x ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></label>') +
    (falhas.length ? '<div class="falhas"><b>Repetir o que a turma falhou:</b>' + falhas.map(function (x) { return '<button class="btn o s" data-falha="' + esc(x[0]) + '">' + esc(x[0]) + ' (' + x[1] + (x[1] === 1 ? ' pergunta' : ' perguntas') + ')</button>'; }).join('') + '</div>' : '') +
    (!lista.length ? (filtroNome() ? filtroVazio('quizzes') : '<div class="vazio">Ainda não há quizzes para esta turma.</div>') : FILTRO.ano ? grelha(lista) :
      /* Sem filtro, cada quiz aparece uma só vez, no seu ano principal. */
      ANOS.concat(0).map(function (a) { var l = lista.filter(function (x) { return (x.anos[0] || 0) === a; }); return l.length ? '<h2 class="imp-g">' + (a ? a + '.º ano' : 'Outros') + '</h2>' + grelha(l) : ''; }).join('')) +
    '<details class="cartao treino-box"' + (t.aberto ? ' open' : '') + ' id="tBox"><summary>Experimentar perguntas soltas, por tema e dificuldade</summary><div class="linha2" style="align-items:end">' +
    '<label class="campo"><span>Tema</span><select id="tU">' + opcoesUnidades(t.u, true) + '</select></label>' +
    '<label class="campo"><span>Conteúdo</span><select id="tC">' + opcoesConteudos(t.u, t.c, true) + '</select></label>' +
    '<label class="campo"><span>Dificuldade</span><select id="tD"><option value="">Qualquer</option>' + [1, 2, 3].map(function (d) { return '<option value="' + d + '"' + (t.d === String(d) ? ' selected' : '') + '>' + DIF[d] + '</option>'; }).join('') + '</select></label>' +
    '<label class="campo"><span>Perguntas</span><select id="tN">' + [5, 10, 15, 20].map(function (n) { return '<option' + (t.n === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label></div>' +
    '<label style="margin-bottom:12px;display:block"><input type="checkbox" id="tT"' + (t.tempo ? ' checked' : '') + '> Contra o relógio (20 segundos por pergunta)</label><div class="acoes"><button class="btn p" id="tGo">Começar</button><span id="tInfo" style="color:var(--ink2);align-self:center"></span></div></details>' + '</div>';
  filtroLigar(app, function () { renderQuizzes(app); });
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
    sec('Usar na aula', '<ol><li>Liga o computador ao projetor e abre o endereço do site no navegador (Chrome ou Edge).</li><li>Em <b>Projetar</b> → <b>Quizzes</b>, escolhe o tema e carrega em <b>Projetar</b> no quiz que queres.</li><li>Escolhe a turma, se jogam em <b>equipas</b> (2 a 6) ou a <b>turma toda</b>, e o tempo por pergunta.</li><li>Lê a pergunta. Quando quiseres, carrega em <b>Mostrar resposta</b>: aparece a resposta certa e a explicação.</li><li>Marca as equipas que acertaram (ou se a turma acertou) e passa à seguinte. No fim aparece a classificação.</li><li>Se houve perguntas em que ninguém acertou, carrega em <b>Repetir as que falharam</b>. Também podes repeti-las noutra aula: na página <b>Quizzes</b> aparece um botão com o nome da turma. Para veres as que ficaram de outros computadores, entra na Área do professor.</li></ol>' +
      '<p>Se um aluno disser a resposta, podes clicar nela antes de a revelar: fica marcada e o site sugere logo se a turma acertou.</p>' +
      '<table class="t"><tbody><tr><td><kbd>→</kbd> ou <kbd>Espaço</kbd></td><td>Mostra a resposta; se já estiver à vista, passa à seguinte</td></tr><tr><td><kbd>←</kbd></td><td>Volta à pergunta anterior</td></tr><tr><td><kbd>R</kbd></td><td>Mostra a resposta (nos turnos, se a equipa ainda não respondeu, conta como ninguém acertou)</td></tr><tr><td><kbd>L</kbd></td><td>Lê a pergunta em voz alta (outra vez para parar). Também há o botão 🔊 Ouvir</td></tr><tr><td><kbd>T</kbd></td><td>Inicia ou pausa o cronómetro</td></tr><tr><td><kbd>F</kbd></td><td>Ecrã inteiro</td></tr><tr><td><kbd>Esc</kbd></td><td>Sair da atividade</td></tr></tbody></table>' +
      '<p>Funciona bem com um comando de apresentações sem fios (as setas avançam e recuam).</p>') +
    sec('Tipos de atividade', '<ul><li><b>Escolha múltipla</b> e <b>Verdadeiro ou falso</b>.</li><li><b>Resposta rápida</b>: a pergunta aparece, os alunos respondem no caderno ou no quadro branco, tu mostras a resposta e marcas quem acertou.</li><li><b>Mapa</b>: clicar num país ou no sítio de uma cidade, no mapa-mundo, no mapa de Portugal (distritos) ou no mapa da Área Metropolitana de Lisboa (concelhos). Usa + e − para aproximar.</li><li><b>Imagens</b>: as perguntas de escolha múltipla, verdadeiro ou falso, resposta rápida e caça ao erro podem ter uma ilustração do site ou uma fotografia tua.</li><li><b>Gráfico ou tabela</b>: ler barras, linhas, pirâmides etárias ou tabelas e responder.</li><li><b>Caça ao erro</b>: encontrar a palavra errada na frase e escolher a correção.</li><li><b>Qual é o intruso?</b>: quatro palavras, e uma não pertence ao grupo. A equipa diz qual é e explica porquê. Estão nos quizzes, por tema.</li><li><b>Desafio relâmpago</b>: qualquer quiz com 10 ou 20 segundos e resposta automática no fim do tempo.</li></ul>') +
    sec('Encontrar o que queres', '<p>O menu tem dois grupos: <b>Projetar</b>, com o que se usa na aula, e <b>Imprimir</b>, com as folhas A4. Em <b>Links</b> estão os sítios de fora: Google Maps, Google Earth, IPMA e outros. No Início está tudo à vista.</p><p>Em <b>Quizzes</b>, <b>Jogos</b> e <b>Fichas de aula</b>, carrega num tema para veres só o que há sobre ele. O que junta várias matérias aparece em todas elas. O tema fica escolhido quando mudas de página. Para voltares a ver tudo, carrega em <b>Tudo</b>.</p>') +
    sec('Mapas, Lugares, mapas para imprimir e fichas', '<ul><li><b>Mapas</b>: o mapa-mundo por cores (continentes, natalidade, IDH…). Passa a seta por um país (ou toca nele) para ver o valor e a capital. Podes comparar dois mapas e esconder os nomes.</li><li><b>Lugares</b>: fotos de sítios reais. Clica na foto para a projetar em ecrã inteiro e usa as setas para passar à seguinte. “Ver no mapa” abre o Google Maps em satélite. Em “Lisboa que mudou” cada sítio diz o que era antes e o que é hoje. Em “Paisagens do mundo”, “Esconder nomes” baralha as fotos e esconde o nome e o mapa: os alunos adivinham e tu carregas em “Mostrar resposta”.</li><li><b>Mapas para imprimir</b> (em Imprimir): escolhe o mapa, “Mudo” ou “Com nomes”, e carrega em Imprimir.</li><li><b>Fichas de aula</b>: folhas A4 por ano e tema. “Ficha” abre a folha dos alunos, “Soluções” a do professor e “Word” descarrega a ficha para editares. Os Murdokus também estão aqui: projeta primeiro “Como se joga” e depois imprime um caso.</li></ul>') +
    sec('Apontamentos de caderno', '<p>Em <b>Caderno</b> está o índice dos manuais do 7.º e do 8.º ano. Escolhe o ano e clica numa parte para a projetar: aparece a matéria que os alunos passam para o caderno. A letra ajusta-se ao ecrã.</p><table class="t"><tbody><tr><td><kbd>→</kbd> e <kbd>←</kbd></td><td>Parte seguinte e parte anterior</td></tr><tr><td><kbd>F</kbd></td><td>Ecrã inteiro</td></tr></tbody></table><p>“Ver tudo seguido” mostra o documento completo, que podes imprimir para quem faltou.</p><p>O botão <b>Recursos</b> abre o que há no site sobre essa parte: quizzes, mapas, fotografias, fichas, bingo e sítios para ver no Google Maps e no Google Earth. Para regressar, carrega em “Voltar ao caderno”.</p><p>O botão <b>Completar</b> tapa algumas palavras do texto. Um aluno de cada vez vem ao computador e arrasta uma palavra para o espaço certo (ou clica na palavra e depois no espaço). Se errar, aparece uma pista. No fim fica o texto completo, para a turma passar.</p><p>Em <b>Imprimir</b> → <b>Caderno com espaços</b> tens a mesma matéria para completar, com uma caixa de palavras e as soluções. Serve para quem faltou ou demora muito a copiar.</p>') +
    sec('Bingo de conceitos', '<ol><li>Em <b>Projetar</b> → <b>Bingo de conceitos</b>, escolhe o tema e imprime os cartões. Cada folha A4 tem dois ou quatro cartões para cortar.</li><li>Carrega em <b>Projetar o jogo</b>. Aparece uma definição e os alunos procuram a palavra no cartão.</li><li>Carrega em <b>Mostrar a palavra</b> para confirmar e segue para a definição seguinte. Também funcionam as setas <kbd>→</kbd> e <kbd>←</kbd>.</li><li>Quando alguém gritar bingo, carrega em <b>Verificar cartão</b> e escreve o número do cartão.</li></ol>') +
    sec('Jogos', '<ol><li>Em <b>Projetar</b> → <b>Jogos</b>, escolhe o jogo e o nível, e projeta em ecrã inteiro (tecla <kbd>F</kbd>).</li><li>Chama um aluno de cada vez. Ele arrasta uma peça com o rato para o sítio certo.</li><li>Se acertar, a peça fica lá. Se errar, volta à lista e aparece uma <b>pista</b> em baixo.</li></ol><p>Também dá para clicar na peça e depois no sítio, sem arrastar. <b>Ver solução</b> põe as peças que faltam, a azul. <b>Recomeçar</b> baralha as peças outra vez.</p><p>Em <b>Latitude e longitude</b> (7.º ano), o site pede um ponto, por exemplo 20° N e 20° E, e o aluno clica no mapa. Em “Com ajuda”, duas linhas mostram os números de cada ponto. Em “Ao contrário”, o ponto está marcado e o aluno escolhe as coordenadas. Carrega em <b>Ponto seguinte</b> para chamar outro aluno.</p>') +
    sec('Área do professor', '<p>' + (modoContas() ? 'Protegida por início de sessão com Google: só entram as contas autorizadas (tu e quem tu autorizares, como a coordenadora).' : 'Protegida por um código teu (é uma fechadura simples, para os alunos não entrarem quando o ecrã está projetado; não é uma palavra-passe de segurança).') + ' Lá podes:</p><ul><li>criar, editar, duplicar e apagar perguntas, com pré-visualização;</li><li>montar quizzes à mão ou gerá-los por tema, conteúdo e dificuldade;</li><li>escolher para que turmas é cada quiz;</li><li>ver resultados por turma, os conteúdos com mais dificuldades e exportar para Excel;</li><li>abrir as questões-aula e as fichas de avaliação em <b>Avaliação</b> (PDF, Word, versão NEE e correção);</li><li>acrescentar turmas e conteúdos e fazer cópias de segurança.</li></ul>') +
    sec('Onde ficam os dados', '<p>' + (modoContas() ? 'Tudo o que crias fica guardado na nuvem (Firebase) e aparece em qualquer computador. Para alterar dados ou ver resultados, entra na Área do professor com a tua conta Google. Para projetar ou treinar não é preciso entrar. Se projetares sem sessão iniciada, os resultados ficam neste computador e são enviados quando entrares.' : Dados.modo === 'nuvem' ? 'Neste momento estás a usar a versão dentro do Claude: tudo o que crias fica guardado na tua conta e aparece em qualquer computador onde entres.' : 'Nesta versão, tudo o que crias fica guardado <b>neste navegador</b>. Para levar para outro computador: Área do professor → Cópias e dados → Exportar tudo, e no outro computador, Importar.') + '</p>' +
      '<p>Para que as tuas perguntas apareçam em <b>todos</b> os computadores da escola sem importar nada: exporta o <b>dados.json</b> (Área do professor → Cópias e dados) e coloca-o na pasta do site, ao lado do index.html. Se usares o GitHub: no teu repositório, <i>Add file → Upload files</i>, arrasta o dados.json e carrega em <i>Commit changes</i>. Em 1 a 2 minutos o site atualiza.</p>') +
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
