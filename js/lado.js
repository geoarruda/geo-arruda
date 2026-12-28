/* =====================================================================
   «DE QUE LADO ESTÁS?» (7.º e 8.º ano), na página "Jogos".
     #arrastar/lado            escolher a frase (com o filtro por ano e tema)
     #arrastar/lado/<id>       o debate projetado
     #arrastar/lado/cartoes    cartões A, B, C e D e cartão do porta-voz, para imprimir
     #cartoes/resposta e #cartoes/porta-voz     os mesmos, em separado (menu Imprimir → Cartões)
   Pedido pelo Nuno em 24/12/2026, a partir dos «Quatro cantos», mas com a turma sentada:
   os grupos já estão formados, cada um na sua ilha, e quem se mexe é só o porta-voz.
   Quatro passos: a ilha debate com o relógio à vista; todas levantam o cartão ao mesmo
   tempo; os porta-vozes defendem; e uma pergunta «E se…?» mostra se alguém mudou de ideias.
   Não há resposta certa nem pontos. As posições só existem enquanto a página está aberta.
   As frases estão em js/lado-dados.js. O relógio é o dos desafios (js/desafios.js).
   ===================================================================== */
var LADO = { f: null, passo: 0, antes: {}, depois: {}, falou: [], vez: -1, ideias: false };
var LADO_PASSOS = ['Debater', 'Cartões', 'Defender', 'E se…?'], LADO_LETRAS = 'ABCD', LADO_CHAVE = 'geoarruda.lado';

function getLado(id) { return LADO_FRASES.filter(function (f) { return f.id === id; })[0]; }
function ladoItens() { return LADO_FRASES.map(function (f) { return { f: f, anos: [temaDe(f.tema).ano], temas: [f.tema] }; }); }
function ladoDoCaderno(id) { return LADO_FRASES.filter(function (f) { return f.cad.some(function (c) { return c === id || (c.slice(-1) === '-' && id.indexOf(c) === 0); }); }); }
/* Quantas ilhas há na sala: fica lembrado neste computador. */
function ladoN() { return Math.max(2, Math.min(8, lsGet(LADO_CHAVE) || 5)); }

/* Cada letra tem uma forma, para se distinguir ao longe e a preto e branco. */
var LADO_FORMAS = ['<circle cx="50" cy="50" r="45"/>', '<rect x="7" y="7" width="86" height="86" rx="6"/>', '<path d="M50 5L97 92H3z"/>', '<path d="M50 2L98 50L50 98L2 50z"/>'];
function ladoLetra(i) { return '<svg class="ld-f f' + i + '" viewBox="0 0 100 100" aria-hidden="true">' + LADO_FORMAS[i] + '<text x="50" y="' + (i === 2 ? 82 : 69) + '">' + LADO_LETRAS[i] + '</text></svg>'; }

/* ---------- Na página Jogos ---------- */
function ladoCartao() {
  return '<article class="cartao arr-cartao"><h3><span aria-hidden="true">🙋</span> De que lado estás?</h3><p>Um debate com a turma sentada. Projetas uma frase, cada ilha conversa e levanta um cartão com o seu lado. Depois, o porta-voz defende-o.</p><div class="acoes"><a class="btn p s" href="#arrastar/lado">Escolher a frase</a><a class="btn o s" href="#arrastar/lado/cartoes">Imprimir os cartões</a></div></article>';
}
/* resto: o que vem no endereço a seguir a "lado" */
function renderLado(app, resto) {
  if (resto[0] === 'cartoes') return renderLadoCartoes(app);
  var f = getLado(resto[0]);
  if (f) return ladoAbrir(app, f);
  var itens = ladoItens(), l = itens.filter(function (x) { return filtroPassa(x.anos, x.temas); });
  app.innerHTML = '<div class="wrap sec cad-ind"><div class="mapas-topo"><h1>De que lado estás?</h1><a class="btn o" href="#arrastar">← Jogos</a><a class="btn o" href="#arrastar/lado/cartoes">Imprimir os cartões</a></div>' +
    '<p class="imp-intro">Um debate rápido, com a turma sentada em grupos (as ilhas). Não há resposta certa: conta a razão que cada ilha apresenta.</p>' +
    '<ol class="ld-como"><li><b>Projetas uma frase.</b> Por exemplo: «É melhor viver na cidade do que no campo.»</li><li><b>Cada ilha conversa</b> uns minutos e escolhe um lado.</li><li><b>Levantam o cartão</b> todas ao mesmo tempo: A é «Concordo», B é «Discordo». Tu marcas no ecrã.</li><li><b>Um aluno de cada ilha explica porquê.</b> No fim, uma pergunta nova mostra quem muda de ideias.</li></ol>' +
    '<p class="ld-antes"><b>Antes da aula:</b> imprime os cartões, uma só vez. Algumas frases têm três ou quatro lados e usam também o C e o D.</p>' +
    filtroHtml(itens) + (l.length ? '' : filtroVazio('frases')) + '<div class="cad-temas ld-temas">' + [7, 8].map(function (a) {
      var ts = TEMAS.map(function (t) {
        var fs = t.ano === a ? l.filter(function (x) { return x.f.tema === t.id; }) : [];
        return fs.length ? '<h3>' + esc(t.n) + '</h3><ul class="cad-lista">' + fs.map(function (x) { return '<li><a href="#arrastar/lado/' + x.f.id + '"><span>' + esc(x.f.f) + '</span><span class="pg">' + x.f.lados.length + ' lados</span></a></li>'; }).join('') + '</ul>' : '';
      }).join('');
      return ts && '<section><h2>' + a + '.º ano</h2>' + ts + '</section>';
    }).join('') + '</div></div>';
  filtroLigar(app, function () { renderLado(app, []); });
}

/* ---------- O debate projetado ---------- */
function ladoAbrir(app, f) {
  /* Um debate já acabado recomeça do princípio, para não ficarem as posições da outra turma. */
  if (LADO.f !== f || LADO.passo === 3) ladoZero(f);
  app.innerHTML = '<div class="wrap sec"><p><a class="btn o" href="#arrastar/lado">← Frases</a></p></div>';
  var el = document.createElement('div'); el.id = 'lado'; el.className = 'arr des ld';
  document.body.appendChild(el); document.body.classList.add('arr-aberto');
  ladoDesenhar();
}
function ladoZero(f) { LADO = { f: f, passo: 0, antes: {}, depois: {}, falou: [], vez: -1, ideias: false }; DES.fim = DES.resta = 0; }
function ladoFechar() {
  var el = $('#lado'); if (!el) return;
  clearInterval(DES.rel); DES.rel = null; DES.fim = DES.resta = 0;
  if (document.fullscreenElement && !emAula()) document.exitFullscreen().catch(function () {});
  el.remove(); document.body.classList.remove('arr-aberto');
}
/* As ilhas que levantaram cartão. */
function ladoFeitas() { var l = []; for (var i = 0; i < ladoN(); i++) if (LADO.antes[i] != null) l.push(i); return l; }
function ladoIr(p) {
  if (p >= 2 && !ladoFeitas().length) p = 1;
  if (p !== LADO.passo) { DES.fim = DES.resta = 0; LADO.vez = -1; }
  LADO.passo = p; ladoDesenhar(); $('.des-corpo', $('#lado')).scrollTop = 0;
}

function ladoDesenhar(foco) {
  var el = $('#lado'), f = LADO.f, p = LADO.passo, ha = ladoFeitas().length;
  el.innerHTML = '<div class="pb"><span class="tt">De que lado estás?</span><span class="arr-niveis">' + LADO_PASSOS.map(function (n, k) {
    return '<button class="btn s' + (k === p ? ' on' : '') + '" data-passo="' + k + '"' + (k === p ? ' aria-current="step"' : '') + (k >= 2 && !ha ? ' disabled' : '') + '>' + (k + 1) + '. ' + n + '</button>';
  }).join('') + '</span><button class="btn s" id="ldRe">Recomeçar</button><button class="btn s" id="ldEcra">' + (document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro') + '</button>' +
    (emAula() && !CAD.voltar ? '' : '<button class="btn s p" id="ldSair">' + (CAD.voltar ? 'Voltar ao caderno' : 'Sair') + '</button>') + '</div>' +
    '<div class="des-corpo ld-p' + p + '"><p class="ld-frase">' + esc(p === 3 ? f.e : f.f) + '</p>' + [ladoDebater, ladoCartoes, ladoDefender, ladoMudar][p]() + '</div>';
  $$('[data-passo]', el).forEach(function (b) { b.onclick = function () { ladoIr(+b.dataset.passo); }; });
  $('#ldRe').onclick = function () { ladoZero(f); ladoDesenhar(); };
  $('#ldEcra').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) aulaEcra(el).requestFullscreen().catch(function () {}); };
  if ($('#ldSair')) $('#ldSair').onclick = function () { location.hash = CAD.voltar ? '#caderno/' + CAD.voltar : '#arrastar/lado'; };
  if ($('#ldOutra')) $('#ldOutra').onclick = function () { location.hash = '#arrastar/lado'; };
  if ($('#desRel')) $('#desRel').onclick = function () { if (DES.fim || DES.resta) desRelogio(); else desDebate(3); };
  desHora();
  $$('[data-min]', el).forEach(function (b) { b.onclick = function () { desDebate(+b.dataset.min); }; });
  $$('[data-n]', el).forEach(function (b) { b.onclick = function () { lsSet(LADO_CHAVE, Math.max(2, Math.min(8, ladoN() + +b.dataset.n))); ladoDesenhar('[data-n="' + b.dataset.n + '"]'); }; });
  if ($('#ldIdeias')) $('#ldIdeias').onclick = function () { LADO.ideias = !LADO.ideias; ladoDesenhar('#ldIdeias'); };
  $$('[data-ilha]', el).forEach(function (b) {
    b.onclick = function () {
      var g = +b.dataset.ilha, v = +b.dataset.v, m = p === 3 ? LADO.depois : LADO.antes;
      if (p === 1 && m[g] === v) delete m[g]; else m[g] = v;
      /* Corrigir a primeira posição apaga o que essa ilha disse no fim. */
      if (p === 1) delete LADO.depois[g];
      ladoDesenhar('[data-ilha="' + g + '"][data-v="' + v + '"]');
    };
  });
  $$('[data-vez]', el).forEach(function (b) { b.onclick = function () { ladoVez(+b.dataset.vez); }; });
  if (foco) { var x = $(foco, el); if (x) x.focus({ preventScroll: true }); }
}
function ladoVez(g) { LADO.vez = g; if (LADO.falou.indexOf(g) < 0) LADO.falou.push(g); ladoDesenhar('[data-vez="' + g + '"]'); }

/* ---------- 1. Debater ---------- */
function ladoLados(ideias) {
  return '<div class="ld-lados n' + LADO.f.lados.length + '">' + LADO.f.lados.map(function (l, i) { return '<div class="ld-lado l' + i + '">' + ladoLetra(i) + '<b>' + esc(l[0]) + '</b>' + (ideias ? '<small>' + esc(l[1]) + '</small>' : '') + '</div>'; }).join('') + '</div>';
}
function ladoDebater() {
  return ladoLados(LADO.ideias) +
    '<div class="ld-meio"><p class="ld-fala">«Nós achamos que <i></i> porque <i></i>»</p><div class="ld-rel"><button class="btn" id="desRel"></button><span class="des-min">' + [1, 3, 5].map(function (m) { return '<button class="btn s" data-min="' + m + '">' + m + ' min</button>'; }).join('') + '</span></div></div>' +
    '<div class="des-pe"><div class="des-aj"><span>Ilhas</span><button class="btn s" data-n="-1" aria-label="Menos ilhas">−</button><b>' + ladoN() + '</b><button class="btn s" data-n="1" aria-label="Mais ilhas">+</button></div><button class="btn o" id="ldIdeias" aria-pressed="' + LADO.ideias + '">' + (LADO.ideias ? 'Esconder as ideias' : 'Dar uma ideia para cada lado') + '</button><button class="btn p" data-passo="1">Levantar os cartões →</button></div>';
}

/* ---------- 2. Cartões ---------- */
function ladoQuadro(m) {
  var h = '';
  for (var g = 0; g < ladoN(); g++) {
    if (LADO.passo === 3 && LADO.antes[g] == null) continue;
    var v = m[g] != null ? m[g] : LADO.passo === 3 ? LADO.antes[g] : -1, mudou = LADO.passo === 3 && v !== LADO.antes[g];
    h += '<li' + (mudou ? ' class="mudou"' : '') + '><b>Ilha ' + (g + 1) + '</b><span role="group" aria-label="Ilha ' + (g + 1) + '">' + LADO.f.lados.map(function (l, i) {
      return '<button class="ld-bt' + (i === v ? ' on' : '') + '" data-ilha="' + g + '" data-v="' + i + '" aria-pressed="' + (i === v) + '" aria-label="Ilha ' + (g + 1) + ': ' + esc(l[0]) + '">' + ladoLetra(i) + '</button>';
    }).join('') + '</span>' + (mudou ? '<em>Mudou de ' + LADO_LETRAS[LADO.antes[g]] + ' para ' + LADO_LETRAS[v] + '</em>' : '') + '</li>';
  }
  return '<ol class="ld-quadro">' + h + '</ol>';
}
function ladoCartoes() {
  var falta = ladoN() - ladoFeitas().length;
  return ladoLados() + '<p class="ld-ja">Um, dois, três… <b>cartões no ar!</b></p>' + ladoQuadro(LADO.antes) +
    '<div class="des-pe"><p>' + (falta ? 'Professor: marca o cartão de cada ilha.' : 'As ilhas estão todas marcadas.') + '</p><button class="btn p" data-passo="2"' + (falta === ladoN() ? ' disabled' : '') + '>Defender →</button></div>';
}

/* ---------- 3. Defender: fala primeiro o lado que tem menos ilhas ---------- */
function ladoOrdem() {
  var g = LADO.f.lados.map(function (l, i) { return ladoFeitas().filter(function (x) { return LADO.antes[x] === i; }); }).filter(function (x) { return x.length; }).sort(function (a, b) { return a.length - b.length; }), r = [];
  while (g.some(function (x) { return x.length; })) g.forEach(function (x) { if (x.length) r.push(x.shift()); });
  return r;
}
function ladoDefender() {
  var f = LADO.f, l = ladoFeitas(), v = LADO.vez, seg = ladoOrdem().filter(function (g) { return LADO.falou.indexOf(g) < 0; })[0];
  var juntas = l.length > 1 && l.every(function (g) { return LADO.antes[g] === LADO.antes[l[0]]; });
  return '<div class="ld-lados n' + f.lados.length + '">' + f.lados.map(function (x, i) {
    return '<div class="ld-lado l' + i + '">' + ladoLetra(i) + '<b>' + esc(x[0]) + '</b><span class="ld-ilhas">' + (l.filter(function (g) { return LADO.antes[g] === i; }).map(function (g) {
      return '<button class="btn' + (g === v ? ' vez' : '') + '" data-vez="' + g + '">' + (LADO.falou.indexOf(g) >= 0 && g !== v ? '✓ ' : '') + 'Ilha ' + (g + 1) + '</button>';
    }).join('') || '<small>Nenhuma ilha</small>') + '</span></div>';
  }).join('') + '</div>' +
    '<div class="ld-vez" role="status">' + (v >= 0 ? '<h2>Fala o porta-voz da Ilha ' + (v + 1) + '</h2><p class="ld-fala">«Nós achamos que <i></i> porque <i></i>»</p>' :
      '<h2>' + (juntas ? 'Estão todos do mesmo lado! Quem consegue defender outro?' : 'Cada porta-voz defende o lado da sua ilha') + '</h2>') +
    '<p class="ld-resp">Para responder: «Concordamos com a Ilha <i></i> porque <i></i>» ou «Não concordamos com a Ilha <i></i> porque <i></i>»</p></div>' +
    '<div class="des-pe"><p>' + (seg == null ? 'Já falaram todas as ilhas.' : '') + '</p>' + (seg == null ? '' : '<button class="btn o" data-passo="3">E se…?</button><button class="btn p" data-vez="' + seg + '">Dar a palavra à Ilha ' + (seg + 1) + '</button>') + (seg == null ? '<button class="btn p" data-passo="3">E se…? →</button>' : '') + '</div>';
}

/* ---------- 4. E se…? ---------- */
function ladoMudar() {
  var n = ladoFeitas().filter(function (g) { return LADO.depois[g] != null && LADO.depois[g] !== LADO.antes[g]; }).length;
  return ladoLados() + '<p class="ld-ja"><b>Alguém mudou de ideias?</b> Conversem e levantem outra vez o cartão.</p>' + ladoQuadro(LADO.depois) +
    '<div class="des-pe"><p role="status">' + (n ? (n === 1 ? '1 ilha mudou de ideias.' : n + ' ilhas mudaram de ideias.') + ' O que vos fez mudar?' : 'Ninguém mudou? Então digam: qual foi a melhor razão que ouviram?') + '</p>' + (emAula() ? '' : '<button class="btn p" id="ldOutra">Outra frase</button>') + '</div>';
}

/* ---------- Cartões para imprimir: dois por folha A4, para cortar ao meio ---------- */
/* so: 'letras' ou 'voz', para imprimir só um tipo (menu Imprimir); sem ele, saem os dois (jogo). */
function renderLadoCartoes(app, so) {
  var n = ladoN(), h = '', i;
  var folha = function (a, b) { return '<div class="folha v ld-folha">' + a + b + '</div>'; };
  var letra = function (k) { return '<div class="ld-c">' + ladoLetra(k) + '</div>'; };
  var fala = '<div class="ld-c ld-pv"><h2>Cartão do porta-voz</h2><h3>Para defender o nosso lado</h3><p>Nós achamos que <i></i></p><p>porque <i></i></p><p>Por exemplo, <i></i></p><h3>Para responder a outra ilha</h3><p>Concordamos com a Ilha <i class="c"></i> porque <i></i></p><p>Não concordamos com a Ilha <i class="c"></i> porque <i></i></p><h3>Para mudar de ideias</h3><p>Mudámos de ideias porque <i></i></p></div>';
  var folhas = (so === 'voz' ? 0 : n * 2) + (so === 'letras' ? 0 : Math.ceil(n / 2));
  if (so !== 'voz') for (i = 0; i < n; i++) h += folha(letra(0), letra(1)) + folha(letra(2), letra(3));
  if (so !== 'letras') for (i = 0; i < n; i += 2) h += folha(fala, fala);
  app.innerHTML = '<div class="wrap sec imp-pag">' + (so ? '<h1 class="nao-imprimir">' + (so === 'voz' ? 'Cartões do porta-voz' : 'Cartões de resposta') + '</h1>' : '') + '<div class="imp-barra nao-imprimir">' + (so ? '<a class="btn o s" href="#cartoes">← Cartões</a>' : '<a class="btn o s" href="#arrastar/lado">← Frases</a>') + '<div class="des-aj"><span>' + (so ? 'Grupos' : 'Ilhas') + '</span><button class="btn s" data-n="-1" aria-label="' + (so ? 'Menos grupos' : 'Menos ilhas') + '">−</button><b>' + n + '</b><button class="btn s" data-n="1" aria-label="' + (so ? 'Mais grupos' : 'Mais ilhas') + '">+</button></div><button class="btn p" id="ldImp">Imprimir</button></div>' +
    '<p class="imp-dica nao-imprimir">' + (folhas === 1 ? 'É 1 folha' : 'São ' + folhas + ' folhas') + ' A4, a preto e branco. Corta cada uma ao meio, pelo tracejado. ' + (so === 'letras' ? 'Cada grupo fica com os cartões A, B, C e D.' : so ? 'Cada grupo (ilha) fica com um cartão.' : 'Cada ilha fica com os cartões A, B, C e D e um cartão do porta-voz. Servem para todas as frases: guarda-os para a próxima vez.') + '</p>' + h + '</div>';
  var pg = $('#pgImp'); if (!pg) { pg = document.createElement('style'); pg.id = 'pgImp'; document.head.appendChild(pg); }
  pg.textContent = '@page{size:A4 portrait;margin:10mm}';
  $$('[data-n]', app).forEach(function (b) { b.onclick = function () { lsSet(LADO_CHAVE, Math.max(2, Math.min(8, ladoN() + +b.dataset.n))); renderLadoCartoes(app, so); $('[data-n="' + b.dataset.n + '"]', app).focus(); }; });
  $('#ldImp').onclick = function () { window.print(); };
}
document.addEventListener('keydown', function (e) {
  if (!$('#lado') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'f' || e.key === 'F') $('#ldEcra').click();
});
document.addEventListener('fullscreenchange', function () { if ($('#ldEcra')) $('#ldEcra').textContent = document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro'; });
