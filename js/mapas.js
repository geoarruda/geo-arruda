/* =====================================================================
   MAPAS TEMÁTICOS: um ecrã para projetar na parte de "visualizar" da aula.
   Escolhe-se o indicador e o mapa-mundo muda de cores (5 classes, do claro
   para o escuro). Clicar num país mostra o nome e o valor.
   Dados: js/indicadores.js (Banco Mundial e ONU).
   ===================================================================== */
var MAPAS = { a: 'continentes', b: 'natalidade', comparar: false, esconder: false };
var COR_SEQ = ['#cce3fd', '#84b9f3', '#338ced', '#1b64be', '#0e3d7e'];
var COR_SEM = '#d9dde0';
var CONTINENTES = [
  { k: 'af', n: 'África', cor: '#257de0', lon: 20, lat: 5 },
  { k: 'an', n: 'América do Norte e Central', cor: '#f47230', lon: -100, lat: 45 },
  { k: 'asul', n: 'América do Sul', cor: '#00b894', lon: -60, lat: -15 },
  { k: 'as', n: 'Ásia', cor: '#f2a600', lon: 95, lat: 45 },
  { k: 'eu', n: 'Europa', cor: '#ee7fac', lon: 20, lat: 54 },
  { k: 'oc', n: 'Oceânia', cor: '#008a17', lon: 135, lat: -25 }
];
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
  app.innerHTML = '<div class="mapas-pag"><div class="wrap"><div class="mapas-topo"><h1>Mapas</h1>' +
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
  return '<section class="painel-mapa" id="pm' + lado + '"><label class="campo sel-ind"><span class="sr">Mapa</span><select data-lado="' + lado + '">' + opcoesCamadas(MAPAS[lado]) + '</select></label>' +
    '<p class="ind-expl"></p><div class="mapa-t"></div><div class="legenda"></div><p class="fonte-ind"></p></section>';
}
function montarPainel(lado) {
  var el = $('#pm' + lado), k = MAPAS[lado], L = camadaMapa(k), cont = window.GEO_IND.continentes;
  $('select', el).onchange = function () { MAPAS[lado] = this.value; montarPainel(lado); };
  var rotulo = function (c) {
    if (MAPAS.esconder) return '';
    var nome = nomePais(c);
    if (!L) { var ct = CONTINENTES.filter(function (x) { return x.k === cont[c]; })[0]; return nome + (ct ? ' · ' + ct.n : ''); }
    var v = L.valores[c];
    return nome + ': ' + (v == null ? 'sem dados' : fmtValor(v, L));
  };
  var foco = null;
  var mp = criarMapa($('.mapa-t', el), { mostrarNomes: true, rotulo: rotulo, semAlvo: function () { return foco ? rotulo(foco) : ''; }, onClique: function (c) {
    if (!c.pais) return;
    foco = c.pais; $$('.foco', el).forEach(function (n) { n.classList.remove('foco'); });
    $$('[data-c="' + c.pais + '"]', el).forEach(function (n) { n.classList.add('foco'); });
    mp.setNome(rotulo(c.pais));
  } });
  /* cores */
  var cores = L ? coresDe(L) : null;
  $$('.mapa-t [data-c]', el).forEach(function (n) {
    var c = n.dataset.c, f = COR_SEM;
    if (!L) { var ct = CONTINENTES.filter(function (x) { return x.k === cont[c]; })[0]; if (ct) f = ct.cor; }
    else if (L.valores[c] != null) f = cores[classeDe(L.valores[c], L.cortes)];
    n.style.fill = f;
  });
  /* nomes dos continentes escritos no mapa */
  if (!L) {
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'rot-cont');
    g.innerHTML = CONTINENTES.map(function (x) { var p = window.geoProj(x.lon, x.lat); return '<text x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" text-anchor="middle">' + esc(x.n) + '</text>'; }).join('');
    var svg = $('.mapa-t svg', el); svg.insertBefore(g, svg.querySelector('.pins'));
  }
  /* explicação, legenda e fonte */
  $('.ind-expl', el).textContent = L ? L.explicacao : 'Os seis continentes habitados. Clica num país para ver o nome.';
  var leg = '';
  if (!L) leg = CONTINENTES.map(function (x) { return '<span class="li"><i style="background:' + x.cor + '"></i>' + esc(x.n) + '</span>'; }).join('');
  else {
    var iv = intervalos(L);
    leg = L.palavras.map(function (p, i) { return '<span class="li"><i style="background:' + cores[i] + '"></i><b>' + esc(p) + '</b>' + (MAPAS.esconder ? '' : ' <small>' + esc(iv[i]) + '</small>') + '</span>'; }).join('') +
      '<span class="li"><i style="background:' + COR_SEM + '"></i>Sem dados</span>';
  }
  $('.legenda', el).innerHTML = leg;
  $('.fonte-ind', el).textContent = L ? 'Fonte: ' + L.fonte + ', ' + L.ano + '. Unidade: ' + L.unidade + '.' : 'Limites dos países: Natural Earth.';
}
