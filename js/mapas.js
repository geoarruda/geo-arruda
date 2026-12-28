/* =====================================================================
   MAPAS TEMÁTICOS: um ecrã para projetar na parte de "visualizar" da aula.
   Escolhe-se o indicador e o mapa-mundo muda de cores (5 classes, do claro
   para o escuro). Passar a seta (ou clicar) num país mostra o nome, o valor e a capital.
   Dados: js/indicadores.js (Banco Mundial e ONU).
   ===================================================================== */
var MAPAS = { a: 'continentes', b: 'natalidade', comparar: false, esconder: false };
var COR_SEQ = ['#cce3fd', '#84b9f3', '#338ced', '#1b64be', '#0e3d7e'];
var COR_SEM = '#d9dde0';
var CONTINENTES = [
  { k: 'af', n: 'África', cor: '#257de0', lon: 20, lat: 5 },
  { k: 'am', n: 'América', cor: '#f47230', lon: -84, lat: 14 },
  { k: 'an', n: 'Antártida', cor: '#a78bda', lon: 20, lat: -79 },
  { k: 'as', n: 'Ásia', cor: '#f2a600', lon: 95, lat: 45 },
  { k: 'eu', n: 'Europa', cor: '#ee7fac', lon: 20, lat: 54 },
  { k: 'oc', n: 'Oceânia', cor: '#008a17', lon: 135, lat: -25 }
];
/* Os seis continentes do manual: a América é um só continente. Os dados distinguem
   América do Norte e Central ('an') e América do Sul ('asul'); aqui juntam-se. */
function continenteDe(c) {
  var parte = window.GEO_PARTES.filter(function (p) { return p.c === c; })[0];
  if (parte) return CONTINENTES.filter(function (x) { return x.k === parte.cont; })[0];
  var k = c === 'AQ' ? 'an' : window.GEO_IND.continentes[c];
  if (c !== 'AQ' && (k === 'an' || k === 'asul')) k = 'am';
  return CONTINENTES.filter(function (x) { return x.k === k; })[0];
}
function camadaMapa(k) { return k === 'continentes' ? null : window.GEO_IND.mundo[k]; }
function opcoesCamadas(sel) {
  var I = window.GEO_IND.mundo;
  return '<option value="continentes"' + (sel === 'continentes' ? ' selected' : '') + '>Continentes</option>' +
    Object.keys(I).map(function (k) { return '<option value="' + k + '"' + (sel === k ? ' selected' : '') + '>' + esc(I[k].nome) + '</option>'; }).join('');
}
function fmtValor(v, L) { var s = String(v).replace('.', ','); if (L.unidade === '‰') return s + ' ‰'; if (L.unidade.charAt(0) === '(') return s; return s + ' ' + L.unidade; }
function classeDe(v, cortes) { var i = 0; while (i < cortes.length && v >= cortes[i]) i++; return i; }
function coresDe(L) { return L.cortes.length === 3 ? COR_SEQ.slice(1) : COR_SEQ; }
function intervalos(L) {
  var c = L.cortes, n = function (x) { return String(x).replace('.', ','); }, u = L.unidade === '‰' ? ' ‰' : '';
  return L.palavras.map(function (p, i) { return i === 0 ? 'menos de ' + n(c[0]) + u : i === c.length ? n(c[i - 1]) + u + ' ou mais' : n(c[i - 1]) + ' a ' + n(c[i]) + u; });
}

function renderMapas(app) {
  app.innerHTML = '<div class="mapas-pag"><div class="wrap"><div class="mapas-topo"><h1>Mapa interativo</h1>' +
    '<label class="tg-op"><input type="checkbox" id="mCmp"' + (MAPAS.comparar ? ' checked' : '') + '> Comparar dois mapas</label>' +
    '<label class="tg-op"><input type="checkbox" id="mEsc"' + (MAPAS.esconder ? ' checked' : '') + '> Esconder nomes e valores</label>' +
    '<button class="btn o s" id="mEcra">Ecrã inteiro</button><a class="btn o s" href="#imprimir">Mapas para imprimir</a></div>' +
    '<div class="mapas-grid' + (MAPAS.comparar ? ' dois' : '') + '" id="mGrid">' + painelMapaHTML('a') + (MAPAS.comparar ? painelMapaHTML('b') : '') + '</div></div></div>';
  $('#mCmp').onchange = function () { MAPAS.comparar = this.checked; renderMapas(app); };
  $('#mEsc').onchange = function () { MAPAS.esconder = this.checked; renderMapas(app); };
  $('#mEcra').onclick = function () { var g = $('.mapas-pag'); try { if (!document.fullscreenElement) g.requestFullscreen().catch(function () { toast('Usa a tecla F11 para ecrã inteiro.'); }); else document.exitFullscreen(); } catch (e) { toast('Usa a tecla F11 para ecrã inteiro.'); } };
  ['a'].concat(MAPAS.comparar ? ['b'] : []).forEach(function (lado) { montarPainel(lado); });
}
function painelMapaHTML(lado) {
  return '<section class="painel-mapa" id="pm' + lado + '"><div class="sel-ind-l"><label class="campo sel-ind"><span class="sr">Mapa</span><select data-lado="' + lado + '">' + opcoesCamadas(MAPAS[lado]) + '</select></label><span class="mapa-fav"></span></div>' +
    '<p class="ind-expl"></p><div class="mapa-t"></div><div class="legenda"></div><p class="fonte-ind"></p></section>';
}
function montarPainel(lado) {
  var el = $('#pm' + lado), k = MAPAS[lado], L = camadaMapa(k);
  $('.mapa-fav', el).innerHTML = favBt('mapa:' + k, L ? L.nome : 'Continentes');
  $('select', el).onchange = function () { MAPAS[lado] = this.value; montarPainel(lado); };
  var rotulo = function (c) {
    if (MAPAS.esconder) return '';
    if (c === 'AQ') return window.GEO_ANTARTIDA.n + '\nNão tem países nem capital';
    if (c === 'FR-gf') return 'Guiana Francesa · América\nCapital: Caiena (território de França)';
    if (!L && (c === 'RU' || c === 'RU-as')) return 'Rússia · Europa e Ásia\nCapital: ' + window.GEO_CAPITAIS.RU;
    var nome = nomePais(c), cap = window.GEO_CAPITAIS[c], linha2 = cap ? '\nCapital: ' + cap : '';
    if (!L) { var ct = continenteDe(c); return nome + (ct ? ' · ' + ct.n : '') + linha2; }
    var v = L.valores[c];
    return nome + ': ' + (v == null ? 'sem dados' : fmtValor(v, L)) + linha2;
  };
  var foco = null;
  var mp = criarMapa($('.mapa-t', el), { antartida: true, mostrarNomes: true, rotulo: rotulo, semAlvo: function () { return foco ? rotulo(foco) : ''; }, onClique: function (c) {
    if (!c.pais) return;
    foco = c.pais; $$('.foco', el).forEach(function (n) { n.classList.remove('foco'); });
    $$(c.pais.indexOf('RU') === 0 ? '[data-c^="RU"]' : '[data-c="' + c.pais + '"]', el).forEach(function (n) { n.classList.add('foco'); });
    mp.setNome(rotulo(c.pais));
  } });
  /* no mapa dos continentes, a Rússia divide-se nos Urais e a Guiana Francesa fica na América */
  if (!L) {
    var gp = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    gp.innerHTML = window.GEO_PARTES.map(function (p) { return '<path class="c" data-c="' + p.c + '" d="' + p.d + '"/>'; }).join('');
    var sv = $('.mapa-t svg', el); sv.insertBefore(gp, sv.querySelector('.pins'));
  }
  /* cores */
  var cores = L ? coresDe(L) : null;
  $$('.mapa-t [data-c]', el).forEach(function (n) {
    var c = n.dataset.c, f = COR_SEM;
    if (!L) { var ct = continenteDe(c); if (ct) f = ct.cor; }
    else if (L.valores[c] != null) f = cores[classeDe(L.valores[c], L.cortes)];
    n.style.fill = f;
  });
  /* nomes dos continentes escritos no mapa */
  if (!L && !MAPAS.esconder) {
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'rot-cont');
    g.innerHTML = CONTINENTES.map(function (x) { var p = window.geoProj(x.lon, x.lat); return '<text x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" text-anchor="middle">' + esc(x.n) + '</text>'; }).join('');
    var svg = $('.mapa-t svg', el); svg.insertBefore(g, svg.querySelector('.pins'));
  }
  /* explicação, legenda e fonte */
  $('.ind-expl', el).textContent = L ? L.explicacao : MAPAS.esconder ? 'Que continentes são estes?' : 'Os seis continentes. Passa a seta por um país, ou toca nele, para ver o nome e a capital.';
  var leg = '';
  if (!L) leg = CONTINENTES.map(function (x) { return '<span class="li"><i style="background:' + x.cor + '"></i>' + (MAPAS.esconder ? '?' : esc(x.n)) + '</span>'; }).join('');
  else {
    var iv = intervalos(L);
    leg = L.palavras.map(function (p, i) { return '<span class="li"><i style="background:' + cores[i] + '"></i><b>' + esc(p) + '</b>' + (MAPAS.esconder ? '' : ' <small>' + esc(iv[i]) + '</small>') + '</span>'; }).join('') +
      '<span class="li"><i style="background:' + COR_SEM + '"></i>Sem dados</span>';
  }
  $('.legenda', el).innerHTML = leg;
  $('.fonte-ind', el).textContent = L ? 'Fonte: ' + L.fonte + ', ' + L.ano + '. Unidade: ' + L.unidade + '.' : 'Limites dos países: Natural Earth.';
}
