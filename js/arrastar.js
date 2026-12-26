/* =====================================================================
   JOGOS DE ARRASTAR (#arrastar e #arrastar/<jogo>/<nível>)
   Os alunos vêm um a um ao computador e arrastam uma peça para o sítio.
   Certo: a peça fica lá. Errado: volta à lista e aparece uma pista curta.
   Também funciona sem arrastar: clicar na peça e depois no sítio.
   O jogo «Completa o apontamento» também a usa e está em js/jogo-apontamento.js.
   O jogo das coordenadas (clicar no mapa) usa a mesma página e está em js/coordenadas.js.
   O jogo do cofre (localização relativa) também, e está em js/cofre.js.
   O jogo da imagem mistério (sem peças: a turma responde sentada) está em js/misterio.js.
   O jogo «Mais ou menos?» (a turma toda aposta) também, e está em js/mais.js.
   O debate «De que lado estás?» também, e está em js/lado.js.
   Os jogos de equipa contra equipa (jogo do galo, 4 em linha e conquista do mapa) também: js/duelo.js, js/galo.js, js/linha4.js e js/conquista.js.
   O jogo «Corrida de viajantes» (todos os grupos ao mesmo tempo) também: js/corrida.js.
   O motor está em js/arrastar-motor.js, os conteúdos em js/arrastar-dados.js e os desenhos em js/arrastar-figuras.js.
   ===================================================================== */
var ARR = { jogo: null, nivel: 0, pecas: [], motor: null };
var JOGOS_GERAIS = ['corrida', 'galo', 'linha4', 'conquista', 'lado', 'apontamento'];

function arrJogo(id) { return ARRASTAR.filter(function (j) { return j.id === id; })[0]; }
/* O nível de um jogo que trata uma parte do Caderno (campo cad dos níveis): '/2', ou '' para abrir no primeiro. */
function arrNivelDaParte(j, id) { var i = j.niveis.map(function (n) { return arrLiga(n.cad || [], id); }).indexOf(true); return i < 0 ? '' : '/' + (i + 1); }
/* Jogos ligados a uma parte do Caderno (a chave pode ser o início do id). */
function arrLiga(cad, id) { return cad.some(function (c) { return c === id || (c.slice(-1) === '-' && id.indexOf(c) === 0); }); }
function arrDoCaderno(id) { return ARRASTAR.filter(function (j) { return arrLiga(j.cad, id); }); }

function renderArrastar(app, parte) {
  arrFechar();
  var p = (parte || '').split('/'), j = arrJogo(p[0]);
  if (p[0] === 'lado') return renderLado(app, p.slice(1));
  if (DUELOS[p[0]]) return renderDuelo(app, p[0], p.slice(1));
  if (p[0] === 'apontamento') return renderApontamento(app, p.slice(1));
  if (j) return arrAbrir(app, j, Math.min(j.niveis.length, Math.max(1, +p[1] || 1)) - 1);
  var itens = ARRASTAR.map(function (x) { return { j: x, anos: [x.ano], temas: temasLigados('jogo', x.id) }; }), partes = apoItens(), des = desItens(), lados = ladoItens(), duelos = dueItens(), tudo = itens.concat(partes, lados, duelos, des), passa = function (x) { return filtroPassa(x.anos, x.temas); };
  /* Os jogos que servem para qualquer matéria, pela ordem escolhida pelo Nuno (26/12/2026). */
  var gerais = JOGOS_GERAIS.concat(Object.keys(DUELOS).filter(function (id) { return JOGOS_GERAIS.indexOf(id) < 0; })).map(function (id) {
    if (id === 'lado') return lados.some(passa) ? ladoCartao() : '';
    if (id === 'apontamento') return partes.some(passa) ? '<article class="cartao arr-cartao"><h3><span aria-hidden="true">📝</span> Completa o apontamento</h3><p>O apontamento do Caderno com espaços. Os alunos arrastam as palavras e no fim passam o texto completo.</p><div class="acoes"><a class="btn p s" href="#arrastar/apontamento">Escolher a matéria</a></div></article>' : '';
    return duelos.some(function (x) { return x.id === id && passa(x); }) ? dueCartao(id) : '';
  }).join('');
  app.innerHTML = '<div class="wrap sec arr-ind"><div class="mapas-topo"><h1>Jogos</h1></div>' +
    '<p class="imp-intro">Primeiro, os jogos para qualquer matéria. Depois, os desafios em grupo e os jogos de cada ano. Quase todos os de cada ano são para chamar um aluno de cada vez ao computador: se errar, aparece uma pista e tenta outra vez.</p>' +
    filtroHtml(tudo) + (tudo.some(passa) ? '' : filtroVazio('jogos')) +
    (gerais ? '<h2 class="imp-g">Para qualquer matéria</h2><div class="grelha arr-gerais">' + gerais + '</div>' : '') +
    (des.some(passa) ? '<article class="cartao arr-cartao arr-largo"><div><h3><span aria-hidden="true">👥</span> Desafios em grupo</h3><p>Um problema para boa parte da aula. Cada grupo debate, decide numa folha e defende a sua solução.</p></div><div class="acoes"><a class="btn p" href="#desafios">Abrir os desafios em grupo</a></div></article>' : '') +
    [7, 8].map(function (a) {
      var l = itens.filter(function (x) { return x.j.ano === a && passa(x); }); if (!l.length) return '';
      return '<h2 class="imp-g">Jogos do ' + a + '.º ano</h2><div class="grelha">' + l.map(function (y) {
        var x = y.j;
        return '<article class="cartao arr-cartao"><h3><span aria-hidden="true">' + x.ic + '</span> ' + esc(x.t) + '</h3><p>' + esc(x.d) + '</p><div class="acoes">' + x.niveis.map(function (n, i) {
          return '<a class="btn ' + (i ? 'o' : 'p') + ' s" href="#arrastar/' + x.id + '/' + (i + 1) + '">' + esc(n.n) + '</a>';
        }).join('') + '</div></article>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  filtroLigar(app, function () { renderArrastar(app, ''); });
}

function arrAbrir(app, j, nivel) {
  ARR.jogo = j; ARR.nivel = nivel;
  app.innerHTML = '<div class="wrap sec"><p><a class="btn o" href="#arrastar">← Jogos</a></p></div>';
  var el = document.createElement('div'); el.id = 'arr'; el.className = 'arr';
  document.body.appendChild(el); document.body.classList.add('arr-aberto');
  arrComecar();
}
function arrFechar() {
  ladoFechar(); dueFechar();
  if (ARR.motor) { ARR.motor.desligar(); ARR.motor = null; }
  var el = $('#arr'); if (!el) return;
  if (document.fullscreenElement && !emAula()) document.exitFullscreen().catch(function () {});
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

/* A barra de cima (título, níveis e botões) é igual em todos os jogos. */
function arrBarra(solucao) {
  var j = ARR.jogo;
  return '<div class="pb"><span class="tt">' + esc(j.t) + '</span>' +
    (j.niveis.length > 1 ? '<span class="arr-niveis">' + j.niveis.map(function (x, i) { return '<button class="btn s' + (i === ARR.nivel ? ' on' : '') + '" data-nivel="' + i + '"' + (i === ARR.nivel ? ' aria-current="true"' : '') + '>' + esc(x.n) + '</button>'; }).join('') + '</span>' : '') +
    '<button class="btn s" id="arrRe">Recomeçar</button><button class="btn s" id="arrSol">' + solucao + '</button><button class="btn s" id="arrEcra">' + (document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro') + '</button>' + (emAula() && !CAD.voltar ? '' : '<button class="btn s p" id="arrSair">' + (CAD.voltar ? 'Voltar ao caderno' : 'Sair') + '</button>') + '</div>';
}
function arrBarraLigar(el, solucao) {
  $$('[data-nivel]', el).forEach(function (b) { b.onclick = function () { arrNivel(+b.dataset.nivel); }; });
  $('#arrRe').onclick = arrComecar;
  $('#arrSol').onclick = solucao;
  $('#arrEcra').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) aulaEcra(el).requestFullscreen().catch(function () {}); };
  /* Durante uma aula sai-se pela barra de baixo. */
  if ($('#arrSair')) $('#arrSair').onclick = function () { location.hash = CAD.voltar ? '#caderno/' + CAD.voltar : ARR.jogo.lista || '#arrastar'; };
}

function arrComecar() {
  if (ARR.motor) ARR.motor.desligar();
  var j = ARR.jogo, n = j.niveis[ARR.nivel], el = $('#arr');
  if (n.tipo === 'grelha') return coordComecar(el, n);
  if (n.tipo === 'cofre') return cofComecar(el, n);
  if (n.tipo === 'misterio') return misComecar(el, n);
  if (n.tipo === 'aposta') return maisComecar(el, n);
  if (n.tipo === 'texto') return apoComecar(el, n);
  ARR.pecas = baralhar(n.pecas).map(function (p) { return { p: p, feita: false }; });
  el.innerHTML = arrBarra('Ver solução') +
    '<div class="arr-corpo ' + n.tipo + '"><div class="arr-palco">' + arrTabuleiro(n) + '</div><div class="arr-lista' + (ARR.pecas.length > 11 ? ' muitas' : '') + '" aria-label="Peças">' + ARR.pecas.map(function (x, i) {
      return '<button type="button" class="arr-peca" data-peca="' + i + '">' + arrTexto(x.p) + '</button>';
    }).join('') + '</div></div><div class="arr-pe"><p id="arrMsg" role="status" aria-live="polite"></p><span id="arrConta"></span></div>';
  arrMsg('', n.pede); arrConta();
  arrBarraLigar(el, function () { ARR.pecas.forEach(function (x, i) { if (!x.feita) arrPor(i, 'dada'); }); ARR.motor.escolher(null); arrFim(true); });
  var peca = function (b) { return ARR.pecas[+b.dataset.peca].p; };
  ARR.motor = arrLigar({
    raiz: el, pecas: $$('[data-peca]', el), alvos: $$('[data-alvo]', el), varias: n.tipo === 'colunas',
    serve: function (b, a) { return peca(b)[0] === a.dataset.alvo || peca(b)[2]; },
    certo: function (b) { arrPor(+b.dataset.peca, ''); arrMsg('certo', peca(b)[1] + '.'); },
    errado: function (b, a, pista) { arrMsg('errado', pista); },
    completo: function () { arrFim(false); }
  });
}
function arrMsg(tipo, txt) { var m = $('#arrMsg'); m.className = tipo; m.innerHTML = txt ? (tipo === 'errado' ? '<b>Ainda não.</b> Pista: ' : tipo === 'certo' ? '<b>Certo!</b> ' : '') + esc(txt) : ''; }
function arrConta() { $('#arrConta').textContent = ARR.pecas.filter(function (x) { return x.feita; }).length + ' de ' + ARR.pecas.length; }
function arrPor(i, cls) {
  var x = ARR.pecas[i], a = $('[data-alvo="' + x.p[0] + '"]', $('#arr')), b = $('[data-peca="' + i + '"]', $('#arr'));
  x.feita = true; ARR.motor.acabar(b, a);
  if (a.classList.contains('arr-col')) $('.arr-dentro', a).insertAdjacentHTML('beforeend', '<span class="arr-posta ' + cls + '">' + arrTexto(x.p) + '</span>');
  else { a.innerHTML = arrTexto(x.p); if (cls) a.classList.add(cls); a.setAttribute('aria-label', x.p[1]); }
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
});
document.addEventListener('fullscreenchange', function () { if ($('#arrEcra')) $('#arrEcra').textContent = document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro'; });
