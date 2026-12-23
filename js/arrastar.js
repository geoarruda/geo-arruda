/* =====================================================================
   JOGOS DE ARRASTAR (#arrastar e #arrastar/<jogo>/<nível>)
   Os alunos vêm um a um ao computador e arrastam uma peça para o sítio.
   Certo: a peça fica lá. Errado: volta à lista e aparece uma pista curta.
   Também funciona sem arrastar: clicar na peça e depois no sítio.
   Conteúdos em js/arrastar-dados.js, desenhos em js/arrastar-figuras.js.
   ===================================================================== */
var ARR = { jogo: null, nivel: 0, pecas: [], sel: -1, largar: null };

function arrJogo(id) { return ARRASTAR.filter(function (j) { return j.id === id; })[0]; }
/* Jogos ligados a uma parte do Caderno (a chave pode ser o início do id). */
function arrDoCaderno(id) { return ARRASTAR.filter(function (j) { return j.cad.some(function (c) { return c === id || (c.slice(-1) === '-' && id.indexOf(c) === 0); }); }); }

function renderArrastar(app, parte) {
  arrFechar();
  var p = (parte || '').split('/'), j = arrJogo(p[0]);
  if (j) return arrAbrir(app, j, Math.min(j.niveis.length, Math.max(1, +p[1] || 1)) - 1);
  app.innerHTML = '<div class="wrap sec arr-ind"><div class="mapas-topo"><h1>Jogos de arrastar</h1></div>' +
    '<p class="imp-intro">Projeta o jogo e chama um aluno de cada vez. Ele arrasta uma peça com o rato: se acertar, a peça fica no sítio. Se errar, volta à lista e aparece uma pista.</p>' +
    [7, 8].map(function (a) {
      return '<h2 class="imp-g">' + a + '.º ano</h2><div class="grelha">' + ARRASTAR.filter(function (x) { return x.ano === a; }).map(function (x) {
        return '<article class="cartao arr-cartao"><h3><span aria-hidden="true">' + x.ic + '</span> ' + esc(x.t) + '</h3><p>' + esc(x.d) + '</p><div class="acoes">' + x.niveis.map(function (n, i) {
          return '<a class="btn ' + (i ? 'o' : 'p') + ' s" href="#arrastar/' + x.id + '/' + (i + 1) + '">' + esc(n.n) + '</a>';
        }).join('') + '</div></article>';
      }).join('') + '</div>';
    }).join('') + '</div>';
}

function arrAbrir(app, j, nivel) {
  ARR.jogo = j; ARR.nivel = nivel;
  app.innerHTML = '<div class="wrap sec"><p><a class="btn o" href="#arrastar">← Jogos de arrastar</a></p></div>';
  var el = document.createElement('div'); el.id = 'arr'; el.className = 'arr';
  document.body.appendChild(el); document.body.classList.add('arr-aberto');
  arrComecar();
}
function arrFechar() {
  if (ARR.largar) ARR.largar();
  var el = $('#arr'); if (!el) return;
  if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  el.remove(); document.body.classList.remove('arr-aberto'); ARR.jogo = null;
}
/* Muda de nível sem sair do ecrã inteiro. */
function arrNivel(i) { ARR.nivel = i; history.replaceState(null, '', '#arrastar/' + ARR.jogo.id + '/' + (i + 1)); arrComecar(); }

function arrTexto(p) { return (p[3] ? '<b>' + esc(p[3]) + '</b> ' : '') + '<span>' + esc(p[1]) + '</span>'; }
function arrEspaco(id, i, dentro, cls, estilo) { return '<button type="button" class="arr-alvo ' + (cls || '') + '" data-alvo="' + id + '"' + (estilo ? ' style="' + estilo + '"' : '') + ' aria-label="Espaço ' + (i + 1) + '">' + (dentro || '') + '</button>'; }

function arrTabuleiro(n) {
  if (n.tipo === 'colunas') return '<div class="arr-cols c' + n.colunas.length + '">' + n.colunas.map(function (c) {
    return '<div class="arr-col" data-alvo="' + c[0] + '" role="button" tabindex="0" aria-label="' + esc(c[1]) + '"><h3>' + esc(c[1]) + (c[2] ? '<small>' + esc(c[2]) + '</small>' : '') + '</h3><div class="arr-dentro"></div></div>';
  }).join('') + '</div>';
  if (n.tipo === 'pares') return '<div class="arr-pares">' + n.pares.map(function (p, i) {
    return '<div class="arr-par"><p><span aria-hidden="true">' + p[1] + '</span> ' + esc(p[2]) + '</p>' + arrEspaco(p[0], i) + '</div>';
  }).join('') + '</div>';
  var f = ARR_FIG[n.fig], w = n.tam[0], h = n.tam[1], postos = {};
  (n.postos || []).forEach(function (p) { postos[p[0]] = p; });
  var linhas = n.alvos.filter(function (a) { return a[3] != null; });
  return '<div class="arr-caixa" style="--rz:' + f.w / f.h + '"><div class="arr-fig" style="aspect-ratio:' + f.w + '/' + f.h + ';--f:' + n.f + '">' + f.svg +
    '<svg class="arr-guias" viewBox="0 0 ' + f.w + ' ' + f.h + '" aria-hidden="true">' + linhas.map(function (a) { var c = 'x1="' + a[1] + '" y1="' + a[2] + '" x2="' + a[3] + '" y2="' + a[4] + '"'; return '<line class="g1" ' + c + '/><line class="g2" ' + c + '/>'; }).join('') +
    linhas.map(function (a) { return '<circle cx="' + a[3] + '" cy="' + a[4] + '" r="8"/>'; }).join('') + '</svg>' +
    n.alvos.map(function (a, i) {
      var p = postos[a[0]];
      return arrEspaco(a[0], i, p ? arrTexto(p) : a[5] ? '<i>' + esc(a[5]) + '</i>' : '', p ? 'posto' : '', 'left:' + (a[1] - w / 2) / f.w * 100 + '%;top:' + (a[2] - h / 2) / f.h * 100 + '%;width:' + w / f.w * 100 + '%;height:' + h / f.h * 100 + '%');
    }).join('') + '</div></div>';
}

function arrComecar() {
  if (ARR.largar) ARR.largar();
  var j = ARR.jogo, n = j.niveis[ARR.nivel], el = $('#arr');
  ARR.pecas = baralhar(n.pecas).map(function (p) { return { p: p, feita: false }; }); ARR.sel = -1;
  el.innerHTML = '<div class="pb"><span class="tt">' + esc(j.t) + '</span>' +
    (j.niveis.length > 1 ? '<span class="arr-niveis">' + j.niveis.map(function (x, i) { return '<button class="btn s' + (i === ARR.nivel ? ' on' : '') + '" data-nivel="' + i + '"' + (i === ARR.nivel ? ' aria-current="true"' : '') + '>' + esc(x.n) + '</button>'; }).join('') + '</span>' : '') +
    '<button class="btn s" id="arrRe">Recomeçar</button><button class="btn s" id="arrSol">Ver solução</button><button class="btn s" id="arrEcra">' + (document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro') + '</button><button class="btn s p" id="arrSair">' + (CAD.voltar ? 'Voltar ao caderno' : 'Sair') + '</button></div>' +
    '<div class="arr-corpo ' + n.tipo + '"><div class="arr-palco">' + arrTabuleiro(n) + '</div><div class="arr-lista' + (ARR.pecas.length > 11 ? ' muitas' : '') + '" aria-label="Peças">' + ARR.pecas.map(function (x, i) {
      return '<button type="button" class="arr-peca" data-peca="' + i + '">' + arrTexto(x.p) + '</button>';
    }).join('') + '</div></div><div class="arr-pe"><p id="arrMsg" role="status" aria-live="polite"></p><span id="arrConta"></span></div>';
  arrMsg('', n.pede); arrConta();
  $$('[data-nivel]', el).forEach(function (b) { b.onclick = function () { arrNivel(+b.dataset.nivel); }; });
  $('#arrRe').onclick = arrComecar;
  $('#arrSol').onclick = function () { ARR.pecas.forEach(function (x, i) { if (!x.feita) arrPor(i, 'dada'); }); arrEscolher(-1); arrFim(true); };
  $('#arrEcra').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(function () {}); };
  $('#arrSair').onclick = function () { location.hash = CAD.voltar ? '#caderno/' + CAD.voltar : '#arrastar'; };
  $$('[data-peca]', el).forEach(function (b) {
    b.addEventListener('pointerdown', arrPegar);
    /* detail 0: Enter ou Espaço no teclado (com rato ou dedo, trata o pointerup). */
    b.addEventListener('click', function (e) { if (e.detail === 0) arrEscolher(ARR.sel === +b.dataset.peca ? -1 : +b.dataset.peca); });
  });
  $$('[data-alvo]', el).forEach(function (a) {
    a.addEventListener('click', function () { if (ARR.sel >= 0) arrTentar(ARR.sel, a); });
    if (a.tagName === 'DIV') a.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); a.click(); } });
  });
}
function arrMsg(tipo, txt) { var m = $('#arrMsg'); m.className = tipo; m.innerHTML = txt ? (tipo === 'errado' ? '<b>Ainda não.</b> Pista: ' : tipo === 'certo' ? '<b>Certo!</b> ' : '') + esc(txt) : ''; }
function arrConta() { $('#arrConta').textContent = ARR.pecas.filter(function (x) { return x.feita; }).length + ' de ' + ARR.pecas.length; }
function arrEscolher(i) { ARR.sel = i; $$('[data-peca]', $('#arr')).forEach(function (b) { b.classList.toggle('sel', +b.dataset.peca === i); }); $('#arr').classList.toggle('escolhida', i >= 0); }

/* Arrastar com rato, dedo ou caneta: uma cópia da peça segue o ponteiro. */
function arrPegar(e) {
  if (e.button || ARR.largar) return;
  e.preventDefault();
  var b = this, i = +b.dataset.peca, r = b.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, el = $('#arr'), moveu = false, perto = null, id = e.pointerId;
  if (ARR.pecas[i].feita) return;
  b.focus({ preventScroll: true });
  var g = b.cloneNode(true); g.removeAttribute('data-peca'); g.className = 'arr-peca arr-voa'; g.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
  var marcar = function (a) { if (perto === a) return; if (perto) perto.classList.remove('perto'); perto = a; if (a) a.classList.add('perto'); };
  var mover = function (ev) {
    if (ev.pointerId !== id) return;
    var dx = ev.clientX - x0, dy = ev.clientY - y0;
    if (!moveu && Math.abs(dx) + Math.abs(dy) < 6) return;
    if (!moveu) { moveu = true; arrEscolher(-1); el.appendChild(g); b.classList.add('fora'); }
    g.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    marcar(arrAlvoEm(ev.clientX, ev.clientY, { left: r.left + dx, top: r.top + dy, right: r.right + dx, bottom: r.bottom + dy }));
  };
  var fim = function () {
    document.removeEventListener('pointermove', mover); document.removeEventListener('pointerup', solta); document.removeEventListener('pointercancel', cancela);
    marcar(null); ARR.largar = null;
  };
  var voltar = function () {
    b.classList.remove('fora'); if (!g.parentNode) return;
    var tira = function () { g.remove(); };
    g.classList.add('volta'); b.classList.add('fora'); g.style.transform = 'none';
    setTimeout(function () { tira(); b.classList.remove('fora'); }, 260);
  };
  var solta = function (ev) {
    if (ev.pointerId !== id) return;
    var a = perto; fim();
    if (!moveu) { arrEscolher(ARR.sel === i ? -1 : i); return; }
    if (a && arrTentar(i, a)) g.remove(); else voltar();
  };
  var cancela = function (ev) { if (ev.pointerId !== id) return; fim(); if (moveu) voltar(); };
  ARR.largar = function () { fim(); g.remove(); b.classList.remove('fora'); };
  document.addEventListener('pointermove', mover); document.addEventListener('pointerup', solta); document.addEventListener('pointercancel', cancela);
}
/* O espaço debaixo do ponteiro ou, se não houver, aquele que a peça tapa mais. */
function arrAlvoEm(x, y, r) {
  var melhor = null, area = 0;
  $$('[data-alvo]', $('#arr')).forEach(function (a) {
    if (a.classList.contains('cheio') || a.classList.contains('posto')) return;
    var q = a.getBoundingClientRect();
    if (x >= q.left && x <= q.right && y >= q.top && y <= q.bottom) { melhor = a; area = Infinity; return; }
    var s = Math.max(0, Math.min(r.right, q.right) - Math.max(r.left, q.left)) * Math.max(0, Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top));
    if (s > area && s > 0.2 * Math.min((q.right - q.left) * (q.bottom - q.top), (r.right - r.left) * (r.bottom - r.top))) { melhor = a; area = s; }
  });
  return melhor;
}
/* Devolve true se a peça ficou no sítio. */
function arrTentar(i, a) {
  var x = ARR.pecas[i]; if (!x || x.feita || a.classList.contains('cheio') || a.classList.contains('posto')) return false;
  arrEscolher(-1);
  if (x.p[0] !== a.dataset.alvo) {
    a.classList.remove('nao'); void a.offsetWidth; a.classList.add('nao'); setTimeout(function () { a.classList.remove('nao'); }, 700);
    arrMsg('errado', x.p[2]); return false;
  }
  arrPor(i, ''); arrMsg('certo', x.p[1] + '.');
  if (ARR.pecas.every(function (y) { return y.feita; })) arrFim(false);
  return true;
}
function arrPor(i, cls) {
  var x = ARR.pecas[i], a = $('[data-alvo="' + x.p[0] + '"]', $('#arr')), b = $('[data-peca="' + i + '"]', $('#arr'));
  x.feita = true; b.classList.add('feita'); b.disabled = true;
  if (a.classList.contains('arr-col')) $('.arr-dentro', a).insertAdjacentHTML('beforeend', '<span class="arr-posta ' + cls + '">' + arrTexto(x.p) + '</span>');
  else { a.innerHTML = arrTexto(x.p); a.className = 'arr-alvo cheio ' + cls; a.setAttribute('aria-label', x.p[1]); }
  arrConta();
}
function arrFim(solucao) {
  var j = ARR.jogo, seg = j.niveis[ARR.nivel + 1], m = $('#arrMsg');
  $('#arrSol').disabled = true; m.className = solucao ? '' : 'certo';
  m.innerHTML = '<b>' + (solucao ? 'Solução.' : 'Está completo!') + '</b> ' + (seg ? '<button class="btn p s" id="arrSeg">Seguinte: ' + esc(seg.n) + ' →</button>' : '<button class="btn p s" id="arrSeg">Jogar outra vez</button>');
  $('#arrSeg').onclick = function () { if (seg) arrNivel(ARR.nivel + 1); else arrComecar(); };
}
document.addEventListener('keydown', function (e) {
  if (!$('#arr') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'f' || e.key === 'F') $('#arrEcra').click();
  else if (e.key === 'Escape' && ARR.sel >= 0) arrEscolher(-1);
});
document.addEventListener('fullscreenchange', function () { if ($('#arrEcra')) $('#arrEcra').textContent = document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro'; });
