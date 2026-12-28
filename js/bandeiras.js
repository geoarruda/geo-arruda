/* =====================================================================
   BANDEIRAS PARA PINTAR (#bandeiras e #bandeiras/<continente>): uma bandeira
   por folha A4, em PDF, como as Fichas de aula: o professor abre, vê e decide
   se imprime. Um PDF por país e um com todas as do continente, em
   imprimir/bandeiras/pdf/. Dados em js/bandeiras-dados.js; desenhos em
   imprimir/bandeiras/. Tudo gerado por programa.
   ===================================================================== */
function renderBandeiras(app, id) {
  var c = BANDEIRAS.filter(function (x) { return x.id === id; })[0] || BANDEIRAS[0];
  var pdf = function (nome) { return 'href="imprimir/bandeiras/pdf/' + nome + '.pdf" target="_blank" rel="noopener"'; };
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Bandeiras para pintar</h1></div>' +
    '<p class="imp-intro">Uma bandeira por folha A4. Clica numa para abrir a folha, ou abre todas as do continente num só documento.</p>' +
    '<div class="band-cs">' + BANDEIRAS.map(function (x) { return '<a class="btn s ' + (x === c ? 'p' : 'o') + '" href="#bandeiras/' + x.id + '"' + (x === c ? ' aria-current="page"' : '') + '>' + esc(x.t) + '</a>'; }).join('') + '</div>' +
    '<p class="band-todas"><a class="btn p" ' + pdf(c.id) + '>Abrir todas: ' + esc(c.t) + ' (' + c.p.length + ')</a></p>' +
    '<div class="band-l">' + c.p.map(function (p) {
      var k = p[0].toLowerCase();
      return '<a class="band-b" ' + pdf(k) + '><img src="imprimir/bandeiras/' + k + '.svg" alt="" loading="lazy"><span>' + esc(p[1]) + '</span></a>';
    }).join('') + '</div></div>';
}
