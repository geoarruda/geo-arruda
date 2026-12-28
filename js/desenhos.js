/* =====================================================================
   DESENHOS PARA PINTAR (#desenhos e #desenhos/<grupo>): monumentos, Lisboa e
   Alcântara, e animais. Funciona como as Bandeiras (e usa os estilos delas):
   um desenho por folha A4, em PDF, com o nome e o lugar num canto. PDF em
   imprimir/desenhos/pdf/ e desenhos em imprimir/desenhos/, gerados por programa.
   Cada linha: ficheiro, nome e lugar.
   ===================================================================== */
window.DESENHOS = [
  { id: 'monumentos', t: 'Monumentos do mundo', p: [
    ['torre-eiffel', 'Torre Eiffel', 'Paris, França'],
    ['big-ben', 'Big Ben', 'Londres, Reino Unido'],
    ['coliseu', 'Coliseu', 'Roma, Itália'],
    ['torre-de-pisa', 'Torre de Pisa', 'Pisa, Itália'],
    ['partenon', 'Pártenon', 'Atenas, Grécia'],
    ['piramides', 'Pirâmides de Gizé', 'Gizé, Egito'],
    ['taj-mahal', 'Taj Mahal', 'Agra, Índia'],
    ['muralha-da-china', 'Grande Muralha', 'Norte da China'],
    ['opera-de-sydney', 'Ópera de Sydney', 'Sydney, Austrália'],
    ['cristo-redentor', 'Cristo Redentor', 'Rio de Janeiro, Brasil'],
    ['chichen-itza', 'Pirâmide de Chichén Itzá', 'Iucatão, México'],
    ['moais', 'Moais', 'Ilha de Páscoa, Chile']] },
  { id: 'lisboa', t: 'Lisboa e Alcântara', p: [
    ['ponte-25-de-abril', 'Ponte 25 de Abril', 'Alcântara, Lisboa'],
    ['docas', 'Docas', 'Alcântara, Lisboa'],
    ['aqueduto', 'Aqueduto das Águas Livres', 'Vale de Alcântara, Lisboa'],
    ['eletrico', 'Elétrico 28', 'Lisboa'],
    ['torre-de-belem', 'Torre de Belém', 'Belém, Lisboa'],
    ['elevador-de-santa-justa', 'Elevador de Santa Justa', 'Baixa, Lisboa']] },
  { id: 'animais', t: 'Animais', p: [
    ['alce', 'Alce', 'América, Ásia e Europa'],
    ['bisonte', 'Bisonte', 'América do Norte'],
    ['coelho', 'Coelho-bravo', 'Portugal e Espanha'],
    ['dromedario', 'Dromedário', 'África e Ásia'],
    ['lama', 'Lama', 'América do Sul'],
    ['leao', 'Leão', 'África'],
    ['macaco', 'Macaco', 'Ásia'],
    ['morsa', 'Morsa', 'Ártico'],
    ['pinguim', 'Pinguim', 'Antártida'],
    ['tucano', 'Tucano', 'América do Sul'],
    ['urso-pardo', 'Urso-pardo', 'América, Ásia e Europa'],
    ['veado', 'Veado', 'Europa'],
    ['zebra', 'Zebra', 'África']],
    mais: [['mapa-dos-biomas', 'Mapa dos biomas'], ['animais-pequenos', 'Animais pequenos, para colar no mapa']] }
];
function renderDesenhos(app, id) {
  var c = DESENHOS.filter(function (x) { return x.id === id; })[0] || DESENHOS[0];
  var pdf = function (nome) { return 'href="imprimir/desenhos/pdf/' + nome + '.pdf" target="_blank" rel="noopener"'; };
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Desenhos para pintar</h1></div>' +
    '<p class="imp-intro">Um desenho por folha A4. Clica num para abrir a folha, ou abre todos num só documento.</p>' +
    '<div class="band-cs">' + DESENHOS.map(function (x) { return '<a class="btn s ' + (x === c ? 'p' : 'o') + '" href="#desenhos/' + x.id + '"' + (x === c ? ' aria-current="page"' : '') + '>' + esc(x.t) + '</a>'; }).join('') + '</div>' +
    '<p class="band-todas des-todos"><a class="btn p" ' + pdf(c.id) + '>Abrir todos: ' + esc(c.t) + ' (' + c.p.length + ')</a>' + favBt('desenho:' + c.id, 'Desenhos: ' + c.t) +
    (c.mais || []).map(function (m) { return '<a class="btn o" ' + pdf(m[0]) + '>' + esc(m[1]) + '</a>' + favBt('desenho:' + m[0], m[1]); }).join('') + '</p>' +
    '<div class="band-l des-l">' + c.p.map(function (p) {
      return '<div class="fav-cx">' + favBt('desenho:' + p[0], p[1]) + '<a class="band-b" ' + pdf(p[0]) + '><img src="imprimir/desenhos/' + p[0] + '.svg" alt="" loading="lazy"><span>' + esc(p[1]) + '</span></a></div>';
    }).join('') + '</div></div>';
}
