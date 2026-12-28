/* =====================================================================
   MAPA DE PORTUGAL: camadas que se ligam e desligam por cima do mapa.
   Pedido pelo Nuno em 24/12/2026: só Portugal, só camadas fáceis e leves,
   ligadas à matéria ou só interessantes.
   Dados: js/portugal-dados.js (gerado, carregado só quando se abre a página).
   Uma camada nova é uma entrada em PT_CAMADAS e os dados com o mesmo id.
     tipo: area    [nome, desenho, valor]     linha   [nome, desenho, km]
           ponto   [nome, x, y, valor]        mancha  desenho único, sem nomes
           malha   [x, y, valor]              classes [nome, valor, população, desenho]
           clima   um desenho por limite («a partir de X»), postos uns por cima dos outros
   As camadas com fundo:1 pintam o país todo: ligar uma desliga as outras.
   ===================================================================== */
var PT_OSM = '© colaboradores do OpenStreetMap, via Overture Maps (dez. 2026)';
/* Os temas da lista. Abre-se um de cada vez, para a lista caber no ecrã. */
var PT_GRUPOS = [
  { n: 'Clima', c: ['temperatura', 'verao', 'inverno', 'chuva', 'ventoforca', 'solar'] },
  { n: 'Natureza', c: ['altitude', 'serras', 'rios', 'litoral', 'parques'] },
  { n: 'Agricultura', c: ['vinha', 'olival', 'arroz', 'estufas', 'montado', 'eucalipto', 'pinhal'] },
  { n: 'População', c: ['densidade', 'variacao', 'idosos', 'estrangeiros', 'casas'] },
  { n: 'Cidades e serviços', c: ['cidades', 'metropolitanas', 'regioes', 'hospitais', 'superior', 'comerciais', 'soberania'] },
  { n: 'Economia', c: ['fabricas', 'minas', 'pesca', 'turismo', 'golfe'] },
  { n: 'Transportes', c: ['comboio', 'autoestradas', 'aeroportos', 'portos'] },
  { n: 'Energia', c: ['barragens', 'vento', 'sol'] },
  { n: 'Curiosidades', c: ['castelos', 'unesco', 'farois', 'mcdonalds'] }
];
var PT_COS = 'Direção-Geral do Território, Carta de Uso e Ocupação do Solo 2025 (CC BY 4.0), simplificada';
var PT_LUG = 'Overture Maps, lugares (dez. 2026)';
var PT_INE = 'INE, ';
var PT_CHELSA = 'CHELSA V2.1, médias de 1981 a 2010, muito simplificado';
var PT_TEMP = ['#cfe0f5', '#e3eef0', '#fdf0c4', '#fbd59b', '#f4ab84'];
var PT_CAMADAS = {
  temperatura: { n: 'Temperatura média', leg: 'média do ano, em °C', fundo: 1, tipo: 'clima', cor: '#f4ab84', cortes: [12, 14, 15.5, 16.5], cores: PT_TEMP, pal: ['Frio', 'Fresco', 'Ameno', 'Quente', 'Muito quente'], un: '°C', fonte: PT_CHELSA },
  verao: { n: 'Calor no verão', leg: 'temperatura média de julho, em °C', fundo: 1, tipo: 'clima', cor: '#ef8a62', cortes: [19, 21, 23, 24], cores: PT_TEMP, pal: ['Fresco', 'Ameno', 'Quente', 'Muito quente', 'O mais quente'], un: '°C', fonte: PT_CHELSA },
  inverno: { n: 'Frio no inverno', leg: 'temperatura média de janeiro, em °C', fundo: 1, tipo: 'clima', cor: '#8fb4e3', cortes: [5, 7, 9, 11], cores: ['#9dbfe8', '#bdd5f0', '#dce9f5', '#f6f0d8', '#fbdcab'], pal: ['Muito frio', 'Frio', 'Fresco', 'Ameno', 'O mais ameno'], un: '°C', fonte: PT_CHELSA },
  chuva: { n: 'Chuva', leg: 'precipitação num ano, em mm', fundo: 1, tipo: 'clima', cor: '#6fa8dc', cortes: [650, 800, 1200, 1700], cores: ['#fbefcf', '#dcebee', '#b9d9ee', '#8dbde6', '#5b95d2'], pal: ['Pouca', 'Alguma', 'Bastante', 'Muita', 'Muitíssima'], un: 'mm', fonte: PT_CHELSA },
  ventoforca: { n: 'Vento', leg: 'velocidade média, em metros por segundo', fundo: 1, tipo: 'clima', cor: '#a99ad6', cortes: [2.5, 3, 3.75], cores: ['#f4f1fa', '#dcd4f0', '#b9abe2', '#8f7bcd'], pal: ['Muito fraco', 'Fraco', 'Médio', 'Forte'], un: 'm/s', fonte: PT_CHELSA },
  solar: { n: 'Sol', leg: 'energia do sol que chega ao chão num dia médio', fundo: 1, tipo: 'clima', cor: '#f5c542', cortes: [3.85, 4, 4.15, 4.3], cores: ['#f3f1e6', '#fdf3c9', '#fce79a', '#f9d566', '#f2b632'], pal: ['O que tem menos', 'Algum', 'Bastante', 'Muito', 'O que tem mais'], soPal: 1, fonte: PT_CHELSA },
  altitude: { n: 'Altitude', leg: 'em metros acima do mar', fundo: 1, tipo: 'clima', cor: '#c79a5b', cortes: [200, 400, 700, 1000], cores: ['#dcebd0', '#f3eec6', '#e6cf96', '#c79a5b', '#8f6238'], pal: ['Terras baixas', 'Baixa', 'Média', 'Alta', 'Muito alta'], un: 'm', fonte: 'Terrain Tiles (AWS), com dados da NASA e do USGS, simplificado' },
  variacao: { n: 'Quem ganhou e quem perdeu gente', leg: 'mudança da população entre 2011 e 2023, em %', fundo: 1, tipo: 'classes', cor: '#c0504d', cortes: [-10, -3, 3, 10], cores: ['#c0504d', '#eab0a4', '#f3f0e6', '#a9d0c5', '#3d8f7c'], pal: ['Perdeu muita', 'Perdeu alguma', 'Quase igual', 'Ganhou alguma', 'Ganhou muita'], un: '%', sinal: 1, fonte: PT_INE + 'população residente em 2011 e em 2023' },
  idosos: { n: 'Idosos', leg: 'pessoas com 65 anos ou mais por cada 100 jovens até aos 14 anos, em 2023', fundo: 1, tipo: 'classes', cor: '#7a5aa6', cortes: [150, 200, 300, 400], cores: ['#f1ecf6', '#d6c8e6', '#b39ad0', '#8a68b4', '#553a7d'], un: 'idosos por cada 100 jovens', fonte: PT_INE + 'índice de envelhecimento, 2023' },
  estrangeiros: { n: 'População estrangeira', leg: 'em cada 100 habitantes, em 2023', fundo: 1, tipo: 'classes', cor: '#2f7fa8', cortes: [2, 5, 10, 20], cores: ['#e9f2f6', '#bfdbe8', '#87bad3', '#3f8db5', '#175576'], un: 'em cada 100 habitantes', fonte: PT_INE + 'estrangeiros com autorização de residência, 2023' },
  casas: { n: 'Preço das casas', leg: 'em euros por m², em 2021. Hoje estão mais caras.', fundo: 1, tipo: 'classes', cor: '#b8860b', cortes: [500, 750, 1000, 1500], cores: ['#fbf3d9', '#f3dc9d', '#e3bb52', '#bd8716', '#7c5203'], un: '€ por m²', fonte: PT_INE + 'valor mediano das vendas, 3.º trimestre de 2021' },
  turismo: { n: 'Hotéis e turismo', leg: 'lugares para dormir por cada 1 000 habitantes, em 2025', fundo: 1, tipo: 'classes', cor: '#d1605e', cortes: [10, 25, 50, 150], cores: ['#fbeceb', '#f3c9c4', '#e79a93', '#d1605e', '#8f2a32'], un: 'lugares por cada 1 000 habitantes', fonte: PT_INE + 'capacidade de alojamento turístico, 2025' },
  regioes: { n: 'Regiões (NUTS II)', fundo: 1, tipo: 'regioes', cor: '#9ab7d3', cores: ['#b9d3e8', '#cfe3c4', '#f6dfa8', '#e9b7a9', '#d3c1e3', '#f3ecc0', '#f7cfa0'], dica: 'As regiões usadas para comparar dados na União Europeia.', fonte: 'CAOP 2025 (DGT)' },
  densidade: { fundo: 1, n: 'Densidade populacional', tipo: 'classes', cor: '#c2571a', cortes: [20, 50, 150, 1000], cores: ['#fdebd3', '#fbc98d', '#f29a4a', '#d2601a', '#8a2f08'], fonte: 'cálculo com a população de 2023 (INE, recolhida na Wikipédia) e a área da CAOP 2025 (DGT)', leg: 'habitantes por km²' },
  eucalipto: { n: 'Eucalipto', tipo: 'mancha', cor: '#4d8a9c', fonte: PT_COS },
  pinhal: { n: 'Pinheiro-bravo', tipo: 'mancha', cor: '#1c5a3a', fonte: PT_COS },
  montado: { n: 'Montado', tipo: 'mancha', cor: '#a8622d', fonte: PT_COS, dica: 'Sobreiros e azinheiras com pasto ou culturas por baixo.' },
  olival: { n: 'Olival', tipo: 'mancha', cor: '#b08900', fonte: PT_COS, dica: 'Onde há mais. As parcelas pequenas não aparecem.' },
  vinha: { n: 'Vinha', tipo: 'mancha', cor: '#2fa51f', fonte: PT_COS, dica: 'Onde há mais. As parcelas pequenas não aparecem.' },
  arroz: { n: 'Arroz', tipo: 'mancha', cor: '#0a9c9c', fonte: PT_COS },
  parques: { n: 'Parques naturais', tipo: 'area', cor: '#3c8d40', fonte: PT_OSM, dica: 'O Parque Nacional da Peneda-Gerês e os 13 parques naturais do continente.' },
  barragens: { n: 'Grandes barragens', tipo: 'area', cor: '#0077c8', un: 'km² de água', fonte: PT_OSM, dica: 'As 16 albufeiras maiores, isto é, os lagos que as barragens formam.', cheia: 1 },
  metropolitanas: { n: 'Áreas metropolitanas', tipo: 'area', cor: '#d2601a', un: 'concelhos', nomes: 1, fonte: 'CAOP 2025 (DGT)', dica: 'Lisboa, Porto e os concelhos ligados a elas.' },
  rios: { n: 'Rios', tipo: 'linha', cor: '#2a8fd8', larg: 2.6, fonte: PT_OSM },
  autoestradas: { n: 'Autoestradas', tipo: 'linha', cor: '#2D5DA8', larg: 3, un: 'km', fonte: PT_OSM },
  comboio: { n: 'Linhas de comboio', tipo: 'linha', cor: '#8b1e3f', larg: 3, tracos: 1, fonte: PT_OSM },
  vento: { n: 'Energia eólica (vento)', tipo: 'malha', cor: '#6b4fc0', larg: 6, un: ['turbina', 'turbinas'], fonte: PT_OSM },
  sol: { n: 'Centrais solares', tipo: 'malha', cor: '#e08a00', larg: 9, un: ['hectare', 'hectares'], fonte: PT_OSM, dica: 'Só as que têm 10 hectares ou mais.' },
  estufas: { n: 'Estufas', tipo: 'malha', cor: '#d6489a', larg: 7, un: ['hectare', 'hectares'], fonte: PT_COS, dica: 'Plantas cultivadas debaixo de plástico ou vidro.' },
  golfe: { n: 'Campos de golfe', tipo: 'malha', cor: '#00936b', larg: 9, un: ['hectare', 'hectares'], fonte: PT_COS },
  mcdonalds: { n: 'McDonald’s', tipo: 'malha', cor: '#d61f1f', larg: 8, fonte: PT_LUG, dica: 'Pode faltar algum restaurante.' },
  hospitais: { n: 'Hospitais', tipo: 'ponto', pre: 'Hospital: ', cor: '#c81e3a', peq: 1, fonte: PT_LUG, dica: 'Os principais hospitais públicos.' },
  superior: { n: 'Universidades e politécnicos', tipo: 'ponto', cor: '#1f5fa8', peq: 1, fonte: 'elaboração própria, localização do Overture Maps', dica: 'Cidades com ensino superior público. Há escolas noutras cidades.' },
  comerciais: { n: 'Centros comerciais', tipo: 'ponto', cor: '#a3278f', peq: 1, fonte: PT_LUG, dica: 'Alguns dos maiores e mais conhecidos.' },
  minas: { n: 'Minas e pedreiras', tipo: 'ponto', cor: '#8a4b14', txt: 1, tri: 1, fonte: 'elaboração própria', dica: 'Alguns exemplos. Carrega para saberes o que se tira de lá.' },
  pesca: { n: 'Portos de pesca', tipo: 'ponto', pre: 'Porto de pesca: ', cor: '#007d8f', peq: 1, fonte: 'elaboração própria', dica: 'Os mais conhecidos.' },
  litoral: { n: 'Formas do litoral', tipo: 'ponto', cor: '#c05f00', txt: 1, peq: 1, nomes: 1, fonte: 'elaboração própria', dica: 'Carrega num ponto para saberes que forma é.' },
  castelos: { n: 'Castelos', tipo: 'ponto', pre: 'Castelo: ', cor: '#6d4c2f', fonte: PT_LUG, dica: 'Uma escolha dos mais conhecidos. Há muitos mais.' },
  farois: { n: 'Faróis', tipo: 'ponto', pre: 'Farol: ', cor: '#d8432a', fonte: PT_LUG, dica: 'Alguns dos principais.' },
  unesco: { n: 'Património Mundial', tipo: 'ponto', cor: '#8a2be2', un: 'na lista desde', antes: 1, fonte: 'UNESCO, Lista do Património Mundial' },
  serras: { n: 'Serras', tipo: 'ponto', cor: '#5b4636', tri: 1, un: 'm', nomes: 1, fonte: PT_OSM },
  portos: { n: 'Portos', tipo: 'ponto', pre: 'Porto de ', cor: '#0B5C8A', nomes: 1, fonte: 'elaboração própria' },
  aeroportos: { n: 'Aeroportos', tipo: 'ponto', pre: 'Aeroporto de ', cor: '#111', nomes: 1, fonte: PT_OSM },
  cidades: { n: 'Capitais de distrito', tipo: 'ponto', cor: '#0B1F2C', nomes: 1, peq: 1, fonte: 'elaboração própria' },
  fabricas: { n: 'Grandes fábricas', tipo: 'ponto', cor: '#f07800', txt: 1, fonte: PT_LUG + ', escolha própria', dica: 'Alguns exemplos conhecidos. Carrega para saberes o que fazem.' },
  soberania: { n: 'Órgãos de soberania', tipo: 'ponto', cor: '#0a6b3d', fonte: 'Constituição da República Portuguesa, localização do Overture Maps', dica: 'São quatro. Aproxima o mapa em Lisboa para os veres um a um.' }
};
/* Camadas que contam uma história, com uma pergunta para a turma. g: tema onde aparece; ini: também em «Para começar». */
var PT_IDEIAS = [
  { t: 'Chuva e serras', g: 'Clima', ini: 1, c: ['chuva', 'serras'], p: 'Onde chove mais? O que é que as serras têm a ver com isso?' },
  { t: 'Rios e altitude', g: 'Natureza', ini: 1, c: ['altitude', 'rios'], p: 'O Norte e o Sul têm a mesma altitude? Para onde correm os rios?' },
  { t: 'Formas do litoral', g: 'Natureza', c: ['litoral'], p: 'Que formas do litoral reconheces? Onde ficam?' },
  { t: 'Vinha e rios', g: 'Agricultura', c: ['vinha', 'rios'], p: 'Ao pé de que rio há mais vinha?' },
  { t: 'Arroz e chuva', g: 'Agricultura', ini: 1, c: ['arroz', 'chuva'], p: 'O arroz precisa de muita água. Está onde chove mais?' },
  { t: 'Arroz e rios', g: 'Agricultura', c: ['arroz', 'rios'], p: 'O arroz precisa de muita água. Ao pé de que rios está?' },
  { t: 'Olival e calor', g: 'Agricultura', c: ['olival', 'verao'], p: 'O olival está mais nas zonas quentes ou nas zonas frescas?' },
  { t: 'Olival e barragens', g: 'Agricultura', c: ['olival', 'barragens'], p: 'Onde há mais olival? De onde pode vir a água para o regar?' },
  { t: 'Eucalipto e chuva', g: 'Agricultura', c: ['eucalipto', 'chuva'], p: 'Há mais eucalipto onde chove muito ou onde chove pouco?' },
  { t: 'Quem perde gente', g: 'População', ini: 1, c: ['variacao', 'cidades'], p: 'Que zonas perderam mais gente? Porquê?' },
  { t: 'Idosos e hospitais', g: 'População', ini: 1, c: ['idosos', 'hospitais'], p: 'Onde há mais idosos? Têm hospitais perto?' },
  { t: 'Estrangeiros e estufas', g: 'População', ini: 1, c: ['estrangeiros', 'estufas'], p: 'Em Odemira há muitos estrangeiros. O que é que há lá para trabalhar?' },
  { t: 'Casas caras', g: 'População', c: ['casas', 'cidades'], p: 'Onde são mais caras as casas? Porquê?' },
  { t: 'Quem manda no país', g: 'Cidades e serviços', c: ['soberania'], p: 'Onde ficam os órgãos de soberania? Porque é que estão todos na mesma cidade?' },
  { t: 'Centros comerciais e população', g: 'Cidades e serviços', c: ['densidade', 'comerciais'], p: 'Onde há mais centros comerciais? O que é que isso diz sobre quem lá vive?' },
  { t: 'Fábricas e autoestradas', g: 'Economia', ini: 1, c: ['fabricas', 'autoestradas', 'portos'], p: 'As fábricas estão mais no litoral ou no interior? Porquê?' },
  { t: 'Turismo e aeroportos', g: 'Economia', c: ['turismo', 'aeroportos'], p: 'Que zonas vivem mais do turismo? Porquê?' },
  { t: 'Golfe e aeroportos', g: 'Economia', c: ['golfe', 'aeroportos'], p: 'Onde há mais campos de golfe? Quem é que os usa?' },
  { t: 'Gente e autoestradas', g: 'Transportes', c: ['densidade', 'autoestradas'], p: 'Onde vive mais gente? E onde há mais autoestradas?' },
  { t: 'Vento e serras', g: 'Energia', ini: 1, c: ['vento', 'serras'], p: 'Onde estão as turbinas eólicas? Porque é que as puseram aí?' },
  { t: 'McDonald’s e população', g: 'Curiosidades', c: ['densidade', 'mcdonalds'], p: 'Porque é que há concelhos sem nenhum McDonald’s?' },
  { t: 'Castelos', g: 'Curiosidades', c: ['castelos', 'rios'], p: 'Há muitos castelos perto da fronteira com Espanha. Porquê?' }
];
var PTM = { on: ['cidades'], pergunta: '', esconder: false, rios: [], tema: '' };   /* rios: nomes escolhidos; vazio = todos; tema: '' = «Para começar» */

function ptTem(k) { return !!(window.PT_DADOS && window.PT_DADOS[k]); }
function ptIdeias() { return PT_IDEIAS.filter(function (i) { return i.c.every(ptTem); }); }
function ptNum(v) { return String(v).replace('-', '−').replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

function renderPortugal(app) {
  if (!window.PT_DADOS) {
    app.innerHTML = '<div class="wrap sec"><p>A abrir o mapa…</p></div>';
    var s = document.createElement('script'); s.src = 'js/portugal-dados.js';
    s.onload = function () { if (location.hash === '#portugal') renderPortugal(app); };
    s.onerror = function () { s.remove(); if (location.hash === '#portugal') app.innerHTML = '<div class="wrap sec"><p class="aviso">Não foi possível abrir o mapa. Confirma a ligação à Internet e abre a página outra vez.</p></div>'; };
    document.head.appendChild(s); return;
  }
  app.innerHTML = '<div class="mapas-pag pt-pag"><div class="wrap"><div class="mapas-topo"><h1>Mapa de Portugal</h1>' +
    '<label class="tg-op"><input type="checkbox" id="ptEsc"' + (PTM.esconder ? ' checked' : '') + '> Esconder nomes</label>' +
    '<span id="ptFav"></span><button class="btn o s" id="ptLimpar">Limpar</button><button class="btn o s" id="ptEcra">Ecrã inteiro</button></div>' +
    '<div class="pt-grid"><div class="pt-mapa"></div><div class="pt-lado">' +
    '<p class="pt-perg" id="ptPerg" aria-live="polite"></p><div class="legenda" id="ptLeg"></div><div class="pt-rios" id="ptRios" hidden></div>' +
    '<div class="pt-temas" id="ptTemas" role="group" aria-label="Temas">' + [''].concat(PT_GRUPOS.map(function (g) { return g.n; })).map(function (n) { return '<button class="chip" data-tema="' + esc(n) + '">' + esc(n || 'Para começar') + '</button>'; }).join('') + '</div><div id="ptLista"></div><p class="fonte-ind" id="ptFonte"></p></div></div></div></div>';
  var el = $('.pt-mapa', app);
  criarMapa(el, { base: 'portugal', mostrarNomes: true, rotulo: ptRotulo, semAlvo: function () { return ''; }, onClique: function (c) { $('.nome', el).textContent = c.pais ? ptRotulo(c.pais) : ''; } });
  var svg = $('svg', el), g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', 'pt-cam'); svg.insertBefore(g, $('.rot', svg));
  /* As letras e os triângulos ficam sempre do mesmo tamanho no ecrã. */
  var acerta = function () { var w = svg.viewBox.baseVal.width, k = Math.min(svg.clientWidth / w, svg.clientHeight / svg.viewBox.baseVal.height); if (k) svg.style.setProperty('--px', (1 / k).toFixed(4)); svg.classList.toggle('perto', w < 300); };
  new MutationObserver(acerta).observe(svg, { attributes: true, attributeFilter: ['viewBox'] });
  if (window.ResizeObserver) new ResizeObserver(acerta).observe(svg);
  acerta();
  $('#ptEsc').onchange = function () { PTM.esconder = this.checked; $('.nome', el).textContent = ''; ptDesenhar(); };
  $('#ptLimpar').onclick = function () { PTM.on = []; PTM.rios = []; PTM.pergunta = ''; ptDesenhar(); };
  $('#ptEcra').onclick = function () { var p = $('.pt-pag'); try { if (!document.fullscreenElement) p.requestFullscreen().catch(function () { toast('Usa a tecla F11 para ecrã inteiro.'); }); else document.exitFullscreen(); } catch (e) { toast('Usa a tecla F11 para ecrã inteiro.'); } };
  $('#ptTemas').onclick = function (e) { var b = e.target.closest('[data-tema]'); if (b) { PTM.tema = b.dataset.tema; ptLista(); } };
  $('#ptLista').onchange = function (e) { var k = e.target.dataset.cam; if (k) ptLigar(k, e.target.checked); };
  $('#ptLista').onclick = function (e) {
    var b = e.target.closest('[data-ideia]'); if (!b) return;
    var i = PT_IDEIAS[+b.dataset.ideia]; PTM.on = i.c.slice(); PTM.rios = []; PTM.pergunta = i.p; ptDesenhar();
  };
  $('#ptLeg').onclick = function (e) { var b = e.target.closest('[data-tirar]'); if (b) ptLigar(b.dataset.tirar, false); };
  $('#ptRios').onclick = function (e) {
    var b = e.target.closest('[data-rio]'); if (!b) return;
    var n = b.dataset.rio, i = PTM.rios.indexOf(n);
    if (!n) PTM.rios = []; else if (i >= 0) PTM.rios.splice(i, 1); else PTM.rios.push(n);
    ptDesenhar();
    var f = $$('[data-rio]', this).filter(function (x) { return x.dataset.rio === n; })[0]; if (f) f.focus();
  };
  ptLista(); ptDesenhar();
}
function ptLigar(k, liga) {
  PTM.on = PTM.on.filter(function (x) { return x !== k && !(liga && PT_CAMADAS[k].fundo && PT_CAMADAS[x].fundo); });
  if (liga) PTM.on.push(k);
  PTM.pergunta = ''; ptDesenhar();
}
/* O tema aberto: as suas camadas e as ideias prontas. */
function ptLista() {
  var g = PT_GRUPOS.filter(function (x) { return x.n === PTM.tema; })[0];
  $$('[data-tema]').forEach(function (b) { var on = b.dataset.tema === PTM.tema; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $('#ptLista').innerHTML = (g ? '<div class="pt-grupos">' + g.c.filter(ptTem).map(function (k) { return '<label><input type="checkbox" data-cam="' + k + '"' + (PTM.on.indexOf(k) >= 0 ? ' checked' : '') + '><i style="background:' + PT_CAMADAS[k].cor + '"></i>' + esc(PT_CAMADAS[k].n) + '</label>'; }).join('') + '</div>' : '<p class="pt-ajuda">Escolhe um par pronto, ou abre um tema e liga as camadas que quiseres.</p>') +
    '<div class="pt-ideias">' + (g ? '<b>Com pergunta para a turma</b>' : '') + ptIdeias().filter(function (i) { return g ? i.g === g.n : i.ini; }).map(function (i) { return '<button class="chip" data-ideia="' + PT_IDEIAS.indexOf(i) + '">' + esc(i.t) + '</button>'; }).join('') + '</div>';
}

/* 'camada|número' → texto que aparece no canto do mapa */
function ptRotulo(c) {
  var p = c.split('|');
  if (p.length < 2) return PTM.esconder ? '' : 'Distrito de ' + nomePais(c, 'portugal');
  var L = PT_CAMADAS[p[0]], x = window.PT_DADOS[p[0]][+p[1]];
  if (L.tipo === 'clima') return L.n + ': ' + L.pal[+p[1]].toLowerCase() + (PTM.esconder || L.soPal ? '' : '\n' + ptIntervalo(L, +p[1], ' ' + L.un));
  if (L.tipo === 'classes') {
    var m = window.PT_DADOS.densidade[+p[1]], n = p[0] === 'densidade' ? m[1] : x;
    if (PTM.esconder) return L.n;
    return m[0] + '\n' + (n == null ? 'sem dados' : (L.sinal && n > 0 ? '+' : '') + ptNum(n) + ' ' + (L.un || 'hab./km²'));
  }
  if (L.tipo === 'mancha') return L.n;
  if (L.tipo === 'malha') return L.n + (L.un ? ': ' + ptNum(x[2]) + ' ' + L.un[x[2] === 1 ? 0 : 1] : '');
  if (PTM.esconder) return L.n;
  var v = L.tipo === 'ponto' ? x[3] : x[2];
  if (L.txt) return x[0] + (v ? '\n' + v : '');
  return (L.pre || '') + x[0] + (L.un && v ? '\n' + (L.antes ? L.un + ' ' + v : ptNum(v) + ' ' + L.un) : '');
}
/* «menos de 12», «12 a 14», «17 ou mais» */
function ptIntervalo(L, i, un) { var c = L.cortes; un = un || ''; return i === 0 ? 'menos de ' + ptNum(c[0]) + un : i === c.length ? ptNum(c[i - 1]) + un + ' ou mais' : ptNum(c[i - 1]) + ' a ' + ptNum(c[i]) + un; }
function ptCamadaSvg(k) {
  var L = PT_CAMADAS[k], D = window.PT_DADOS[k], id = function (i) { return ' data-c="' + k + '|' + i + '"'; };
  var pt = function (x, y) { return 'M' + x + ',' + y + 'h0'; };
  if (L.tipo === 'mancha') return '<path' + id(0) + ' d="' + D + '" fill="' + L.cor + '" stroke="' + L.cor + '" fill-rule="evenodd" class="ar"/>';
  /* O recorte pelos distritos faz o clima acabar certo na costa e na fronteira. */
  if (L.tipo === 'clima') { var R = window.GEO_PT.portugal.regioes; return '<clipPath id="ptRec">' + R.map(function (r) { return '<path d="' + r.d + '"/>'; }).join('') + '</clipPath><g clip-path="url(#ptRec)"><rect' + id(0) + ' width="470" height="769" fill="' + L.cores[0] + '"/>' +
    D.map(function (d, i) { return '<path' + id(i + 1) + ' d="' + d + '" fill="' + L.cores[i + 1] + '" fill-rule="evenodd"/>'; }).join('') + '</g>' + R.map(function (r) { return '<path class="dist" d="' + r.d + '"/>'; }).join(''); }
  if (L.tipo === 'classes') return window.PT_DADOS.densidade.map(function (m, i) { var v = k === 'densidade' ? m[1] : D[i]; return '<path class="cl"' + id(i) + ' d="' + m[3] + '" fill="' + (v == null ? '#c9ced1' : L.cores[classeDe(v, L.cortes)]) + '"/>'; }).join('');
  if (L.tipo === 'regioes') return D.map(function (x, i) { return '<path class="cl"' + id(i) + ' d="' + x[1] + '" fill="' + L.cores[i] + '"/>'; }).join('');
  if (L.tipo === 'area') return D.map(function (x, i) { return '<path class="ar"' + id(i) + ' d="' + x[1] + '" fill="' + L.cor + '" fill-opacity="' + (L.cheia ? 1 : .5) + '" stroke="' + L.cor + '" fill-rule="evenodd"/>'; }).join('');
  if (L.tipo === 'linha') return D.map(function (x, i) {
    var sel = k === 'rios' && PTM.rios.length ? PTM.rios.indexOf(x[0]) >= 0 : null;
    return '<path class="ln' + (sel === false ? ' apagado' : '') + '" d="' + x[1] + '" stroke="' + (sel ? '#0b5fb0' : L.cor) + '" stroke-width="' + (sel ? 6 : L.larg) + '"/>' + (L.tracos ? '<path class="ln" d="' + x[1] + '" stroke="#fff" stroke-width="1.2" stroke-dasharray="5 5"/>' : '') +
      '<path class="ln pt-alvo"' + id(i) + ' d="' + x[1] + '" stroke-width="12"/>';
  }).join('');
  if (L.tipo === 'malha') return '<path class="ln" d="' + D.map(function (x) { return pt(x[0], x[1]); }).join('') + '" stroke="#fff" stroke-width="' + (L.larg + 1.5) + '"/>' +
    D.map(function (x, i) { return '<path class="ln"' + id(i) + ' d="' + pt(x[0], x[1]) + '" stroke="' + L.cor + '" stroke-width="' + L.larg + '"/>'; }).join('');
  var r = L.peq ? 7 : 12;
  return D.map(function (x, i) {
    var q = x[1] + 'px ' + x[2] + 'px';
    return (L.tri ? '<path class="tri"' + id(i) + ' style="transform-origin:' + q + '" transform="translate(' + x[1] + ' ' + x[2] + ')" d="M0,-8L8,6H-8Z" fill="' + L.cor + '"/>'
      : '<path class="ln" d="' + pt(x[1], x[2]) + '" stroke="#fff" stroke-width="' + (r + 3) + '"/><path class="ln"' + id(i) + ' d="' + pt(x[1], x[2]) + '" stroke="' + L.cor + '" stroke-width="' + r + '"/>');
  }).join('');
}
function ptNomes(k) {
  var L = PT_CAMADAS[k];
  if (!PTM.esconder && L.tipo === 'regioes') return window.PT_DADOS[k].map(function (x) { return '<text class="reg" x="' + x[3] + '" y="' + x[4] + '" text-anchor="middle" style="--dx:0">' + esc(x[0]) + '</text>'; }).join('');
  if (PTM.esconder || L.tipo !== 'ponto') return '';
  /* Os nomes que não cabem ao longe só aparecem com o mapa aproximado. */
  return window.PT_DADOS[k].map(function (x) {
    var esq = x[1] > 330 || k === 'portos' || (k === 'litoral' && x[4] !== 2);
    return '<text class="' + (L.nomes && x[4] !== 1 ? '' : 'so-perto') + (L.peq ? ' cid' : '') + (k === 'litoral' ? ' lit' : '') + '" x="' + x[1] + '" y="' + x[2] + '" text-anchor="' + (esq ? 'end' : 'start') + '" style="--dx:' + (esq ? -1 : 1) + '">' + esc(x[0].replace(/^Serra d[aeo] /, '')) + '</text>';
  }).join('');
}
/* Botões para destacar um rio ou vários, com o nome escrito no mapa. */
function ptRios(ligado) {
  var el = $('#ptRios'), D = window.PT_DADOS.rios; el.hidden = !ligado; if (!ligado) { el.innerHTML = ''; return; }
  var bt = function (n, t, on) { return '<button class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-rio="' + esc(n) + '">' + esc(t) + '</button>'; };
  el.innerHTML = '<b>Que rio?</b>' + bt('', 'Todos', !PTM.rios.length) + D.map(function (x) { return bt(x[0], x[0].replace('Rio ', ''), PTM.rios.indexOf(x[0]) >= 0); }).join('');
  if (PTM.esconder) return;
  $('.pt-nomes').insertAdjacentHTML('beforeend', D.map(function (x, i) {
    if (PTM.rios.indexOf(x[0]) < 0) return '';
    var l = $('[data-c="rios|' + i + '"]'), p = l.getPointAtLength(l.getTotalLength() / 2);
    return '<text class="rio" x="' + p.x.toFixed(1) + '" y="' + p.y.toFixed(1) + '" style="--dx:1">' + esc(x[0]) + '</text>';
  }).join(''));
}
function ptDesenhar() {
  var on = Object.keys(PT_CAMADAS).filter(function (k) { return PTM.on.indexOf(k) >= 0 && ptTem(k); });
  $('.pt-cam').innerHTML = on.map(function (k) { return '<g data-k="' + k + '">' + ptCamadaSvg(k) + '</g>'; }).join('') + '<g class="pt-nomes">' + on.map(ptNomes).join('') + '</g>';
  /* Os nomes dos portos ficam no sítio do «Oceano Atlântico». */
  $('.pt-mapa svg').classList.toggle('com-portos', on.indexOf('portos') >= 0 || on.indexOf('litoral') >= 0);
  $$('[data-cam]').forEach(function (b) { b.checked = on.indexOf(b.dataset.cam) >= 0; });
  ptRios(on.indexOf('rios') >= 0);
  /* O favorito é o conjunto de camadas que está no mapa. */
  $('#ptFav').innerHTML = on.length ? favBt('portugal:' + favPortugal(on), on.map(function (k) { return PT_CAMADAS[k].n; }).join(' + '), true) : '';
  $('#ptPerg').textContent = PTM.pergunta || (on.length ? '' : 'Escolhe uma camada para a veres no mapa.');
  $('#ptPerg').hidden = !$('#ptPerg').textContent;
  $('#ptLeg').innerHTML = on.map(function (k) {
    var L = PT_CAMADAS[k], x = '<button class="pt-x" data-tirar="' + k + '" aria-label="Tirar ' + esc(L.n) + '" title="Tirar">×</button>';
    if (L.cortes) return '<div class="pt-li"><b>' + esc(L.n) + '</b> <small>' + esc(L.leg) + '</small>' + x + '</div>' + L.cores.map(function (c, i) { return '<span class="li"><i style="background:' + c + '"></i>' + (L.pal ? esc(L.pal[i]) + (L.soPal ? '' : ' <small>' + ptIntervalo(L, i) + '</small>') : ptIntervalo(L, i)) + '</span>'; }).join('');
    return '<div class="pt-li">' + (L.cores ? '' : '<i style="background:' + L.cor + '"></i>') + '<b>' + esc(L.n) + '</b>' + (L.dica ? ' <small>' + esc(L.dica) + '</small>' : '') + x + '</div>';
  }).join('');
  var f = {}; on.forEach(function (k) { var x = PT_CAMADAS[k]; (f[x.fonte] = f[x.fonte] || []).push(x.n); });
  $('#ptFonte').innerHTML = Object.keys(f).map(function (x) { return '<b>' + esc(f[x].join(', ')) + ':</b> ' + esc(x) + '.'; }).join(' ') + ' <b>Limites:</b> CAOP (DGT)' + (on.some(function (k) { return PT_CAMADAS[k].tipo === 'classes'; }) ? ' e OpenStreetMap' : '') + '.';
}
