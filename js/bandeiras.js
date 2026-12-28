/* =====================================================================
   BANDEIRAS PARA PINTAR (#bandeiras e #bandeiras/<continente>): uma bandeira
   grande por folha A4, para pintar e colar na parede. O professor escolhe os
   países, de um ou de vários continentes. Os números dizem as cores, porque na
   escola só se imprime a preto e branco. Duas versões: com o país, a capital e
   a população, ou com linhas para os alunos escreverem. Dados em
   js/bandeiras-dados.js; desenhos em imprimir/bandeiras/ (gerados).
   ===================================================================== */
var BAND = { dados: true, linha: true, sel: [] };
var BAND_ALTO = 131, BAND_LARGO = 268; /* espaço para o desenho na folha, em mm */

function bandImg(p) { return 'imprimir/bandeiras/' + p[0].toLowerCase() + '.svg'; }
function bandCapital(p) { return BAND_CAPITAIS[p[0]] || GEO_CAPITAIS[p[0]] || ''; }
function bandNome(n) { return n === 1 ? '1 bandeira' : n + ' bandeiras'; }
/* As escolhidas, pela ordem dos continentes e dos países. */
function bandEscolhidas() { return BANDEIRAS.reduce(function (l, c) { return l.concat(c.p.filter(function (p) { return BAND.sel.indexOf(p[0]) >= 0; })); }, []); }

function bandFolha(p) {
  var w = Math.min(BAND_LARGO, BAND_ALTO * p[5]);
  var campo = function (t, v, c) { return '<p class="' + c + '">' + (BAND.dados ? (c === 'n' ? '' : t + ': ') + '<b>' + esc(v) + '</b>' : t + ': <i></i>') + '</p>'; };
  return '<div class="folha h band-folha' + (BAND.dados ? '' : ' vazia') + '"><div class="band-g">' +
    '<div class="band-f"><img src="' + bandImg(p) + '" style="width:' + (w / 2.77).toFixed(2) + 'cqw" alt=""></div>' +
    '<div class="band-t">' + campo('País', p[1], 'n') + campo('Capital', bandCapital(p), 'c') + campo('População', p[2], 'c') + '</div>' +
    '<div class="band-pe"><p><b>Pinta pelos números:</b> ' + p[3].map(function (k) { return '<span><b>' + k + '</b> ' + esc(BAND_CORES[k]) + '</span>'; }).join(' ') + ' Sem número: branco.' + (p[4] ? ' A cinzento: já está feito.' : '') + '</p>' +
    '<p class="band-u"><span>' + (BAND.linha ? 'Nome: <i class="a"></i> N.º <i class="b"></i> Turma: <i class="b"></i>' : '') + '</span><small>Fonte: bandeira, Wikimedia Commons (domínio público)' + (BAND.dados ? '; população de 2025, ' + (p[0] === 'VA' ? 'ONU' : 'Banco Mundial') : '') + '.</small></p></div></div></div>';
}

function renderBandeiras(app, id) {
  var c = BANDEIRAS.filter(function (x) { return x.id === id; })[0] || BANDEIRAS[0];
  app.innerHTML = '<div class="wrap sec imp-pag"><div class="nao-imprimir"><div class="mapas-topo"><h1>Bandeiras para pintar</h1></div>' +
    '<p class="imp-intro">Uma bandeira grande por folha A4. Clica nas que queres e carrega em <b>Imprimir</b>. Os números dizem que cor usar.</p>' +
    '<div class="band-cs">' + BANDEIRAS.map(function (x) { return '<a class="btn s ' + (x === c ? 'p' : 'o') + '" href="#bandeiras/' + x.id + '"' + (x === c ? ' aria-current="page"' : '') + '>' + esc(x.t) + '</a>'; }).join('') + '</div>' +
    '<div class="imp-barra band-barra"><div class="seg" role="group" aria-label="Versão"><button data-v="1">Com dados</button><button data-v="0">Para preencher</button></div>' +
    '<label class="tg-op"><input type="checkbox" id="bandLinha"' + (BAND.linha ? ' checked' : '') + '> Linha para o nome</label>' +
    '<button class="btn o s" id="bandTodas"></button><button class="btn o s" id="bandLimpar">Limpar</button><button class="btn p" id="bandGo"></button></div>' +
    '<div class="band-l">' + c.p.map(function (p) { return '<button class="band-b" data-p="' + p[0] + '"><img src="' + bandImg(p) + '" alt="" loading="lazy"><span>' + esc(p[1]) + '</span></button>'; }).join('') + '</div></div><div class="band-imp" id="bandImp"></div></div>';
  var pg = $('#pgImp'); if (!pg) { pg = document.createElement('style'); pg.id = 'pgImp'; document.head.appendChild(pg); }
  pg.textContent = '@page{size:A4 landscape;margin:10mm}';
  var tem = function (p) { return BAND.sel.indexOf(p[0]) >= 0; };
  var pinta = function () {
    var l = bandEscolhidas(), todas = c.p.every(tem);
    $$('.band-b', app).forEach(function (b) { b.setAttribute('aria-pressed', String(BAND.sel.indexOf(b.dataset.p) >= 0)); });
    $$('.seg [data-v]', app).forEach(function (b) { b.classList.toggle('on', (b.dataset.v === '1') === BAND.dados); });
    $('#bandTodas').textContent = 'Escolher todas (' + c.p.length + ')'; $('#bandTodas').disabled = todas;
    $('#bandLimpar').disabled = !l.length;
    $('#bandGo').textContent = l.length ? 'Imprimir ' + bandNome(l.length) : 'Imprimir'; $('#bandGo').disabled = !l.length;
    $('#bandImp').innerHTML = l.map(bandFolha).join('');
  };
  $$('.band-b', app).forEach(function (b) { b.onclick = function () { var i = BAND.sel.indexOf(b.dataset.p); if (i < 0) BAND.sel.push(b.dataset.p); else BAND.sel.splice(i, 1); pinta(); }; });
  $$('.seg [data-v]', app).forEach(function (b) { b.onclick = function () { BAND.dados = b.dataset.v === '1'; pinta(); }; });
  $('#bandLinha').onchange = function () { BAND.linha = this.checked; pinta(); };
  $('#bandTodas').onclick = function () { c.p.forEach(function (p) { if (!tem(p)) BAND.sel.push(p[0]); }); pinta(); };
  $('#bandLimpar').onclick = function () { BAND.sel = []; pinta(); };
  /* Espera pelos desenhos: imprimir antes de carregarem deixava folhas sem bandeira. */
  $('#bandGo').onclick = function () { Promise.all($$('#bandImp img').map(function (m) { return m.decode().catch(function () {}); })).then(function () { window.print(); }); };
  pinta();
}
