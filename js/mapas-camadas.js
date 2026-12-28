/* =====================================================================
   CAMADAS DESENHADAS do «Mapa interativo»: o que não é um valor por país.
   linhas (equador, trópicos…), zonas climáticas, biomas, relevo e rios, e os
   pontos das maiores cidades, por cima da taxa de urbanização.
   Os desenhos dos biomas, da altitude e dos rios estão em js/mapas-naturais.js
   (gerado), que só se carrega quando faz falta. O ecrã está em js/mapas.js.

   Cada camada: nome, exp (a frase por cima do mapa), fonte, leg() (legenda:
   [cor, nome, chave]), desenha(M) (o SVG) e rotulo(chave) (o texto ao passar a seta).
   As chaves têm sempre dois pontos ('bio:S'), para não se confundirem com os países.
   ===================================================================== */
/* A lista de escolha: uma camada nova entra num destes grupos. */
var MAPAS_GRUPOS = [
  ['7.º ano', ['continentes', 'linhas', 'zonas', 'biomas', 'relevo']],
  ['8.º ano: população', ['natalidade', 'mortalidade', 'fecundidade', 'mort_infantil', 'esperanca', 'densidade', 'idh']],
  ['8.º ano: cidades e economia', ['urbana', 'renovavel', 'setor1', 'setor2', 'setor3', 'desemprego', 'comercio', 'internet']]
];
var LINHAS_TERRA = {
  arctico: { n: 'Círculo Polar Ártico', lat: 66.5, g: '66,5° N' },
  cancer: { n: 'Trópico de Câncer', lat: 23.5, g: '23,5° N' },
  equador: { n: 'Equador', lat: 0, g: '0°', cor: '#c8102e' },
  capricornio: { n: 'Trópico de Capricórnio', lat: -23.5, g: '23,5° S' },
  antartico: { n: 'Círculo Polar Antártico', lat: -66.5, g: '66,5° S' },
  greenwich: { n: 'Meridiano de Greenwich', g: '0°', cor: '#6a1b9a' }
};
var ZONAS_CLIMA = {
  quente: { n: 'Zona quente', cor: '#f07f3c', f: 'Entre os trópicos, perto do Equador', b: [[23.5, -23.5]], r: [['Zona quente', -140, 0]] },
  temperada: { n: 'Zonas temperadas', cor: '#6db956', f: 'Entre os trópicos e os círculos polares', b: [[66.5, 23.5], [-23.5, -66.5]], r: [['Zona temperada do norte', -168, 42], ['Zona temperada do sul', -140, -45]] },
  fria: { n: 'Zonas frias', cor: '#4a90d9', f: 'Perto dos polos', b: [[90, 66.5], [-66.5, -90]], r: [['Zona fria do norte', 8, 77], ['Zona fria do sul', 8, -78]] }
};
/* Os mesmos nomes, climas e plantas do Caderno do 7.º ano, mais o gelo. */
var BIOMAS = {
  E: ['Floresta equatorial', '#0b6b3a', 'Quente, chove todo o ano', 'Árvores muito altas, sempre verdes'],
  S: ['Savana', '#c6c22f', 'Quente, com estação seca e estação das chuvas', 'Ervas altas e poucas árvores'],
  T: ['Estepe', '#f6e58d', 'Quente e seco', 'Ervas baixas'],
  D: ['Deserto quente', '#ee8a3c', 'Quase nunca chove', 'Quase nenhumas plantas, como os catos'],
  M: ['Floresta mediterrânica', '#c2318a', 'Verão quente e seco, inverno suave', 'Sobreiro, azinheira e arbustos'],
  C: ['Floresta caducifólia', '#6cc04a', 'Chove todo o ano', 'Árvores que perdem as folhas no outono'],
  P: ['Pradaria', '#c9ecb0', 'Verão quente, inverno muito frio', 'Ervas altas, quase sem árvores'],
  X: ['Floresta de coníferas (taiga)', '#1f7f95', 'Inverno longo e muito frio', 'Pinheiros e abetos'],
  U: ['Tundra', '#b39ddb', 'Solo gelado quase todo o ano', 'Musgos e líquenes'],
  A: ['Vegetação de altitude', '#8a5a44', 'Frio, nas montanhas altas', 'As plantas mudam à medida que se sobe'],
  G: ['Gelo', '#cfe4f2', 'Muito frio todo o ano', 'Quase sem plantas']
};
var RELEVO_COR = [['#8fc57e', 'menos de 200 m'], ['#d8e08f', '200 a 500 m'], ['#f3d27e', '500 a 1000 m'], ['#dc9b57', '1000 a 2000 m'], ['#a75f2f', '2000 a 4000 m'], ['#5f3018', '4000 m ou mais']];
/* nome: [continente, ponto mais alto, longitude e latitude do nome] */
var CORDILHEIRAS = {
  'Himalaias': ['Ásia', 'Evereste, 8849 m', 84, 31.5], 'Andes': ['América', 'Aconcágua, 6961 m', -70, -21],
  'Montanhas Rochosas': ['América', 'Monte Elbert, 4401 m', -112, 46], 'Alpes': ['Europa', 'Monte Branco, 4806 m', 10, 46.5],
  'Atlas': ['África', 'Toubkal, 4167 m', -4, 32.5], 'Urais': ['Europa e Ásia', 'Narodnaia, 1895 m', 60, 61]
};
/* nome: [continente, longitude e latitude do nome] */
var RIOS_MUNDO = {
  'Amazonas': ['América', -60, -7], 'Mississípi': ['América', -83, 36], 'Paraná': ['América', -50, -31], 'Nilo': ['África', 39, 23],
  'Congo': ['África', 17, -7.5], 'Níger': ['África', 0, 19], 'Yangtzé': ['Ásia', 117, 27.5], 'Ganges': ['Ásia', 88, 17.5],
  'Indo': ['Ásia', 64, 26], 'Danúbio': ['Europa', 30, 40], 'Volga': ['Europa', 45, 53.5], 'Tejo': ['Europa', -15, 40]
};
/* Cidades com mais de 10 milhões de habitantes em 2025, em milhões (ONU, World Urbanization Prospects 2025: conta a cidade e os arredores). */
var CIDADES_MUNDO = [
  ['Jacarta', 'Indonésia', 42, 106.85, -6.2], ['Daca', 'Bangladesh', 37, 90.4, 23.8], ['Tóquio', 'Japão', 33, 139.7, 35.7], ['Nova Deli', 'Índia', 30, 77.2, 28.6],
  ['Xangai', 'China', 30, 121.5, 31.2], ['Cantão', 'China', 28, 113.3, 23.1], ['Cairo', 'Egito', 26, 31.2, 30], ['Manila', 'Filipinas', 25, 121, 14.6],
  ['Calcutá', 'Índia', 23, 88.4, 22.6], ['Seul', 'Coreia do Sul', 22, 127, 37.6], ['Carachi', 'Paquistão', 21, 67, 24.9], ['Bombaim', 'Índia', 20, 72.9, 19.1],
  ['São Paulo', 'Brasil', 19, -46.6, -23.55], ['Banguecoque', 'Tailândia', 18, 100.5, 13.75], ['Cidade do México', 'México', 18, -99.1, 19.4], ['Pequim', 'China', 17, 116.4, 39.9],
  ['Lahore', 'Paquistão', 15, 74.3, 31.5], ['Istambul', 'Turquia', 15, 29, 41], ['Moscovo', 'Rússia', 15, 37.6, 55.75], ['Cidade de Ho Chi Minh', 'Vietname', 14, 106.7, 10.8],
  ['Buenos Aires', 'Argentina', 14, -58.4, -34.6], ['Nova Iorque', 'Estados Unidos', 14, -74, 40.7], ['Shenzhen', 'China', 14, 114.1, 22.5], ['Bangalore', 'Índia', 13, 77.6, 13],
  ['Osaka', 'Japão', 13, 135.5, 34.7], ['Lagos', 'Nigéria', 13, 3.4, 6.5], ['Los Angeles', 'Estados Unidos', 13, -118.2, 34], ['Luanda', 'Angola', 11, 13.25, -8.8],
  ['Chennai', 'Índia', 11, 80.3, 13.1], ['Kinshasa', 'República Democrática do Congo', 11, 15.3, -4.3], ['Bogotá', 'Colômbia', 11, -74.1, 4.7], ['Lima', 'Peru', 11, -77, -12], ['Londres', 'Reino Unido', 10, -0.1, 51.5]
];

/* --- desenho --- */
function camPonto(lon, lat) { var p = window.geoProj(lon, lat); return p[0] + ',' + p[1]; }
function camParalelo(lat) { return 'M' + camPonto(-180, lat) + 'L' + camPonto(180, lat); }
function camMeridiano(lon) { var d = [], y; for (y = 90; y >= -90; y -= 5) d.push(camPonto(lon, y)); return 'M' + d.join('L'); }
function camFaixa(n, s) {
  var a = [], b = [], y;
  for (y = n; y > s; y -= 2.5) { a.push(camPonto(180, y)); b.unshift(camPonto(-180, y)); }
  a.push(camPonto(180, s)); b.unshift(camPonto(-180, s));
  return 'M' + a.concat(b).join('L') + 'Z';
}
function camTexto(t, lon, lat, cls, ancora) { var p = window.geoProj(lon, lat); return '<text x="' + p[0] + '" y="' + p[1] + '"' + (cls ? ' class="' + cls + '"' : '') + (ancora ? ' text-anchor="' + ancora + '"' : '') + '>' + esc(t) + '</text>'; }
function camPaises() { return window.GEO_MAPA.countries.map(function (c) { return c.d; }).join(''); }
/* só a terra: serve de molde para cortar as manchas pela linha da costa */
function camMolde(id, comGelo) { return '<clipPath id="' + id + '"><path d="' + camPaises() + (comGelo ? window.GEO_ANTARTIDA.d : '') + '"/></clipPath>'; }
function camFronteiras() { return '<path class="fronteiras" d="' + camPaises() + '"/>'; }
function camLinha(k, extra) {
  var L = LINHAS_TERRA[k], d = L.lat == null ? camMeridiano(0) : camParalelo(L.lat);
  return '<path class="linha' + (extra || '') + '" style="stroke:' + (L.cor || '#0b1f2c') + '" d="' + d + '"/><path class="toque" data-c="lin:' + k + '" d="' + d + '"/>';
}

var CAMADAS = {
  linhas: {
    nome: 'Linhas da Terra', cor: '#d3dbc9',
    exp: 'O Equador separa o norte do sul. O meridiano de Greenwich separa o este do oeste.',
    fonte: 'Limites dos países: Natural Earth.',
    leg: function () { return [['#c8102e', 'Equador', 'lin:equador'], ['#0b1f2c', 'Trópicos e círculos polares'], ['#6a1b9a', 'Meridiano de Greenwich', 'lin:greenwich']]; },
    desenha: function (M) {
      return Object.keys(LINHAS_TERRA).map(function (k) { return camLinha(k, LINHAS_TERRA[k].cor ? '' : ' trac'); }).join('') +
        (M.esconder ? '' : '<g class="cam-txt">' + Object.keys(LINHAS_TERRA).map(function (k) {
          var L = LINHAS_TERRA[k]; return L.lat == null ? camTexto(L.n, 3, -47, 'gr') : camTexto(L.n, L.lat > 60 || L.lat < -60 ? -174 : -172, L.lat + 1.6, 'gr');
        }).join('') + '</g>');
    },
    rotulo: function (v) { var L = LINHAS_TERRA[v]; return L.n + '\n' + (L.lat == null ? 'Longitude: ' : 'Latitude: ') + L.g; }
  },
  zonas: {
    nome: 'Zonas climáticas', cor: 'transparent',
    exp: 'Em geral, quanto mais longe do Equador, mais frio. Portugal fica na zona temperada do norte.',
    fonte: 'Limites dos países: Natural Earth.',
    leg: function () { return Object.keys(ZONAS_CLIMA).map(function (k) { return [ZONAS_CLIMA[k].cor, ZONAS_CLIMA[k].n, 'zona:' + k]; }); },
    desenha: function (M) {
      var f = function (cls) { return Object.keys(ZONAS_CLIMA).map(function (k) { return ZONAS_CLIMA[k].b.map(function (b) { return '<path class="mancha ' + cls + '" data-c="zona:' + k + '" style="fill:' + ZONAS_CLIMA[k].cor + '" d="' + camFaixa(b[0], b[1]) + '"/>'; }).join(''); }).join(''); };
      return camMolde(M.id, true) + f('no-mar') + '<g clip-path="url(#' + M.id + ')">' + f('') + '</g>' + camFronteiras() +
        ['arctico', 'cancer', 'equador', 'capricornio', 'antartico'].map(function (k) { return camLinha(k, k === 'equador' ? '' : ' trac'); }).join('') +
        (M.esconder ? '' : '<g class="cam-txt">' + Object.keys(ZONAS_CLIMA).map(function (k) { return ZONAS_CLIMA[k].r.map(function (r) { return camTexto(r[0], r[1], r[2], 'gr', k === 'fria' ? 'middle' : ''); }).join(''); }).join('') + '</g>');
    },
    rotulo: function (v) { return ZONAS_CLIMA[v].n + '\n' + ZONAS_CLIMA[v].f; }
  },
  biomas: {
    nome: 'Biomas', natural: true, cor: 'transparent', semIlhas: true,
    exp: 'Passa a seta, ou toca num bioma, para ver o clima e as plantas.',
    fonte: 'Fonte: Ecoregions 2017, RESOLVE (CC BY 4.0), simplificado.',
    leg: function () { return Object.keys(BIOMAS).map(function (k) { return [BIOMAS[k][1], BIOMAS[k][0], 'bio:' + k]; }); },
    desenha: function (M) {
      var B = window.GEO_NAT.biomas;
      return camMolde(M.id, true) + '<g clip-path="url(#' + M.id + ')">' + Object.keys(BIOMAS).map(function (k) { return '<path class="mancha" data-c="bio:' + k + '" style="fill:' + BIOMAS[k][1] + '" d="' + B[k] + '"/>'; }).join('') + '</g>' + camFronteiras();
    },
    rotulo: function (v) { return BIOMAS[v][0] + '\n' + BIOMAS[v][2] + '\n' + BIOMAS[v][3]; }
  },
  relevo: {
    nome: 'Relevo e rios', natural: true, cor: RELEVO_COR[0][0],
    exp: 'A altitude por cores, as grandes cordilheiras e alguns dos principais rios.',
    fonte: 'Fontes: Terrain Tiles (altitude, simplificada) e Natural Earth (rios).',
    leg: function () { return RELEVO_COR.map(function (x) { return [x[0], x[1], '', 1]; }).concat([['#1668c7', 'Rios', '', 1]]); },
    desenha: function (M) {
      var N = window.GEO_NAT;
      return camMolde(M.id) + '<g class="altitude" clip-path="url(#' + M.id + ')">' + N.altitude.map(function (a, i) { return '<path style="fill:' + RELEVO_COR[i + 1][0] + '" d="' + a[1] + '"/>'; }).join('') + '</g>' + camFronteiras() +
        N.rios.map(function (r) { return '<path class="rio" d="' + r[1] + '"/><path class="toque" data-c="rio:' + r[0] + '" d="' + r[1] + '"/>'; }).join('') +
        (M.esconder ? '' : '<g class="cam-txt">' + Object.keys(RIOS_MUNDO).map(function (k) { return camTexto(k, RIOS_MUNDO[k][1], RIOS_MUNDO[k][2], 'azul', 'middle'); }).join('') +
          Object.keys(CORDILHEIRAS).map(function (k) { return camTexto(k, CORDILHEIRAS[k][2], CORDILHEIRAS[k][3], 'serra', 'middle').replace('<text', '<text data-c="serra:' + k + '"'); }).join('') + '</g>');
    },
    rotulo: function (v, t) { return t === 'rio' ? 'Rio ' + v + '\n' + RIOS_MUNDO[v][0] : v + ' · ' + CORDILHEIRAS[v][0] + '\nPonto mais alto: ' + CORDILHEIRAS[v][1]; }
  }
};
function camCidades() {
  return CIDADES_MUNDO.map(function (c) { var p = window.geoProj(c[3], c[4]); return '<circle class="cidade" data-c="cid:' + esc(c[0]) + '" cx="' + p[0] + '" cy="' + p[1] + '"/>'; }).join('');
}
/* o texto de uma chave com dois pontos, seja de que camada for */
function camRotulo(chave) {
  var i = chave.indexOf(':'), t = chave.slice(0, i), v = chave.slice(i + 1);
  if (t === 'cid') { var c = CIDADES_MUNDO.filter(function (x) { return x[0] === v; })[0]; return c[0] + ' · ' + c[1] + '\nCerca de ' + c[2] + ' milhões de habitantes (2025)'; }
  return CAMADAS[{ lin: 'linhas', zona: 'zonas', bio: 'biomas', rio: 'relevo', serra: 'relevo' }[t]].rotulo(v, t);
}
function nomeCamada(k) { return k === 'continentes' ? 'Continentes' : CAMADAS[k] ? CAMADAS[k].nome : window.GEO_IND.mundo[k].nome; }
