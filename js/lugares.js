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
  ] }
];
var LUGARES = window.LUGARES_DADOS || [];
var LUG = { tema: 'plantas' };

function urlSatelite(l) { return 'https://www.google.com/maps/@?api=1&map_action=map&center=' + l.lat + ',' + l.lon + '&zoom=' + (l.z || 17) + '&basemap=satellite'; }
function creditoFoto(f) {
  return 'Foto: ' + esc(f.autor) + ', <a href="' + esc(f.pagina) + '" target="_blank" rel="noopener">' + esc(f.licenca) + '</a> (Wikimedia Commons)';
}

function renderLugares(app) {
  var T = TEMAS_LUGARES.filter(function (t) { return t.id === LUG.tema; })[0] || TEMAS_LUGARES[0];
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Lugares</h1></div>' +
    '<p class="imp-intro">Fotografias de sítios reais para projetar. Clica numa foto para a veres em ecrã inteiro (setas para passar à seguinte). “Ver no mapa” abre o sítio no Google Maps, em satélite.</p>' +
    '<div class="filtros">' + TEMAS_LUGARES.map(function (t) { return '<button class="chip' + (t.id === T.id ? ' on' : '') + '" data-lt="' + t.id + '">' + esc(t.n) + '</button>'; }).join('') + '</div>' +
    T.grupos.map(function (g) {
      var ls = LUGARES.filter(function (l) { return l.grupo === g.id; });
      if (!ls.length) return '';
      return '<section class="lug-g"><h2>' + esc(g.n) + '</h2><p class="lug-d">' + esc(g.d) + '</p><div class="lug-grelha">' + ls.map(function (l) {
        return '<article class="lug-cartao"><button class="lug-foto" data-lf="' + l.id + '" aria-label="Ver ' + esc(l.nome) + ' em ecrã inteiro"><img src="img/lugares/' + l.id + '.jpg" alt="' + esc(l.alt || l.nome) + '" loading="lazy"></button>' +
          '<div class="lug-txt"><h3>' + esc(l.nome) + '</h3><p class="lug-onde">' + esc(l.onde) + '</p><p>' + esc(l.texto) + '</p>' +
          '<div class="acoes"><a class="btn o s" href="' + urlSatelite(l) + '" target="_blank" rel="noopener">' + esc(l.mapaNome || 'Ver no mapa') + '</a>' + (l.extra ? '<a class="btn o s" href="' + urlSatelite(l.extra) + '" target="_blank" rel="noopener">' + esc(l.extra.n) + '</a>' : '') + '</div>' +
          '<p class="lug-cred">' + creditoFoto(l.foto) + '</p></div></article>';
      }).join('') + '</div></section>';
    }).join('') + '</div>';
  $$('[data-lt]', app).forEach(function (b) { b.onclick = function () { LUG.tema = b.dataset.lt; renderLugares(app); }; });
  var lista = [];
  T.grupos.forEach(function (g) { LUGARES.forEach(function (l) { if (l.grupo === g.id) lista.push(l); }); });
  $$('[data-lf]', app).forEach(function (b) { b.onclick = function () { abrirFoto(lista, lista.map(function (l) { return l.id; }).indexOf(b.dataset.lf)); }; });
}

function abrirFoto(lista, i) {
  var ov = document.createElement('div'); ov.className = 'lug-ecra'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
  document.body.appendChild(ov);
  var mostra = function () {
    var l = lista[i], g = null;
    TEMAS_LUGARES.forEach(function (t) { t.grupos.forEach(function (x) { if (x.id === l.grupo) g = x; }); });
    ov.innerHTML = '<img src="img/lugares/' + l.id + '.jpg" alt="' + esc(l.alt || l.nome) + '">' +
      '<div class="lug-leg"><b>' + esc(l.nome) + '</b> · ' + esc(l.onde) + (g ? ' <span>' + esc(g.n) + '</span>' : '') + '<small>' + creditoFoto(l.foto) + '</small></div>' +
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
