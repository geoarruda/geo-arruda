/* =====================================================================
   JOGO DAS COORDENADAS (#arrastar/coordenadas/<nível>), 7.º ano.
   O site pede um ponto (20° N, 20° E) e o aluno clica no cruzamento certo do mapa;
   no último nível é ao contrário: vê o ponto e escolhe as coordenadas.
   Faz parte da página "Jogos": a barra, as mensagens e os níveis são os de js/arrastar.js
   e a entrada do jogo está em js/arrastar-dados.js (níveis com tipo 'grelha').
   O mapa é o da ficha "Caça ao tesouro com coordenadas": paralelos e meridianos direitos,
   de 20° em 20°, com 1° sempre do mesmo tamanho para os dois lados (não deformar).
   ===================================================================== */
/* [latitude, longitude, o que lá fica, grupo]. Norte e este são positivos; sul e oeste, negativos.
   Grupos: ne, no, se, so (os quatro quadrantes) e z (em cima do Equador ou de Greenwich).
   Os países foram confirmados por programa com js/mapa.js: ao acrescentar um ponto, confirmar também. */
var COORD_PONTOS = [
  [20, 20, 'no Chade, em África', 'ne'], [60, 100, 'na Rússia, na Ásia', 'ne'], [40, 40, 'na Turquia', 'ne'], [60, 40, 'na Rússia, na Europa', 'ne'],
  [40, 80, 'na China', 'ne'], [40, 100, 'na China', 'ne'], [20, 80, 'na Índia', 'ne'], [20, 140, 'no oceano Pacífico', 'ne'],
  [40, -100, 'nos Estados Unidos', 'no'], [40, -80, 'nos Estados Unidos', 'no'], [60, -120, 'no Canadá', 'no'], [60, -100, 'no Canadá', 'no'],
  [20, -100, 'no México', 'no'], [20, -40, 'no oceano Atlântico', 'no'], [40, -40, 'no oceano Atlântico', 'no'], [40, -160, 'no oceano Pacífico', 'no'],
  [-20, 140, 'na Austrália', 'se'], [-20, 20, 'na Namíbia, em África', 'se'], [-20, 80, 'no oceano Índico', 'se'], [-40, 100, 'no oceano Índico', 'se'], [-20, 40, 'no oceano Índico, perto de Moçambique', 'se'],
  [-20, -60, 'no Paraguai, na América do Sul', 'so'], [-20, -100, 'no oceano Pacífico', 'so'], [-40, -20, 'no oceano Atlântico', 'so'], [-40, -120, 'no oceano Pacífico', 'so'], [-20, -20, 'no oceano Atlântico', 'so'],
  [20, 0, 'no Mali, em África', 'z'], [0, 20, 'na República Democrática do Congo, em África', 'z'], [0, 40, 'no Quénia, em África', 'z'], [0, -60, 'no Brasil', 'z'], [0, 100, 'na Indonésia', 'z'], [0, -140, 'no oceano Pacífico', 'z'], [0, 80, 'no oceano Índico', 'z']
];
var COORD = { pontos: [], i: 0, feito: false, cur: null };

function coordLat(v) { return Math.abs(v) + '°' + (v > 0 ? ' N' : v < 0 ? ' S' : ''); }
function coordLon(v) { return Math.abs(v) + '°' + (v > 0 ? ' E' : v < 0 ? ' O' : ''); }
function coordTxt(lat, lon) { return coordLat(lat) + ', ' + coordLon(lon); }

/* Mapa: 5 unidades por grau, com o ponto (0°, 0°) na origem. */
var COORD_ESC = 5;
var coordMapa = (function () {
  var feito = '';
  /* js/mapa.js está na projeção Natural Earth 1: volta a graus (Newton) e passa para esta grelha. */
  function grelha(x, y) {
    var Y = (280 - y) / 180, f = Y, k, a, b, l;
    for (k = 0; k < 12; k++) {
      a = f * f; b = a * a;
      f -= (f * (1.007226 + a * (0.015085 + b * (-0.044475 + 0.028874 * a - 0.005916 * b))) - Y) / (1.007226 + a * (0.045255 + b * (-0.311325 + 0.259866 * a - 0.065076 * b)));
    }
    a = f * f; b = a * a;
    l = (x - 500) / 180 / (0.8707 + a * (-0.131979 + a * (-0.013791 + b * (0.003971 * a - 0.001529 * b))));
    var g = 180 / Math.PI * COORD_ESC;
    return Math.max(-900, Math.min(900, l * g)).toFixed(1) + ',' + Math.max(-450, Math.min(450, -f * g)).toFixed(1);
  }
  return function () {
    if (feito) return feito;
    var s = '<rect class="co-mar" x="-900" y="-450" width="1800" height="900"/><g class="co-terra">' + window.GEO_MAPA.countries.concat(window.GEO_ANTARTIDA).map(function (c) {
      return '<path d="' + c.d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, x, y) { return grelha(+x, +y); }) + '"/>';
    }).join('') + '</g><g class="co-linhas">', v, p;
    for (v = -160; v <= 160; v += 20) if (v) s += '<path d="M' + v * COORD_ESC + ',-450V450"/>';
    for (v = -80; v <= 80; v += 20) if (v) s += '<path d="M-900,' + v * COORD_ESC + 'H900"/>';
    s += '</g><path class="co-eq" d="M-900,0H900"/><path class="co-gr" d="M0,-450V450"/><rect class="co-moldura" x="-900" y="-450" width="1800" height="900"/><g class="co-nums">';
    for (v = -160; v <= 160; v += 20) { p = coordLon(v).replace(' ', ''); s += [-464, 490].map(function (y) { return '<text class="co-lon" data-lon="' + v + '" x="' + v * COORD_ESC + '" y="' + y + '">' + p + '</text>'; }).join(''); }
    for (v = -80; v <= 80; v += 20) { p = coordLat(v).replace(' ', ''); s += [[-912, 'end'], [912, 'start']].map(function (l) { return '<text class="co-lat" data-lat="' + v + '" x="' + l[0] + '" y="' + (-v * COORD_ESC + 11) + '" text-anchor="' + l[1] + '">' + p + '</text>'; }).join(''); }
    return feito = s + '</g><text class="co-nome co-lat" x="-888" y="-12">Equador</text><text class="co-nome co-lon" x="12" y="-416">Greenwich</text>';
  };
})();

/* Dez pontos por jogo, dos quatro quadrantes, evitando dois seguidos no mesmo. */
function coordSortear(n) {
  var l = [];
  ['ne', 'no', 'se', 'so'].concat(n.ver === 'pontos' ? [] : ['z']).forEach(function (g) { l = l.concat(baralhar(COORD_PONTOS.filter(function (p) { return p[3] === g; })).slice(0, 2)); });
  var falta = baralhar(COORD_PONTOS.filter(function (p) { return p[3] !== 'z' && l.indexOf(p) < 0; }));
  l = baralhar(l.concat(falta.slice(0, 10 - l.length)));
  for (var i = 1; i < l.length; i++) if (l[i][3] === l[i - 1][3]) for (var j = i + 1; j < l.length; j++) if (l[j][3] !== l[i - 1][3]) { var t = l[i]; l[i] = l[j]; l[j] = t; break; }
  return l;
}

/* A pista diz o que rever, sem dar a resposta. */
function coordPista(p, lat, lon) {
  if (lat === p[1] && lon === p[0]) return 'Trocaste as duas. A latitude lê-se nos números do lado; a longitude, nos números de cima.';
  if (lat === p[0]) {
    if (lon === -p[1]) return 'A latitude está certa. Na longitude, E (este) é à direita de Greenwich e O (oeste) é à esquerda.';
    return p[1] ? 'A latitude está certa. Agora procura a longitude nos números de cima.' : 'A latitude está certa. Que linha tem a longitude 0°?';
  }
  if (lon === p[1]) {
    if (lat === -p[0]) return 'A longitude está certa. Na latitude, N (norte) é acima do Equador e S (sul) é abaixo.';
    return p[0] ? 'A longitude está certa. Agora procura a latitude nos números do lado.' : 'A longitude está certa. Que linha tem a latitude 0°?';
  }
  return 'Começa pela latitude, nos números do lado. Depois procura a longitude, nos números de cima.';
}

function coordComecar(el, n) {
  COORD.pontos = coordSortear(n); COORD.i = 0;
  el.innerHTML = arrBarra('Mostrar resposta') +
    '<div class="co-corpo"><div class="co-pede" id="coPede"></div><div class="arr-palco co-palco"><div class="arr-caixa" style="--rz:2.02"><svg class="co-mapa' + (n.guias ? ' guias' : '') + '" id="coMapa" viewBox="-1010 -500 2020 1000" ' +
    (n.ver === 'pontos' ? 'role="img" aria-label="Planisfério com paralelos e meridianos"' : 'tabindex="0" role="application" aria-label="Planisfério. Usa as setas para mudar de ponto e Enter para escolher."') + '>' + coordMapa() +
    '<path id="coCruz" class="co-cruz"/><g id="coFeitos"></g><g id="coCursor" hidden><circle r="17"/></g><g id="coCerto"></g></svg></div></div></div>' +
    '<div class="arr-pe"><p id="arrMsg" role="status" aria-live="polite"></p><button class="btn p" id="coSeg" hidden>Ponto seguinte →</button><span id="arrConta"></span></div>';
  arrBarraLigar(el, function () { coordResolver(n, true); });
  $('#coSeg').onclick = function () { COORD.i++; coordPonto(n); };
  ARR.motor = { desligar: function () {} };
  if (n.ver !== 'pontos') coordLigarMapa(n);
  coordPonto(n);
}

function coordPonto(n) {
  var p = COORD.pontos[COORD.i], pede = $('#coPede');
  COORD.feito = false; COORD.cur = null;
  $('#coCerto').innerHTML = ''; $('#coCruz').setAttribute('d', ''); $('#coCursor').setAttribute('hidden', ''); coordNumeros(null);
  $('#coSeg').hidden = true; $('#arrSol').disabled = false;
  $('#arrConta').textContent = 'Ponto ' + (COORD.i + 1) + ' de ' + COORD.pontos.length;
  arrMsg('', n.pede);
  if (n.ver !== 'pontos') {
    pede.innerHTML = '<span class="co-lat"><small>Latitude</small> ' + coordLat(p[0]) + '</span><span class="co-lon"><small>Longitude</small> ' + coordLon(p[1]) + '</span>';
    return;
  }
  $('#coCerto').innerHTML = '<g class="co-pergunta" transform="translate(' + p[1] * COORD_ESC + ' ' + -p[0] * COORD_ESC + ')"><circle r="22"/><text y="11">?</text></g>';
  var ops = [[p[0], p[1]], [-p[0], p[1]], [p[0], -p[1]], Math.abs(p[1]) <= 80 && Math.abs(p[1]) !== Math.abs(p[0]) ? [p[1], p[0]] : [-p[0], -p[1]]];
  pede.innerHTML = baralhar(ops).map(function (o) { return '<button class="btn" data-lat="' + o[0] + '" data-lon="' + o[1] + '">' + coordTxt(o[0], o[1]) + '</button>'; }).join('');
  $$('button', pede).forEach(function (b) { b.onclick = function () {
    if (COORD.feito) return;
    var la = +b.dataset.lat, lo = +b.dataset.lon;
    if (la === p[0] && lo === p[1]) return coordResolver(n, false);
    b.disabled = true; b.classList.add('nao'); arrMsg('errado', coordPista(p, la, lo));
  }; });
}

/* Mostra o ponto certo, com as linhas até aos números, e deixa um pino no mapa. */
function coordResolver(n, dada) {
  if (COORD.feito) return;
  var p = COORD.pontos[COORD.i], x = p[1] * COORD_ESC, y = -p[0] * COORD_ESC, ultimo = COORD.i === COORD.pontos.length - 1;
  COORD.feito = true; $('#arrSol').disabled = true; $('#coCursor').setAttribute('hidden', '');
  coordCruz(p[0], p[1]); coordNumeros(p);
  $('#coCerto').innerHTML = '<circle class="co-ok' + (dada ? ' dada' : '') + '" cx="' + x + '" cy="' + y + '" r="20"/>';
  $('#coFeitos').insertAdjacentHTML('beforeend', '<circle class="co-ok' + (dada ? ' dada' : '') + '" cx="' + x + '" cy="' + y + '" r="9"/>');
  $$('#coPede button').forEach(function (b) { b.disabled = true; if (+b.dataset.lat === p[0] && +b.dataset.lon === p[1]) b.classList.add('sim'); });
  var m = $('#arrMsg'), frase = coordTxt(p[0], p[1]) + ' fica ' + p[2] + '.';
  m.className = dada ? '' : 'certo'; m.innerHTML = '<b>' + (dada ? 'Resposta:' : 'Certo!') + '</b> ' + esc(frase);
  if (ultimo) {
    var seg = ARR.jogo.niveis[ARR.nivel + 1];
    m.innerHTML += ' <button class="btn p s" id="arrSeg">' + (seg ? 'Seguinte: ' + esc(seg.n) + ' →' : 'Jogar outra vez') + '</button>';
    $('#arrSeg').onclick = function () { if (seg) arrNivel(ARR.nivel + 1); else arrComecar(); };
    $('#arrSeg').focus({ preventScroll: true });
  } else { $('#coSeg').hidden = false; $('#coSeg').focus({ preventScroll: true }); }
}
function coordCruz(lat, lon) { $('#coCruz').setAttribute('d', 'M-900,' + -lat * COORD_ESC + 'H900M' + lon * COORD_ESC + ',-450V450'); }
function coordNumeros(p) {
  $$('#coMapa [data-lat]').forEach(function (t) { t.classList.toggle('on', !!p && +t.dataset.lat === p[0]); });
  $$('#coMapa [data-lon]').forEach(function (t) { t.classList.toggle('on', !!p && +t.dataset.lon === p[1]); });
}

function coordLigarMapa(n) {
  var svg = $('#coMapa'), lim = function (v, m) { return Math.max(-m, Math.min(m, v)) + 0; };
  /* O cruzamento mais perto do rato; fora do mapa, nada. */
  function perto(e) {
    var q = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    if (Math.abs(q.x) > 930 || Math.abs(q.y) > 470) return null;
    return [lim(Math.round(-q.y / COORD_ESC / 20) * 20, 80), lim(Math.round(q.x / COORD_ESC / 20) * 20, 160)];
  }
  function cursor(c) {
    if (COORD.feito) return;
    COORD.cur = c; var g = $('#coCursor');
    if (c) { g.removeAttribute('hidden'); g.setAttribute('transform', 'translate(' + c[1] * COORD_ESC + ' ' + -c[0] * COORD_ESC + ')'); } else g.setAttribute('hidden', '');
    if (n.guias) { if (c) coordCruz(c[0], c[1]); else $('#coCruz').setAttribute('d', ''); coordNumeros(c); }
  }
  function escolher(c) {
    if (COORD.feito || !c) return;
    var p = COORD.pontos[COORD.i];
    if (c[0] === p[0] && c[1] === p[1]) return coordResolver(n, false);
    cursor(c); arrMsg('errado', coordPista(p, c[0], c[1]));
    $('#arrMsg').insertAdjacentHTML('afterbegin', '<span class="sr">Escolheste ' + coordTxt(c[0], c[1]) + '. </span>');
    var g = $('#coCursor'); g.classList.add('nao'); setTimeout(function () { g.classList.remove('nao'); }, 700);
  }
  svg.addEventListener('pointermove', function (e) { cursor(perto(e)); });
  svg.addEventListener('pointerleave', function () { cursor(null); });
  svg.addEventListener('click', function (e) { escolher(perto(e)); });
  svg.addEventListener('keydown', function (e) {
    var d = { ArrowUp: [20, 0], ArrowDown: [-20, 0], ArrowLeft: [0, -20], ArrowRight: [0, 20] }[e.key], c = COORD.cur || [0, 0];
    if (d) { e.preventDefault(); cursor(COORD.cur ? [lim(c[0] + d[0], 80), lim(c[1] + d[1], 160)] : c); }
    /* preventDefault: sem isto, o mesmo Enter carregava logo no "Ponto seguinte". */
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); escolher(COORD.cur); }
  });
}
