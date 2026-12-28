/* =====================================================================
   CADERNO LIGADO: o que o botão "Recursos" mostra em cada parte do Caderno.
   A chave é o id da parte ou o início do id ('pes-' serve para todas as partes da pesca).
   Vale a chave da parte; o que lá faltar vem da chave geral.
     quiz: ids de quizzes          mapa: camadas da página "Mapas"
     lugares: temas de "Lugares"   fichas: ids das fichas de aula
     murdoku: ids dos casos        imprimir: ids dos mapas para imprimir
     bingo: tema do bingo          ver: sítios para abrir no Google Maps e no Google Earth
   ===================================================================== */
var CAD_LIGA = {
  'pop-': { quiz: ['z01', 'z09'], mapa: ['natalidade', 'mortalidade'], murdoku: ['populacao'], bingo: 'populacao' },
  'pop-evolucao': { quiz: ['z01'], mapa: ['densidade'] },
  'pop-demografia': { quiz: ['z01'] },
  'pop-natural': { quiz: ['z01'] },
  'pop-taxas': { quiz: ['z01'] },
  'pop-natalidade': { quiz: ['z01'], mapa: ['natalidade', 'fecundidade'] },
  'pop-mortalidade': { quiz: ['z01'], mapa: ['mortalidade', 'mort_infantil', 'esperanca'] },
  'pop-etaria': { quiz: ['z09'], mapa: ['esperanca'] },
  'pop-piramides': { quiz: ['z09'], mapa: ['natalidade'] },
  'pop-politicas': { quiz: ['z01'], mapa: ['fecundidade'] },
  'pop-portugal': { quiz: ['z01', 'z09'], imprimir: ['portugal-distritos'] },
  'mob-': { quiz: ['z07'], mapa: ['continentes', 'idh'], imprimir: ['mundo-paises'], bingo: 'migracoes' },
  'mob-tipos': { fichas: ['familia-que-mudou'] },
  'mob-fluxos': { ver: ['Lampedusa, Itália', 'Estreito de Gibraltar'] },
  'mob-portugal': { imprimir: ['europa', 'portugal-distritos'] },
  'div-': { mapa: ['continentes'], fichas: ['volta-ao-mundo'], imprimir: ['mundo-paises'], bingo: 'migracoes', ver: ['Martim Moniz, Lisboa'] },
  'fix-': { quiz: ['z11'], bingo: 'fixacao' },
  'fix-distribuicao': { quiz: ['z07'], mapa: ['densidade'], murdoku: ['distribuicao'], imprimir: ['mundo-paises'], ver: ['Tóquio, Japão', 'Deserto do Saara'] },
  'fix-repulsivas': { quiz: ['z07'], mapa: ['densidade'], murdoku: ['distribuicao'], lugares: ['mundo'], ver: ['Deserto do Saara', 'Himalaias', 'Gronelândia'] },
  'fix-atrativas': { quiz: ['z07'], mapa: ['densidade'], murdoku: ['distribuicao'], ver: ['Delta do Nilo, Egito', 'Bangladesh', 'Nova Iorque'] },
  'fix-portugal': { quiz: ['z22'], imprimir: ['portugal-distritos'], ver: ['Porto, Portugal', 'Mértola, Portugal'] },
  'fix-rural-urbano': { quiz: ['z02', 'z17'], ver: ['Monsaraz, Portugal', 'Avenida da Liberdade, Lisboa'], fichas: ['familia-que-mudou', 'exercicios-cidades', 'intruso-8'] },
  'fix-urbanizacao': { quiz: ['z18', 'z06'], mapa: ['urbana'], murdoku: ['cidade'], ver: ['Tóquio, Japão', 'Lagos, Nigéria'], fichas: ['grandes-cidades', 'familia-que-mudou', 'exercicios-cidades'] },
  'fix-aml': { quiz: ['z03', 'z19'], imprimir: ['aml-concelhos', 'lisboa-freguesias'], ver: ['Amadora, Portugal', 'Almada, Portugal'], fichas: ['familia-que-mudou', 'exercicios-cidades'] },
  'fix-plantas': { quiz: ['z20', 'z04', 'z31'], lugares: ['plantas'], fichas: ['constroi-a-tua-cidade', 'exercicios-cidades'], ver: ['Alfama, Lisboa', 'Baixa, Lisboa', 'Kremlin, Moscovo'] },
  'fix-funcoes': { quiz: ['z20', 'z04', 'z31'], lugares: ['funcoes', 'mudancas'], fichas: ['constroi-a-tua-cidade', 'exercicios-cidades'], murdoku: ['funcoes'], ver: ['Assembleia da República, Lisboa', 'LX Factory, Lisboa'] },
  'fix-problemas': { quiz: ['z05', 'z21'], fichas: ['detetives-do-bairro', 'exercicios-cidades', 'intruso-8'], ver: ['Kibera, Nairobi', 'Dharavi, Bombaim'] },
  'fix-solucoes': { quiz: ['z21', 'z05'], fichas: ['detetives-do-bairro', 'exercicios-cidades'], lugares: ['mudancas'] },
  'rec-': { quiz: ['z34'], bingo: 'industria', fichas: ['energia-para-uma-ilha', 'exercicios-recursos-setores'] },
  'rec-naturais': { mapa: ['renovavel'] },
  'rec-setores': { quiz: ['z10'], mapa: ['setor1', 'setor2', 'setor3'], fichas: ['viagem-da-camisola', 'exercicios-recursos-setores'] },
  'rec-ativa': { quiz: ['z10'], mapa: ['desemprego'], fichas: ['viagem-da-camisola', 'exercicios-recursos-setores'] },
  'min-': { quiz: ['z34'], bingo: 'primario', ver: ['Pedreiras de mármore, Vila Viçosa', 'Mina de Neves-Corvo', 'Bingham Canyon Mine'], fichas: ['palavras-cruzadas-economia', 'exercicios-recursos-setores'] },
  'min-petroleo': { mapa: ['renovavel'], ver: ['Barragem do Alqueva', 'Central Solar da Amareleja'], fichas: ['energia-para-uma-ilha', 'exercicios-recursos-setores'] },
  'agr-': { quiz: ['z35'], bingo: 'primario', ver: ['El Ejido, Espanha', 'Alcácer do Sal, Portugal'], fichas: ['palavras-cruzadas-economia', 'exercicios-agricultura-pesca'] },
  'agr-mundo': { quiz: ['z35', 'z43'], mapa: ['setor1'], imprimir: ['mundo-paises'], ver: ['El Ejido, Espanha', 'Garden City, Kansas'] },
  'agr-portugal': { quiz: ['z35', 'z43'], fichas: ['portugal-a-mesa', 'palavras-cruzadas-economia', 'exercicios-agricultura-pesca'], imprimir: ['portugal-distritos'], ver: ['Pinhão, Portugal', 'Alcácer do Sal, Portugal', 'Beja, Portugal'] },
  'agr-fatores': { fichas: ['portugal-a-mesa', 'exercicios-agricultura-pesca'] },
  'gado-': { quiz: ['z36'], bingo: 'primario', ver: ['Ilha Terceira, Açores'], fichas: ['palavras-cruzadas-economia', 'exercicios-agricultura-pesca'] },
  'silv-': { quiz: ['z36'], bingo: 'primario', ver: ['Ariquemes, Brasil', 'Coruche, Portugal'], fichas: ['palavras-cruzadas-economia', 'exercicios-agricultura-pesca'] },
  'pes-': { quiz: ['z37'], fichas: ['ultimo-peixe', 'palavras-cruzadas-economia', 'exercicios-agricultura-pesca'], bingo: 'primario', ver: ['Porto de pesca de Peniche', 'Porto de Sesimbra'] },
  'pes-mundo': { imprimir: ['mundo-paises'] },
  'ind-': { quiz: ['z38'], fichas: ['onde-pomos-a-fabrica', 'palavras-cruzadas-economia', 'exercicios-industria-comercio'], bingo: 'industria', ver: ['Volkswagen Autoeuropa, Palmela', 'Sines, Portugal'] },
  'ind-transformadora': { fichas: ['viagem-da-camisola', 'exercicios-industria-comercio'] },
  'ind-mundo': { quiz: ['z38', 'z43'], mapa: ['setor2', 'idh'], imprimir: ['mundo-paises'], ver: ['Shenzhen, China'] },
  'ind-portugal': { imprimir: ['portugal-distritos'] },
  'ter-setor': { quiz: ['z10', 'z39'], mapa: ['setor3'], bingo: 'comercio' },
  'com-': { quiz: ['z39'], bingo: 'comercio', ver: ['Porto de Sines', 'Porto de Roterdão'], fichas: ['palavras-cruzadas-economia', 'exercicios-industria-comercio'] },
  'com-balanca': { mapa: ['comercio'] },
  'tur-': { quiz: ['z39'], bingo: 'comercio', ver: ['Albufeira, Portugal', 'Benidorm, Espanha', 'Veneza, Itália'], fichas: ['agencia-de-viagens', 'palavras-cruzadas-economia', 'exercicios-turismo-transportes'] },
  'tra-': { quiz: ['z40'], fichas: ['apanha-o-metro', 'palavras-cruzadas-economia', 'exercicios-turismo-transportes'], bingo: 'comercio', ver: ['Aeroporto de Lisboa', 'Porto de Roterdão', 'Canal do Panamá'] },
  'tel-': { quiz: ['z40'], mapa: ['internet'], bingo: 'comercio' },
  /* 7.º ano ('ter-' é a Terra; a parte 'ter-setor' do 8.º tem a sua linha, acima) */
  'ter-': { quiz: ['z23'], bingo: 'terra' },
  'ter-paisagem': { lugares: ['mundo'], ver: ['Monsaraz, Portugal', 'Serra da Estrela, Portugal'] },
  'ter-tipos': { lugares: ['mundo'], ver: ['Serra da Estrela, Portugal', 'Parque das Nações, Lisboa'] },
  'ter-mudanca': { lugares: ['mudancas'], ver: ['Parque das Nações, Lisboa', 'LX Factory, Lisboa'] },
  'map-': { quiz: ['z24'], bingo: 'terra' },
  'map-elementos': { fichas: ['bases-ler-um-mapa', 'intruso-7'] },
  'map-escala': { quiz: ['z13'], fichas: ['bases-ler-um-mapa'] },
  'map-calculo': { quiz: ['z13'], fichas: ['bases-ler-um-mapa'] },
  'map-escolher': { quiz: ['z13'], imprimir: ['mundo-paises', 'lisboa-freguesias'] },
  'map-tipos': { mapa: ['densidade'], fichas: ['bases-ler-um-mapa'], imprimir: ['portugal-distritos'] },
  'loc-': { quiz: ['z16'], bingo: 'localizacao' },
  'loc-rosa': { quiz: ['z14'], fichas: ['bases-rosa-dos-ventos', 'cofre-secreto', 'desenha-a-ilha', 'exercicios-localizacao'] },
  'loc-relativa': { quiz: ['z14'], fichas: ['bases-rosa-dos-ventos', 'cofre-secreto', 'desenha-a-ilha', 'exercicios-localizacao'], imprimir: ['peninsula-iberica'] },
  'loc-linhas': { quiz: ['z15'], mapa: ['linhas'], fichas: ['bases-linhas-da-terra', 'caca-ao-tesouro', 'exercicios-localizacao'] },
  'loc-latitude': { quiz: ['z15'], mapa: ['linhas'], fichas: ['bases-linhas-da-terra', 'caca-ao-tesouro', 'batalha-naval', 'exercicios-localizacao'] },
  'loc-absoluta': { quiz: ['z15'], mapa: ['linhas'], fichas: ['bases-linhas-da-terra', 'caca-ao-tesouro', 'batalha-naval', 'exercicios-localizacao'] },
  'loc-continentes': { mapa: ['continentes'], fichas: ['bases-continentes', 'volta-ao-mundo', 'exercicios-localizacao', 'intruso-7'], imprimir: ['mundo-continentes'] },
  'loc-conhecer': { quiz: ['z12'], mapa: ['continentes'], fichas: ['bases-paises-do-mundo', 'bases-europa', 'volta-ao-mundo', 'exercicios-localizacao'], imprimir: ['mundo-paises', 'europa'] },
  'loc-territorio': { quiz: ['z22'], fichas: ['bases-portugal'], imprimir: ['portugal-distritos', 'lisboa-freguesias'] },
  'loc-ue': { quiz: ['z12'], fichas: ['bases-europa'], imprimir: ['europa'], ver: ['Parlamento Europeu, Estrasburgo'] },
  'loc-adesao': { quiz: ['z12'], imprimir: ['europa'] },
  'cli-': { quiz: ['z25'], bingo: 'clima', fichas: ['grafico-do-clima', 'palavras-cruzadas-meio-natural', 'exercicios-clima'] },
  'cli-zonas': { quiz: ['z26'], mapa: ['zonas', 'biomas'], lugares: ['mundo'], imprimir: ['mundo-continentes'], fichas: ['puzzle-dos-biomas', 'palavras-cruzadas-meio-natural', 'exercicios-clima'] },
  'bio-': { quiz: ['z26'], mapa: ['biomas'], lugares: ['mundo'], imprimir: ['mundo-continentes'], bingo: 'clima', fichas: ['puzzle-dos-biomas', 'palavras-cruzadas-meio-natural', 'exercicios-clima'] },
  'bio-quentes': { ver: ['Floresta da Amazónia', 'Serengeti, Tanzânia', 'Deserto do Saara'] },
  'bio-frios': { ver: ['Gronelândia', 'Sibéria'] },
  'bio-destruicao': { ver: ['Ariquemes, Brasil'] },
  'rel-': { quiz: ['z27'], fichas: ['desenha-a-ilha', 'perfil-da-serra', 'palavras-cruzadas-meio-natural', 'exercicios-relevo'], bingo: 'relevo', ver: ['Serra da Estrela, Portugal'] },
  'rel-representacao': { mapa: ['relevo'] },
  'rel-mundo': { mapa: ['relevo'], imprimir: ['mundo-continentes'], ver: ['Himalaias', 'Cordilheira dos Andes'] },
  'rio-': { quiz: ['z28'], bingo: 'relevo', ver: ['Rio Tejo, Santarém', 'Rio Douro, Pinhão'], fichas: ['viagem-do-rio', 'palavras-cruzadas-meio-natural', 'exercicios-rios'] },
  'rio-mundo': { mapa: ['relevo'], imprimir: ['mundo-continentes'], ver: ['Rio Amazonas, Manaus', 'Rio Nilo, Luxor'] },
  'rio-foz': { ver: ['Delta do Nilo, Egito', 'Estuário do Tejo'] },
  'rio-barragens': { ver: ['Barragem do Alqueva', 'Barragem de Castelo do Bode'] },
  'lit-': { quiz: ['z29'], fichas: ['desenha-a-ilha', 'palavras-cruzadas-meio-natural', 'exercicios-litoral'], bingo: 'relevo', ver: ['Cabo da Roca, Portugal', 'Ria Formosa, Faro'] },
  'lit-gestao': { ver: ['Costa da Caparica, Portugal', 'Praia de Ofir, Portugal'] },
  'lit-avanco': { ver: ['Costa da Caparica, Portugal', 'Furadouro, Ovar'] }
};
var MAPS_URL = 'https://www.google.com/maps', EARTH_URL = 'https://earth.google.com/web/';
function urlMaps(q) { return MAPS_URL + '/search/?api=1&query=' + encodeURIComponent(q); }
function urlEarth(q) { return EARTH_URL + 'search/' + encodeURIComponent(q); }

/* Quiz "Qual é o intruso?" de cada tema; junta-se aos quizzes da parte. */
var CAD_INTRUSO = { pop: 'z44', mob: 'z44', div: 'z44', fix: 'z45', rec: 'z46', min: 'z46', agr: 'z46', gado: 'z46', silv: 'z46', pes: 'z46', ind: 'z47', ter: 'z48', com: 'z47', tur: 'z47', tra: 'z47', tel: 'z47', map: 'z48', loc: 'z49', cli: 'z50', bio: 'z50', rel: 'z51', rio: 'z51', lit: 'z51', 'ter-setor': 'z47' };
function cadRecursos(id) {
  var geral = CAD_LIGA[id.slice(0, id.indexOf('-') + 1)] || {}, parte = CAD_LIGA[id] || {}, r = {}, k;
  for (k in geral) r[k] = geral[k];
  for (k in parte) r[k] = parte[k];
  r.quiz = (r.quiz || []).concat(CAD_INTRUSO[id] || CAD_INTRUSO[id.split('-')[0]] || []);
  return r;
}
/* O painel: cada botão leva dados (data-rec = tipo, data-v = id) que cadAbrirRecurso trata. */
function cadPainel(id) {
  var r = cadRecursos(id), g = [], bt = function (tipo, v, t) { return '<button class="btn" data-rec="' + tipo + '" data-v="' + v + '">' + esc(t) + '</button>'; };
  var junta = function (t, l) { l = l.filter(Boolean); if (l.length) g.push('<section><h3>' + t + '</h3><div>' + l.join('') + '</div></section>'); };
  junta('🎬 Vídeos do manual (com a tua conta da Escola Virtual)', videosDaParte(id).map(function (v) { return '<span class="fav-v"><a class="btn" href="' + urlVideoManual(v[0]) + '" target="_blank" rel="noopener">' + esc(v[1]) + '</a>' + favBt('manual:' + v[0], v[1]) + '</span>'; }));
  junta('🎯 Quizzes', (r.quiz || []).map(function (q) { var z = getQuiz(q); return z && perguntasDoQuiz(z).length ? bt('quiz', q, z.titulo) : ''; }));
  junta('🌍 Mapas e fotografias', (r.mapa || []).map(function (m) { return bt('mapa', m, nomeCamada(m)); })
    .concat((r.lugares || []).map(function (l) { return bt('lugares', l, TEMAS_LUGARES.filter(function (x) { return x.id === l; })[0].n); })));
  var temB = r.bingo && bingoTemas().some(function (b) { return b.id === r.bingo; });
  junta('📝 Fichas e jogos', (r.fichas || []).map(function (f) { var x = FICHAS.filter(function (y) { return y.id === f; })[0]; return x ? '<a class="btn" href="fichas/' + f + '.pdf" target="_blank" rel="noopener">' + esc(x.t) + '</a>' : ''; })
    .concat((r.murdoku || []).map(function (m) { var x = MURDOKU.filter(function (y) { return y.id === m; })[0]; return x ? bt('murdoku', m, 'Murdoku: ' + x.t) : ''; }), temB ? bt('bingo', r.bingo, 'Bingo de conceitos') : '')
    .concat(arrDoCaderno(id).map(function (j) { var n = arrNivelDaParte(j, id); return bt('arrastar', j.id + n, 'Jogo: ' + j.t + (n ? ' ' + j.niveis[n.slice(1) - 1].n : '')); }))
    .concat(ladoDoCaderno(id).map(function (f) { return bt('arrastar', 'lado/' + f.id, 'Debate: ' + f.f); }))
    .concat(desDoCaderno(id).map(function (d) { return bt('desafios', d.id, 'Desafio: ' + desNivel(d)); })));
  junta('🖨️ Para imprimir', [bt('espacos', id, 'Esta parte com espaços')].concat((r.imprimir || []).map(function (m) { return bt('imprimir', m, IMPRIMIR.filter(function (x) { return x.id === m; })[0].t); })));
  g.push('<section><h3>🛰️ Ver no Google</h3><ul class="cad-ver">' + (r.ver || []).map(function (q) {
    return '<li><span>' + esc(q) + '</span><a class="btn s" href="' + urlMaps(q) + '" target="_blank" rel="noopener">Maps</a><a class="btn s" href="' + urlEarth(q) + '" target="_blank" rel="noopener">Earth</a></li>';
  }).join('') + '<li><span>' + ((r.ver || []).length ? 'Outro sítio' : 'Procurar um sítio') + '</span><a class="btn s" href="' + MAPS_URL + '" target="_blank" rel="noopener">Maps</a><a class="btn s" href="' + EARTH_URL + '" target="_blank" rel="noopener">Earth</a></li></ul></section>');
  return '<div class="cad-rec-topo"><b>Recursos deste tema</b><button class="btn o s" id="cadRecX">Fechar</button></div>' + g.join('');
}
function cadAbrirRecurso(tipo, v) {
  /* A janela "Projetar" fica fora do Caderno: em ecrã inteiro não se via. */
  var sai = document.fullscreenElement ? document.exitFullscreen().catch(function () {}) : Promise.resolve();
  sai.then(function () {
    if (tipo === 'quiz') { cadMostrarRecursos(false); prepararSessao(v); return; }
    if (tipo === 'mapa') { MAPAS.a = v; MAPAS.comparar = false; }
    if (tipo === 'lugares') { LUG.tema = v; LUG.esconder = false; LUG.ordem = null; }
    if (tipo === 'imprimir') { IMP.sel = v; IMP.nomes = false; }
    if (tipo === 'bingo') { BING.tema = v; BING.ver = ''; }
    if (tipo === 'espacos') { ESP.ids = [v]; ESP.ver = true; ESP.sol = false; }
    if (tipo === 'murdoku') { MUR.sel = v; MUR.sol = false; }
    CAD.voltar = CAD.atual;
    location.hash = { mapa: '#mapas', lugares: '#lugares', imprimir: '#imprimir', bingo: '#bingo', espacos: '#espacos', murdoku: '#fichas', arrastar: '#arrastar/' + v, desafios: '#desafios/' + v }[tipo];
  });
}
function cadMostrarRecursos(sim) {
  var p = $('#cadRec'), b = $('#cadRecB'); if (!p) return;
  p.hidden = !sim; b.setAttribute('aria-expanded', String(sim));
  if (!sim) return;
  p.innerHTML = cadPainel(CAD.atual);
  $('#cadRecX').onclick = function () { cadMostrarRecursos(false); b.focus(); };
  $$('[data-rec]', p).forEach(function (x) { x.onclick = function () { cadAbrirRecurso(x.dataset.rec, x.dataset.v); }; });
}
function cadLigarRecursos() { $('#cadRecB').onclick = function () { cadMostrarRecursos($('#cadRec').hidden); }; }
/* "Voltar ao caderno": aparece nas páginas abertas a partir do botão Recursos. Nas abertas a partir dos Favoritos, volta a eles. */
function cadChip(r) {
  var a = $('#cadVoltar');
  if (['mapas', 'lugares', 'imprimir', 'bingo', 'espacos', 'fichas', 'arrastar', 'desafios'].indexOf(r) < 0) CAD.voltar = '';
  var v = CAD.voltar || (FAV.voltar && r !== 'caderno') ? sairPara('') : null;
  if (!v) { if (a) a.remove(); return; }
  if (!a) { a = document.createElement('a'); a.id = 'cadVoltar'; a.className = 'btn t nao-imprimir'; document.body.appendChild(a); }
  a.href = v.h; a.textContent = '← ' + v.t;
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#cadRec') && !$('#cadRec').hidden) cadMostrarRecursos(false); });
