/* =====================================================================
   DESAFIOS EM GRUPO, tipo 'orientacao': andar num mapa com a bússola e as coordenadas.
   Ideia do Nuno para o 7.º ano (24/12/2026). Cada decisão é uma lista de passos: 'N', 'S', 'E' ou 'O'.
   Os poços e a aldeia só aparecem no mapa quando o grupo lá chega (ou nos resultados):
   antes disso, os alunos têm de os procurar pelas coordenadas.
   O mapa tem graus do mesmo tamanho nos dois sentidos, como o jogo «Latitude e longitude».
   ===================================================================== */
var ORI_RUMO = { N: [0, 1, 'Norte'], S: [0, -1, 'Sul'], E: [1, 0, 'Este'], O: [-1, 0, 'Oeste'] };

function oriTem(l, p) { return l.some(function (x) { return x[0] === p[0] && x[1] === p[1]; }); }
function oriCoord(p) { return p[1] + '° N, ' + p[0] + '° E'; }
function oriPoco(d, p) { return Object.keys(d.pocos).filter(function (k) { return d.pocos[k][0] === p[0] && d.pocos[k][1] === p[1]; })[0]; }

function oriConta(d, dec) {
  var p = d.partida, r = { caminho: [p], pocos: [], agua: d.garrafas, gasta: 0, passos: dec.length, eur: 0 };
  dec.forEach(function (k) {
    p = [p[0] + ORI_RUMO[k][0], p[1] + ORI_RUMO[k][1]];
    var c = oriTem(d.dunas, p) ? 2 : 1, w = oriPoco(d, p);
    r.caminho.push(p); r.agua -= c; r.gasta += c;
    if (w) { r.agua = d.garrafas; if (r.pocos.indexOf(w) < 0) r.pocos.push(w); }
  });
  r.em = p; r.poco = dec.length ? oriPoco(d, p) : ''; r.chegou = p[0] === d.chegada[0] && p[1] === d.chegada[1];
  return r;
}
function oriFalta(d, c) { return c.chegou ? '' : 'Não chegaram à aldeia' + (c.agua ? '.' : ': acabou a água.'); }
/* Junta um passo à decisão, ou devolve a razão para não o poder dar. */
function oriPasso(d, dec, k) {
  var c = oriConta(d, dec), p = [c.em[0] + ORI_RUMO[k][0], c.em[1] + ORI_RUMO[k][1]];
  if (c.chegou) return '';
  if (p[0] < d.lon[0] || p[0] > d.lon[1] || p[1] < d.lat[0] || p[1] > d.lat[1]) return 'Por aí saem do mapa.';
  if (oriTem(d.montanhas, p)) return 'Por aí há montanhas. Não dá para passar.';
  if (!c.agua) return 'Acabou a água. Tirem alguns passos e procurem um poço.';
  if (oriTem(d.dunas, p) && c.agua < 2) return 'Na duna gastam 2 garrafas e só têm 1.';
  dec.push(k); return '';
}

/* ---------- O mapa ---------- */
function oriMapa(d, dec, tudo) {
  var X = function (l) { return 120 + (l - d.lon[0]) * 100; }, Y = function (l) { return 50 + (d.lat[1] - l) * 100; };
  var W = X(d.lon[1]) + 170, H = Y(d.lat[0]) + 95, g = '', i, c = oriConta(d, dec), xr = W - 72;
  for (i = d.lon[0]; i <= d.lon[1]; i++) g += '<path class="g" d="M' + X(i) + ',14V' + (H - 48) + '"/><text x="' + X(i) + '" y="' + (H - 14) + '">' + i + '° E</text>';
  for (i = d.lat[0]; i <= d.lat[1]; i++) g += '<path class="g" d="M78,' + Y(i) + 'H' + (X(d.lon[1]) + 36) + '"/><text x="38" y="' + (Y(i) + 9) + '">' + i + '° N</text>';
  var em = function (p, h) { return '<g transform="translate(' + X(p[0]) + ' ' + Y(p[1]) + ')">' + h + '</g>'; };
  var sinal = function (p, cor, ic, n, ao) { return em(p, '<circle r="27" fill="' + cor + '" stroke="#fff" stroke-width="4"/><text y="10" class="i">' + ic + '</text>' + (n ? '<text class="n" y="' + (ao || 52) + '">' + n + '</text>' : '')); };
  var pocos = Object.keys(d.pocos).filter(function (k) { return tudo || c.pocos.indexOf(k) >= 0; });
  return '<svg class="do" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Mapa do deserto com latitudes de ' + d.lat[0] + '° a ' + d.lat[1] + '° norte e longitudes de ' + d.lon[0] + '° a ' + d.lon[1] + '° este. O Tomás está em ' + oriCoord(d.partida) + '.">' +
    '<rect class="f" width="' + W + '" height="' + H + '"/><rect class="a" x="78" y="14" width="' + (X(d.lon[1]) - 42) + '" height="' + (H - 62) + '"/>' + g +
    d.dunas.map(function (p) { return em(p, '<circle class="h" r="38"/><path class="d" d="M-32,6Q-16,-16 0,6Q16,-16 32,6M-22,22Q-8,4 6,22Q16,8 26,22"/>'); }).join('') +
    d.montanhas.map(function (p) { return em(p, '<path class="m" d="M-44,30L-14,-34L6,8L18,-14L44,30Z"/><path class="v" d="M-14,-34L-24,-13L-15,-18L-6,-12Z"/>'); }).join('') +
    (dec.length ? '<path class="p" d="M' + c.caminho.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join('L') + '"/>' : '') +
    sinal(d.partida, '#D8432A', dec.length ? '●' : '🚙', 'Tomás') + pocos.map(function (k) { return sinal(d.pocos[k], '#2a8fd8', '💧', 'Poço ' + k, -36); }).join('') +
    (tudo || c.chegou ? sinal(d.chegada, '#2f7d4f', '🏠', 'Aldeia', -36) : '') +
    (dec.length && !c.chegou ? em(c.em, '<circle r="24" fill="#fff" stroke="#D8432A" stroke-width="6"/><text y="10" class="i">🚙</text>') : '') +
    '<g class="r" transform="translate(' + xr + ' 105)"><path d="M0,-46L11,-11L46,0L11,11L0,46L-11,11L-46,0L-11,-11Z"/><path class="rn" d="M0,-46L11,-11H-11Z"/><text y="-54">N</text><text y="74">S</text><text x="60" y="9">E</text><text x="-60" y="9">O</text></g>' +
    '</svg><p class="df-leg"><span><svg viewBox="-46 -38 92 70" class="do-l"><path class="m" d="M-44,30L-14,-34L6,8L18,-14L44,30Z"/></svg>Montanhas: não se passa</span><span><svg viewBox="-40 -20 80 46" class="do-l"><path class="d" d="M-32,6Q-16,-16 0,6Q16,-16 32,6M-22,22Q-8,4 6,22Q16,8 26,22"/></svg>Dunas: gastam 2 garrafas</span></p>';
}
function oriPistas(d) {
  return '<h2>Onde há água?</h2><table class="des-t do-t"><thead><tr><th></th><th>Latitude</th><th>Longitude</th></tr></thead><tbody>' + Object.keys(d.pocos).map(function (k) { return ['💧 Poço ' + k, d.pocos[k]]; }).concat([['🏠 Aldeia', d.chegada]]).map(function (x) {
    return '<tr><th scope="row">' + x[0] + '</th><td>' + x[1][1] + '° N</td><td>' + x[1][0] + '° E</td></tr>';
  }).join('') + '</tbody></table><ul>' + d.pistas.map(function (p) { return '<li>' + desTxt(p, d, 0) + '</li>'; }).join('') + '</ul>';
}

/* ---------- O porta-voz marca o caminho, com a rosa dos ventos ---------- */
function oriDecidir(d, r, c, g) {
  var gar = '', i, diz = c.chegou ? 'Chegaram à aldeia!' : c.poco ? 'Poço ' + c.poco + ': encheram as garrafas!' : !c.agua ? 'Acabou a água!' : 'Para onde vão?';
  for (i = 0; i < d.garrafas; i++) gar += '<i class="' + (i < c.agua ? 'cheia' : '') + '"></i>';
  return '<div class="des-ori"><div class="des-fig">' + oriMapa(d, r) + '</div><section class="des-iti"><h2 role="status">' + diz + '</h2><div class="do-rosa">' + ['N', 'O', 'E', 'S'].map(function (k) {
    return '<button class="btn p do-' + k + '" data-rumo="' + k + '"' + (c.chegou ? ' disabled' : '') + '>' + ORI_RUMO[k][2] + '</button>';
  }).join('') + '<span aria-hidden="true">🧭</span></div><p class="do-gar"><b>Água</b><span role="img" aria-label="' + c.agua + ' de ' + d.garrafas + ' garrafas">' + gar + '</span></p><p>Estão em <b>' + oriCoord(c.em) + '</b></p><p>Gastaram <b>' + c.gasta + (c.gasta === 1 ? ' garrafa' : ' garrafas') + '</b></p>' +
    (r.length ? '<button class="btn o s" id="desVolta">← Tirar o último passo</button>' : '') + '</section></div>';
}
function oriResultado(d, dec, n) { return '<div class="do-fim"><h2>' + esc(n) + '</h2><div class="des-fig">' + oriMapa(d, dec, true) + '</div></div>'; }

/* ---------- A folha: o mapa para riscar e a lista de passos ---------- */
function oriFolha(d) {
  return '<div class="df-ori">' + oriMapa(d, []) + '</div><div class="df-duas do-duas"><div>' + oriPistas(d) + '</div><div><table class="df-plano"><caption>O nosso caminho</caption><thead><tr><th>Direção (N, S, E ou O)</th><th>Quantos passos?</th><th>Garrafas que sobram</th></tr></thead><tbody>' + new Array(8).join('<tr><td></td><td></td><td></td></tr>') + '</tbody></table></div></div>' +
    '<p><b>1.</b> Marquem no mapa os poços e a aldeia. <b>2.</b> Desenhem o caminho a lápis. <b>3.</b> Contem a água.</p><p><b>Porque escolheram este caminho?</b></p>' + new Array(4).join('<div class="df-linha"></div>');
}
