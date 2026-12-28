/* =====================================================================
   LUGARES: fotografias boas de sítios reais, para projetar na parte de
   "visualizar" da aula, cada uma com um botão para abrir o sítio no
   Google Maps em vista de satélite. Fotos livres de direitos (Wikimedia
   Commons), guardadas em img/lugares/, com autor e licença à vista.
   Para acrescentar um lugar: juntar uma entrada a LUGARES e a foto à pasta.
   ===================================================================== */
var TEMAS_LUGARES = [
  { id: 'plantas', n: 'Plantas da cidade', grupos: [
    { id: 'ortogonal', n: 'Planta ortogonal', d: 'Ruas direitas que se cruzam em ângulo reto, como um tabuleiro de xadrez. Foi planeada.' },
    { id: 'irregular', n: 'Planta irregular', d: 'Ruas estreitas e tortas, que sobem e descem. Ninguém a planeou: a cidade foi crescendo aos poucos.' },
    { id: 'radial', n: 'Planta radioconcêntrica', d: 'Avenidas que saem de uma praça central, como os raios de uma roda de bicicleta.' }
  ] },
  { id: 'funcoes', n: 'Funções urbanas', grupos: [
    { id: 'politica', n: 'Função político-administrativa', d: 'Onde se governa e se decidem as leis.' },
    { id: 'comercial', n: 'Função comercial', d: 'Onde se compra e se vende.' },
    { id: 'portuaria', n: 'Função portuária e industrial', d: 'Onde chegam e partem mercadorias e onde se produz.' },
    { id: 'residencial', n: 'Função residencial', d: 'Onde as pessoas vivem.' },
    { id: 'saude', n: 'Função de saúde', d: 'Onde se tratam os doentes.' },
    { id: 'ensino', n: 'Função de ensino', d: 'Onde se estuda.' }
  ] },
  { id: 'mudancas', n: 'Lisboa que mudou', intro: 'Sítios que mudaram de função: o que eram antes e o que são hoje.', grupos: [
    { id: 'alcantara', n: 'Alcântara e arredores', d: 'O bairro da escola: de fábricas e porto a lojas, restaurantes e museus.' },
    { id: 'centro', n: 'Centro', d: 'O centro antigo da cidade.' },
    { id: 'oriental', n: 'Zona oriental (Expo e Marvila)', d: 'Antiga zona de fábricas e armazéns junto ao rio.' }
  ] },
  { id: 'mundo', n: 'Paisagens do mundo', jogo: true, intro: 'Paisagens dos vários climas da Terra. Com “Esconder nomes”, os alunos adivinham que paisagem é e onde fica.', grupos: [
    { id: 'quente', n: 'Climas quentes', d: 'Perto do Equador e dos trópicos.' },
    { id: 'temperado', n: 'Climas temperados', d: 'Nem muito quente nem muito frio, como em Portugal.' },
    { id: 'frio', n: 'Climas frios e regiões polares', d: 'Perto dos polos.' },
    { id: 'montanha', n: 'Montanha', d: 'Em altitude, o clima muda: quanto mais alto, mais frio.' }
  ] }
];
var LUGARES = window.LUGARES_DADOS || [];
var LUG = { tema: 'plantas', esconder: false, ordem: null };

function urlSatelite(l) { return 'https://www.google.com/maps/@?api=1&map_action=map&center=' + l.lat + ',' + l.lon + '&zoom=' + (l.z || 17) + '&basemap=satellite'; }
function creditoFoto(f) {
  var a = f.autor ? esc(f.autor) + ', ' : '';
  return 'Foto: ' + a + '<a href="' + esc(f.pagina) + '" target="_blank" rel="noopener">' + esc(f.licenca) + '</a> (Wikimedia Commons)';
}
function grupoDe(id) { var g = null; TEMAS_LUGARES.forEach(function (t) { t.grupos.forEach(function (x) { if (x.id === id) g = x; }); }); return g; }
function baralhar(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* Planisfério pequeno com o sítio marcado. Usa o mapa-mundo de js/mapa.js,
   posto uma só vez na página (<defs>) e reaproveitado em cada cartão. */
function defsMini() {
  var M = window.GEO_MAPA; if (!M) return '';
  return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><path id="lugEsf" d="' + M.sphere + '"/><path id="lugTerra" d="' + M.countries.map(function (c) { return c.d; }).join('') + '"/></defs></svg>';
}
function miniMapa(l) {
  if (!window.GEO_MAPA || !window.geoProj) return '';
  var p = window.geoProj(l.lon, l.lat);
  return '<svg class="lug-mini" viewBox="0 18 1000 524" role="img" aria-label="Planisfério com o sítio marcado' + (l.aprox ? ' (aproximado)' : '') + '"><use href="#lugEsf" class="esf"/><use href="#lugTerra" class="terra"/>' +
    '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="44" class="halo"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="17" class="pino"/></svg>';
}

function cartaoLugar(l, T) {
  var oculto = T.jogo && LUG.esconder;
  var txt = l.antes ? '<p><b>Antes:</b> ' + esc(l.antes) + '</p><p><b>Hoje:</b> ' + esc(l.hoje) + '</p>' : '<p>' + esc(l.texto) + '</p>';
  return '<article class="lug-cartao' + (oculto ? ' adivinhar' : '') + '" data-card="' + l.id + '">' + (oculto ? '' : favBt('lugar:' + l.id, l.nome)) + '<button class="lug-foto" data-lf="' + l.id + '" aria-label="Ver a foto em ecrã inteiro"><img src="img/lugares/' + l.id + '.jpg" alt="' + esc(oculto ? 'Paisagem para adivinhar' : (l.alt || l.nome)) + '" loading="lazy"></button>' +
    '<div class="lug-txt">' +
    (oculto ? '<div class="lug-pergunta"><h3>Que paisagem é esta? Onde fica?</h3><button class="btn s" data-rev="' + l.id + '">Mostrar resposta</button></div>' : '') +
    '<div class="lug-sabe"><h3>' + esc(l.nome) + '</h3><p class="lug-onde">' + esc(l.onde) + '</p>' + (T.jogo ? miniMapa(l) : '') + txt +
    '<div class="acoes"><a class="btn o s" href="' + urlSatelite(l) + '" target="_blank" rel="noopener">' + esc(l.mapaNome || 'Ver no mapa') + '</a>' +
    (l.extra ? '<a class="btn o s" href="' + urlSatelite(l.extra) + '" target="_blank" rel="noopener">' + esc(l.extra.n) + '</a>' : '') +
    (l.antiga ? '<button class="btn o s" data-antiga="' + l.id + '">Ver foto antiga</button>' : '') + '</div></div>' +
    '<p class="lug-cred">' + creditoFoto(l.foto) + '</p></div></article>';
}

function renderLugares(app) {
  var T = TEMAS_LUGARES.filter(function (t) { return t.id === LUG.tema; })[0] || TEMAS_LUGARES[0];
  var doGrupo = function (g) { return LUGARES.filter(function (l) { return l.grupo === g.id; }); };
  var lista = [];
  T.grupos.forEach(function (g) { lista = lista.concat(doGrupo(g)); });
  var jogo = T.jogo && LUG.esconder;
  if (jogo) {
    if (!LUG.ordem) LUG.ordem = baralhar(lista.map(function (l) { return l.id; }));
    lista.sort(function (a, b) { return LUG.ordem.indexOf(a.id) - LUG.ordem.indexOf(b.id); });
  }
  app.innerHTML = '<div class="wrap sec">' + (T.jogo ? defsMini() : '') + '<div class="mapas-topo"><h1>Lugares</h1><a class="btn o s" href="' + MAPS_URL + '" target="_blank" rel="noopener">Google Maps</a><a class="btn o s" href="' + EARTH_URL + '" target="_blank" rel="noopener">Google Earth</a></div>' +
    '<p class="imp-intro">Fotografias de sítios reais para projetar. Clica numa foto para a veres em ecrã inteiro (setas para passar à seguinte). “Ver no mapa” abre o sítio no Google Maps, em satélite.</p>' +
    '<div class="filtros">' + TEMAS_LUGARES.map(function (t) { return '<button class="chip' + (t.id === T.id ? ' on' : '') + '" data-lt="' + t.id + '">' + esc(t.n) + '</button>'; }).join('') + '</div>' +
    (T.intro ? '<div class="lug-barra"><p>' + esc(T.intro) + '</p>' +
      (T.jogo ? '<button class="btn' + (jogo ? '' : ' o') + '" data-esc>' + (jogo ? 'Mostrar nomes' : 'Esconder nomes') + '</button>' : '') + '</div>' : '') +
    (jogo
      ? '<section class="lug-g"><div class="lug-grelha">' + lista.map(function (l) { return cartaoLugar(l, T); }).join('') + '</div></section>'
      : T.grupos.map(function (g) {
          var ls = doGrupo(g); if (!ls.length) return '';
          return '<section class="lug-g"><h2>' + esc(g.n) + '</h2><p class="lug-d">' + esc(g.d) + '</p><div class="lug-grelha">' + ls.map(function (l) { return cartaoLugar(l, T); }).join('') + '</div></section>';
        }).join('')) + '</div>';
  $$('[data-lt]', app).forEach(function (b) { b.onclick = function () { LUG.tema = b.dataset.lt; LUG.esconder = false; LUG.ordem = null; renderLugares(app); }; });
  var be = $('[data-esc]', app);
  if (be) be.onclick = function () { LUG.esconder = !LUG.esconder; LUG.ordem = null; renderLugares(app); };
  $$('[data-rev]', app).forEach(function (b) { b.onclick = function () { b.closest('.lug-cartao').classList.remove('adivinhar'); }; });
  $$('[data-lf]', app).forEach(function (b) { b.onclick = function () { abrirFoto(lista, lista.map(function (l) { return l.id; }).indexOf(b.dataset.lf), app); }; });
  $$('[data-antiga]', app).forEach(function (b) {
    b.onclick = function () {
      var l = LUGARES.filter(function (x) { return x.id === b.dataset.antiga; })[0], a = l.antiga;
      abrirFoto([{ id: a.id, nome: a.n, onde: 'perto de ' + l.nome + ', ' + l.onde, alt: a.alt, foto: a.foto }], 0);
    };
  });
}

function abrirFoto(lista, i, raiz) {
  var ov = document.createElement('div'); ov.className = 'lug-ecra'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  document.body.appendChild(ov);
  var mostra = function () {
    var l = lista[i], g = grupoDe(l.grupo);
    var c = raiz && raiz.querySelector('[data-card="' + l.id + '"]'), oculto = c && c.classList.contains('adivinhar');
    ov.innerHTML = '<img src="img/lugares/' + l.id + '.jpg" alt="' + esc(oculto ? 'Paisagem para adivinhar' : (l.alt || l.nome)) + '">' +
      '<div class="lug-leg">' + (oculto ? '<b>Que paisagem é esta? Onde fica?</b>' : '<b>' + esc(l.nome) + '</b> · ' + esc(l.onde) + (g ? ' <span>' + esc(g.n) + '</span>' : '')) + '<small>' + creditoFoto(l.foto) + '</small></div>' +
      '<button class="lug-x" aria-label="Fechar">✕</button>' +
      (lista.length > 1 ? '<button class="lug-ant" aria-label="Anterior">‹</button><button class="lug-seg" aria-label="Seguinte">›</button>' : '');
    $('.lug-x', ov).onclick = fecha;
    if (lista.length > 1) { $('.lug-ant', ov).onclick = function () { passa(-1); }; $('.lug-seg', ov).onclick = function () { passa(1); }; }
  };
  var passa = function (d) { i = (i + d + lista.length) % lista.length; mostra(); };
  var tecla = function (e) { if (e.key === 'Escape') fecha(); else if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); passa(1); } else if (e.key === 'ArrowLeft') passa(-1); };
  var fecha = function () { document.removeEventListener('keydown', tecla, true); ov.remove(); if (document.fullscreenElement) document.exitFullscreen().catch(function () {}); };
  ov.addEventListener('click', function (e) { if (e.target === ov || e.target.tagName === 'IMG') fecha(); });
  document.addEventListener('keydown', tecla, true);
  mostra();
  try { if (ov.requestFullscreen) ov.requestFullscreen().catch(function () {}); } catch (e) {}
}
