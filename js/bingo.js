/* =====================================================================
   BINGO DE CONCEITOS: o site projeta a definição, os alunos marcam a palavra no cartão.
   As palavras vêm das definições do Caderno (blocos 'd' de caderno-dados.js).
   Cada cartão tem um número e sai sempre igual para o mesmo tema e tamanho:
   os cartões impressos servem outra vez e "Verificar" sabe o que está em cada um.
   BINGO_TEMAS: pre = início dos ids das partes do Caderno; mais = palavras extra;
   def = definição que substitui a do Caderno, quando esta não se percebe fora da página.
   ===================================================================== */
var BINGO_TEMAS = [
  { id: 'populacao', ano: 8, n: 'População', pre: ['pop-'], mais: [
    ['Envelhecimento da população', 'aumento da percentagem de idosos.'], ['Pirâmide jovem', 'gráfico de base larga, com muitas crianças.'],
    ['Pirâmide envelhecida', 'gráfico de base estreita, com poucas crianças e muitos idosos.'], ['Idosos', 'pessoas com 65 anos ou mais.']],
    def: { 'Taxa de crescimento natural': 'taxa de natalidade menos taxa de mortalidade.', 'Pirâmide etária': 'gráfico de barras com a população por idade e por sexo.' } },
  { id: 'migracoes', ano: 8, n: 'Migrações e culturas', pre: ['mob-', 'div-'] },
  { id: 'fixacao', ano: 8, n: 'Onde vivem as pessoas', pre: ['fix-'], mais: [
    ['Espaço rural', 'o campo: poucas casas, muita agricultura e pouca gente.'], ['Espaço urbano', 'a cidade: muitas casas, comércio, serviços e muita gente.'], ['Centro histórico', 'a parte mais antiga da cidade.']] },
  { id: 'primario', ano: 8, n: 'Agricultura, pesca e floresta', pre: ['min-', 'agr-', 'gado-', 'silv-', 'pes-'] },
  { id: 'industria', ano: 8, n: 'Recursos e indústria', pre: ['rec-', 'ind-'], mais: [
    ['Setor primário', 'retira produtos da natureza: agricultura, pesca, minas e floresta.'], ['Setor secundário', 'transforma matérias-primas em produtos, nas fábricas.'],
    ['Setor terciário', 'comércio e serviços.'], ['Mão de obra', 'os trabalhadores de uma fábrica.'], ['Recurso renovável', 'não se esgota ou volta a formar-se depressa. Exemplo: o vento.'], ['Recurso não renovável', 'demora milhões de anos a formar-se e pode acabar. Exemplo: o petróleo.']],
    def: { 'Indústria transformadora': 'fábricas que fazem produtos a partir de matérias-primas.' }, fora: ['Setor secundário'] },
  { id: 'comercio', ano: 8, n: 'Comércio, turismo e transportes', pre: ['ter-', 'com-', 'tur-', 'tra-', 'tel-'], fora: ['Rede de transportes'] },
  { id: 'terra', ano: 7, n: 'Paisagem e mapas', pre: ['ter-', 'map-'],
    def: { 'Escala numérica': 'escala escrita com números, como 1 : 100 000.', 'Paisagem natural': 'paisagem que as pessoas não mudaram, ou quase não mudaram.', 'Paisagem humanizada': 'paisagem que foi mudada pelas pessoas.', 'Paisagem multifuncional': 'paisagem que serve para várias atividades ao mesmo tempo.', 'Observação direta': 'estar no lugar e vê-lo com os nossos olhos.', 'Observação indireta': 'ver o lugar por fotografias, vídeos ou mapas.' } },
  { id: 'localizacao', ano: 7, n: 'Localização', pre: ['loc-'] },
  { id: 'clima', ano: 7, n: 'Clima e biomas', pre: ['cli-', 'bio-'] },
  { id: 'relevo', ano: 7, n: 'Relevo, rios e litoral', pre: ['rel-', 'rio-', 'lit-'],
    def: { 'Rio': 'curso de água doce que corre para o mar ou para um lago.', 'Arriba viva': 'costa alta e rochosa onde o mar ainda bate.', 'Arriba morta': 'costa alta e rochosa onde o mar já não chega.', 'Leito de estiagem': 'parte do leito que ainda tem água no verão.', 'Leito de inundação': 'terreno que o rio só ocupa quando há cheias.', 'Leito normal': 'terreno por onde o rio corre quase todo o ano.' } }
];
var BING = { tema: 'populacao', lado: 3, n: 30, ver: '', jogo: null };

function bingoPalavras(b) {
  if (b.lista) return b.lista;
  var l = [];
  CADERNO.forEach(function (t) {
    if ((t.ano || 8) !== b.ano) return;
    t.sub.forEach(function (s) { s.partes.forEach(function (p) {
      if (!b.pre.some(function (x) { return p.id.indexOf(x) === 0; })) return;
      p.b.forEach(function (x) { if (x[0] === 'd') l.push([x[1].replace(/\s*\([^)]*\)$/, ''), x[2]]); });
    }); });
  });
  l = l.concat(b.mais || []).filter(function (x, i, a) { return (b.fora || []).indexOf(x[0]) < 0 && a.findIndex(function (y) { return y[0] === x[0]; }) === i; });
  l.forEach(function (x) { if (b.def && b.def[x[0]]) x[1] = b.def[x[0]]; x[1] = x[1].replace(/\*\*/g, ''); x[1] = x[1].charAt(0).toUpperCase() + x[1].slice(1); });
  return (b.lista = l);
}
function bingoTema() { return BINGO_TEMAS.filter(function (b) { return b.id === BING.tema; })[0]; }
function bingoTemas() { return BINGO_TEMAS.filter(function (b) { return bingoPalavras(b).length >= 12; }); }
/* Números "ao acaso" que saem sempre iguais para a mesma semente. */
function bingoAcaso(txt) {
  var h = 2166136261, i; for (i = 0; i < txt.length; i++) h = Math.imul(h ^ txt.charCodeAt(i), 16777619);
  return function () { h = (h + 0x6D2B79F5) | 0; var t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
/* Os primeiros n cartões, todos com palavras diferentes entre si. */
function bingoCartoes(n) {
  var b = bingoTema(), nomes = bingoPalavras(b).map(function (x) { return x[0]; }).sort(), k = BING.lado * BING.lado, vistos = {}, l = [];
  for (var v = 0; l.length < n && v < 5000; v++) {
    var r = bingoAcaso(b.id + BING.lado + '-' + v), a = nomes.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    a = a.slice(0, k); var ch = a.slice().sort().join('|');
    if (!vistos[ch]) { vistos[ch] = 1; l.push(a); }
  }
  return l;
}
function bingoLinhas(c) {
  var L = BING.lado, r = [], i, j, d1 = [], d2 = [];
  for (i = 0; i < L; i++) { var h = [], v = []; for (j = 0; j < L; j++) { h.push(c[i * L + j]); v.push(c[j * L + i]); } r.push(h, v); d1.push(c[i * L + i]); d2.push(c[i * L + L - 1 - i]); }
  return r.concat([d1, d2]);
}
function bingoGrelha(c, sairam) {
  return '<div class="bin-g l' + BING.lado + '">' + c.map(function (p0) {
    /* Palavras muito compridas podem partir-se (Multi-culturalidade), para a letra não ficar minúscula. */
    var p = p0.replace(/\b(Multi|Inter|Tele|Radio)(?=\S{9})/i, '$1\u00ad').replace(/radioconcêntrica/, 'radio\u00adconcêntrica');
    var m = p.split(/[\s\u00ad-]/).reduce(function (a, x) { return Math.max(a, x.length); }, 0);
    return '<span class="' + (m > 14 ? 'xl' : m > 11 ? 'g' : '') + (sairam && sairam.indexOf(p0) >= 0 ? ' ok' : '') + '">' + esc(p) + '</span>';
  }).join('') + '</div>';
}

function renderBingo(app) {
  var temas = bingoTemas();
  if (!temas.some(function (b) { return b.id === BING.tema; })) BING.tema = temas[0].id;
  var b = bingoTema(), n = bingoPalavras(b).length;
  if (n < 19) BING.lado = 3;
  if (BING.ver === 'folha') return renderBingoFolha(app);
  if (BING.ver === 'jogo') return renderBingoJogo(app);
  var anos = temas.map(function (x) { return x.ano; }).filter(function (x, i, a) { return a.indexOf(x) === i; }), j = BING.jogo;
  app.innerHTML = '<div class="wrap sec bin"><div class="mapas-topo"><h1>Bingo de conceitos</h1></div>' +
    '<p class="imp-intro">Imprime os cartões e dá um a cada aluno. Depois projeta o jogo: aparece uma definição e os alunos marcam a palavra no cartão. Quem fizer uma linha grita bingo!</p>' +
    '<h2>1. Tema</h2>' + anos.map(function (a) { return '<div class="filtros">' + (anos.length > 1 ? '<b class="bin-ano">' + a + '.º ano</b>' : '') + temas.filter(function (x) { return x.ano === a; }).map(function (x) { return '<button class="chip' + (x.id === b.id ? ' on' : '') + '" data-bt="' + x.id + '">' + esc(x.n) + '</button>'; }).join('') + '</div>'; }).join('') +
    '<h2>2. Cartões</h2><div class="filtros">' + [[3, '9 palavras (mais fácil)'], [4, '16 palavras']].map(function (x) { return '<button class="chip' + (BING.lado === x[0] ? ' on' : '') + '" data-bl="' + x[0] + '"' + (x[0] === 4 && n < 19 ? ' disabled title="Este tema tem poucas palavras para cartões de 16"' : '') + '>' + x[1] + '</button>'; }).join('') +
    '<label class="bin-n">Quantos <select id="binN">' + [10, 14, 20, 24, 30].map(function (x) { return '<option' + (BING.n === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></label></div>' +
    '<div class="acoes bin-ac"><button class="btn o" id="binFolha">Ver e imprimir cartões</button><button class="btn p" id="binJogar">' + (j && j.i >= 0 ? 'Começar de novo' : 'Projetar o jogo') + '</button>' + favBt('bingo:' + b.id, 'Bingo: ' + b.n, true) + (j && j.i >= 0 && j.tema === b.id && j.lado === BING.lado ? '<button class="btn t" id="binCont">Continuar o jogo</button>' : '') + '</div>' +
    '<p class="fic-d">Os cartões têm número e saem sempre iguais: podes guardá-los e usá-los noutra turma.</p>' +
    '<details class="bin-lista"><summary>As ' + n + ' palavras deste tema</summary><dl>' + bingoPalavras(b).map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl></details></div>';
  $$('[data-bt]', app).forEach(function (e) { e.onclick = function () { BING.tema = e.dataset.bt; renderBingo(app); }; });
  $$('[data-bl]', app).forEach(function (e) { e.onclick = function () { BING.lado = +e.dataset.bl; renderBingo(app); }; });
  $('#binN').onchange = function () { BING.n = +this.value; };
  var ir = function (v) { BING.ver = v; renderBingo(app); window.scrollTo(0, 0); };
  $('#binFolha').onclick = function () { ir('folha'); };
  $('#binJogar').onclick = function () { BING.jogo = { tema: b.id, lado: BING.lado, ordem: baralhar(bingoPalavras(b).slice()), i: 0, vista: false }; ir('jogo'); };
  if ($('#binCont')) $('#binCont').onclick = function () { ir('jogo'); };
}

function renderBingoFolha(app) {
  var b = bingoTema(), c = bingoCartoes(BING.n), pp = BING.lado === 3 ? 4 : 2, fs = [];
  for (var i = 0; i < c.length; i += pp) fs.push('<div class="folha v bin-folha l' + BING.lado + '">' + c.slice(i, i + pp).map(function (x, k) {
    return '<section class="bin-c"><header><b>BINGO</b><span>' + esc(b.n) + '</span><b>N.º ' + (i + k + 1) + '</b></header>' + bingoGrelha(x) + '</section>';
  }).join('') + '</div>');
  app.innerHTML = '<div class="wrap sec imp-pag"><div class="imp-barra nao-imprimir"><button class="btn o s" id="binV">← Bingo</button><button class="btn p" id="binImp">Imprimir</button></div>' +
    '<p class="imp-dica nao-imprimir">' + c.length + ' cartões diferentes, em ' + fs.length + ' folhas A4 para cortar. A última folha é para ti: tem as palavras e as definições.</p>' + fs.join('') +
    '<div class="folha v bin-prof"><div class="folha-topo"><h2>Bingo: ' + esc(b.n) + ' (folha do professor)</h2></div><p>Lê a definição, sem dizer a palavra. Risca as que já leste.</p><ol>' + bingoPalavras(b).map(function (x) { return '<li><b>' + esc(x[0]) + ':</b> ' + esc(x[1]) + '</li>'; }).join('') + '</ol></div></div>';
  var pg = $('#pgImp'); if (!pg) { pg = document.createElement('style'); pg.id = 'pgImp'; document.head.appendChild(pg); }
  pg.textContent = '@page{size:A4 portrait;margin:10mm}';
  $('#binV').onclick = function () { BING.ver = ''; renderBingo(app); };
  $('#binImp').onclick = function () { window.print(); };
}

function renderBingoJogo(app) {
  if (!$('#binPag')) app.innerHTML = '<div class="bin-pag" id="binPag"></div>';
  var j = BING.jogo, p = j.ordem[j.i], fim = j.i >= j.ordem.length - 1, el = $('#binPag');
  /* A palavra que está no ecrã só conta como saída depois de mostrada. */
  var saidas = j.ordem.slice(0, j.i + (j.vista ? 1 : 0)).map(function (x) { return x[0]; });
  el.innerHTML = '<div class="wrap"><div class="cad-barra"><button class="btn o" id="binV">Sair</button><span class="onde">Bingo: ' + esc(bingoTema().n) + ' · definição ' + (j.i + 1) + ' de ' + j.ordem.length + '</span><button class="btn" id="binVer">Verificar cartão</button><button class="btn t" id="binEcra">' + (document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro') + '</button></div>' +
    '<div class="bin-def"><p>' + esc(p[1]) + '</p><strong class="' + (j.vista ? '' : 'oculta') + '" aria-live="polite">' + (j.vista ? esc(p[0]) : '?') + '</strong>' +
    '<div class="acoes"><button class="btn o" id="binA"' + (j.i ? '' : ' disabled') + '>← Anterior</button>' + (j.vista ? '<button class="btn p" id="binS"' + (fim ? ' disabled' : '') + '>' + (fim ? 'Já saíram todas' : 'Definição seguinte →') + '</button>' : '<button class="btn p" id="binS">Mostrar a palavra</button>') + '</div></div>' +
    '<div class="bin-saidas"><h2>Já saíram</h2><p>' + (saidas.length ? saidas.map(function (x) { return '<span class="etq">' + esc(x) + '</span>'; }).join('') : 'Ainda nenhuma.') + '</p></div></div><div class="bin-verif" id="binVerif" hidden></div>';
  $('#binV').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); BING.ver = ''; renderBingo(app); };
  $('#binA').onclick = function () { bingoAndar(-1); };
  $('#binS').onclick = function () { bingoAndar(1); };
  $('#binEcra').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(function () {}); };
  $('#binVer').onclick = function () { bingoVerificar(saidas, ''); };
}
function bingoAndar(d) {
  var j = BING.jogo;
  if (d > 0 && !j.vista) j.vista = true;
  else if (d > 0 && j.i < j.ordem.length - 1) { j.i++; j.vista = false; }
  else if (d < 0 && j.i > 0) { j.i--; j.vista = true; }
  else return;
  renderBingoJogo($('#app'));
}
function bingoVerificar(saidas, num) {
  var v = $('#binVerif'), cs = bingoCartoes(30), c = cs[num - 1], h = '';
  if (c) {
    var linha = bingoLinhas(c).some(function (l) { return l.every(function (x) { return saidas.indexOf(x) >= 0; }); }), cheio = c.every(function (x) { return saidas.indexOf(x) >= 0; });
    h = '<p class="bin-res ' + (linha ? 'sim' : '') + '">' + (cheio ? 'Bingo! Cartão cheio.' : linha ? 'Bingo! Tem uma linha.' : 'Ainda não tem nenhuma linha.') + '</p>' + bingoGrelha(c, saidas) + '<p class="fic-d">A verde estão as palavras que já saíram.</p>';
  } else if (num) h = '<p class="bin-res">Não há esse número. Os cartões vão de 1 a ' + cs.length + '.</p>';
  v.hidden = false;
  v.innerHTML = '<div class="cx"><form id="binF"><label>Número do cartão <input id="binNum" type="number" min="1" max="30" inputmode="numeric" value="' + esc(String(num)) + '"></label><button class="btn p">Verificar</button><button type="button" class="btn o" id="binX">Fechar</button></form>' + h + '</div>';
  $('#binF').onsubmit = function (e) { e.preventDefault(); bingoVerificar(saidas, +$('#binNum').value); };
  $('#binX').onclick = function () { v.hidden = true; v.innerHTML = ''; };
  if (!c) $('#binNum').focus();
}
document.addEventListener('keydown', function (e) {
  if (!$('#binPag') || S || !$('#modal').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!$('#binVerif').hidden) { if (e.key === 'Escape') $('#binX').click(); return; }
  if (e.target.tagName === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); bingoAndar(1); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); bingoAndar(-1); }
  else if (e.key === 'f' || e.key === 'F') $('#binEcra').click();
});
document.addEventListener('fullscreenchange', function () { if ($('#binEcra')) $('#binEcra').textContent = document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro'; });
