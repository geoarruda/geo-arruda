/* =====================================================================
   LINKS (#links): sítios de fora que servem para a aula, todos juntos e
   sem divisão por ano (decisão do Nuno, 23/12/2026).
   Os dois primeiros aparecem também no Início.
   Para acrescentar um: { t: nome, ic: emoji, u: endereço, d: para que serve, numa frase }
   ===================================================================== */
var LINKS = [
  { t: 'Google Maps', ic: '📍', u: MAPS_URL, d: 'Procurar um sítio e ver a imagem de satélite.' },
  { t: 'Google Earth', ic: '🛰️', u: EARTH_URL, d: 'Voar até qualquer lugar da Terra, em 3D.' },
  { t: 'The True Size', ic: '📐', u: 'https://thetruesize.com/', d: 'Arrastar um país para cima de outro e comparar o tamanho real.' },
  { t: 'IPMA', ic: '🌦️', u: 'https://www.ipma.pt/pt/index.html', d: 'O tempo que faz hoje em Lisboa e no resto do país.' },
  { t: 'Ventusky', ic: '🌬️', u: 'https://www.ventusky.com/', d: 'Vento, chuva e temperatura a mexer no mapa do mundo.' },
  { t: 'PopulationPyramid', ic: '👥', u: 'https://www.populationpyramid.net/pt/portugal/', d: 'A pirâmide etária de qualquer país, em qualquer ano.' },
  { t: 'Dollar Street', ic: '🏠', u: 'https://www.gapminder.org/dollar-street', d: 'Fotografias das casas de famílias do mundo inteiro, por rendimento.' },
  { t: 'MarineTraffic', ic: '🚢', u: 'https://www.marinetraffic.com/', d: 'Os navios que andam agora no mar e no Tejo.' },
  { t: 'Flightradar24', ic: '✈️', u: 'https://www.flightradar24.com/', d: 'Os aviões que estão agora no ar.' },
  { t: 'Pordata', ic: '📊', u: 'https://www.pordata.pt/', d: 'Números sobre Portugal e a Europa: população, trabalho, ambiente.' },
  { t: 'Site da escola', ic: '🏫', u: 'http://www.aefarruda.pt/', d: 'Agrupamento de Escolas Francisco de Arruda.' }
];
function renderLinks(app) {
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Links</h1></div>' +
    '<p class="imp-intro" style="margin-bottom:18px">Sítios úteis para a aula. Abrem noutro separador.</p>' +
    '<div class="atalhos">' + LINKS.map(function (l) {
      return '<a class="atalho" href="' + esc(l.u) + '" target="_blank" rel="noopener"><span class="ic" aria-hidden="true">' + l.ic + '</span><span><h3>' + esc(l.t) + '</h3><p>' + esc(l.d) + '</p></span></a>';
    }).join('') + '</div></div>';
}
