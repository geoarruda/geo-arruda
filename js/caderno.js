/* =====================================================================
   CADERNO: apontamentos para os alunos passarem (conteúdo em caderno-dados.js).
     #caderno          índice, pela ordem do manual
     #caderno/<id>     uma parte, com a letra ajustada ao ecrã
     #caderno/tudo     o documento seguido, para ler ou imprimir
   ===================================================================== */
var CAD = { chave: 'geofarruda-caderno', ultima: '' };
try { CAD.ultima = localStorage.getItem(CAD.chave) || ''; } catch (e) { /* sem armazenamento */ }

/* Figuras de traço simples, para os alunos conseguirem copiar. */
var CAD_FIG = (function () {
  var svg = function (w, h, alt, c) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + alt + '"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round">' + c[0] + '</g>' + c[1] + '</svg>'; };
  var txt = function (x, y, t) { return '<text x="' + x + '" y="' + y + '">' + t + '</text>'; };
  var piramide = function (cx, larg) {
    return larg.map(function (l, i) { var y = 122 - i * 17; return '<path d="M' + (cx - l) + ' ' + y + 'h' + 2 * l + 'v-17h' + -2 * l + 'z"/>'; }).join('') + '<path d="M' + cx + ' 122V' + (122 - larg.length * 17) + '"/>';
  };
  var rede = { A: [40, 95], B: [165, 45], C: [165, 135], D: [300, 45], E: [300, 135] };
  return {
    piramides: svg(480, 155, 'Pirâmide jovem, de base larga, e pirâmide envelhecida, de base estreita',
      [piramide(120, [100, 80, 60, 42, 26, 13, 5]) + piramide(360, [40, 46, 56, 66, 64, 52, 34]), txt(120, 148, 'Jovem') + txt(360, 148, 'Envelhecida')]),
    plantas: svg(480, 155, 'Planta irregular, planta ortogonal e planta radioconcêntrica', [
      '<path d="M15 45Q45 25 60 55T125 40M25 105Q50 75 75 95T130 85M40 15Q30 50 55 70T50 122M95 12Q110 40 90 60T105 122"/>' +
      '<path d="M185 30h110M185 65h110M185 100h110M200 12v108M240 12v108M280 12v108"/>' +
      '<circle cx="405" cy="66" r="20"/><circle cx="405" cy="66" r="50"/><path d="M405 8v116M347 66h116M364 25l82 82M446 25l-82 82"/>',
      txt(72, 148, 'Irregular') + txt(240, 148, 'Ortogonal') + txt(402, 148, 'Radioconcêntrica')]),
    campos: svg(480, 130, 'Monocultura, um campo com uma só cultura, e policultura, um campo com várias culturas', [
      '<rect x="20" y="8" width="200" height="90"/><path d="M45 8v90M70 8v90M95 8v90M120 8v90M145 8v90M170 8v90M195 8v90"/>' +
      '<rect x="260" y="8" width="200" height="90"/><path d="M330 8v90M400 8v90M260 53h200M277 8v45M295 8v45M313 8v45M400 68h60M400 83h60"/>' +
      '<g stroke-width="2"><circle cx="350" cy="24" r="5"/><circle cx="380" cy="24" r="5"/><circle cx="350" cy="41" r="5"/><circle cx="380" cy="41" r="5"/><path d="M415 22l8 8m0-8l-8 8M438 32l8 8m0-8l-8 8M260 98l70-45M330 98l70-45"/></g>',
      txt(120, 122, 'Monocultura') + txt(360, 122, 'Policultura')]),
    rede: svg(480, 175, 'Rede com cinco lugares. B está ligado a A, C, D e E. C está ligado a A e B.', [
      ['AB', 'BC', 'BD', 'BE', 'AC'].map(function (l) { return '<path d="M' + rede[l[0]] + 'L' + rede[l[1]] + '"/>'; }).join('') +
      Object.keys(rede).map(function (k) { return '<circle cx="' + rede[k][0] + '" cy="' + rede[k][1] + '" r="18" style="fill:var(--bg)"/>'; }).join(''),
      Object.keys(rede).map(function (k) { return txt(rede[k][0], rede[k][1] + 6, k); }).join('')])
  };
})();

function cadTexto(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
function cadBloco(b) {
  var x = cadTexto;
  if (b[0] === 'd') return '<p><dfn>' + x(b[1]) + ':</dfn> ' + x(b[2]) + '</p>';
  if (b[0] === 'l') return '<div><h3>' + x(b[1]) + '</h3><ul>' + b[2].map(function (i) { return '<li>' + x(i) + '</li>'; }).join('') + '</ul></div>';
  if (b[0] === 'f') return '<p class="cad-f">' + x(b[1]) + '</p>';
  if (b[0] === 'e') return '<p class="cad-ex"><b>Exemplo:</b> ' + x(b[1]) + '</p>';
  if (b[0] === 'g') return '<div class="cad-fig">' + CAD_FIG[b[1]] + '</div>';
  if (b[0] === 'q') return '<table><thead><tr>' + b[1].map(function (c) { return '<th>' + x(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + b[2].map(function (l) { return '<tr>' + l.map(function (c) { return '<td>' + x(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
  return '<p>' + x(b[1]) + '</p>';
}
function cadFolha(p) { return '<h2 class="cad-tit">' + cadTexto(p.t) + '</h2>' + p.b.map(cadBloco).join(''); }
function cadPartes() {
  var l = [];
  CADERNO.forEach(function (t) { t.sub.forEach(function (s) { s.partes.forEach(function (p) { l.push({ p: p, s: s, t: t }); }); }); });
  return l;
}
function cadPag(p) { return (/[–e]/.test(p.p) ? 'pp. ' : 'p. ') + p.p; }

function renderCaderno(app, id) {
  if (id === 'tudo') return renderCadTudo(app);
  var l = cadPartes(), i = l.findIndex(function (x) { return x.p.id === id; });
  if (i >= 0) return renderCadParte(app, l, i);
  app.innerHTML = '<div class="wrap sec cad-ind"><div class="mapas-topo"><h1>Apontamentos de caderno</h1><a class="btn o" href="#caderno/tudo">Ver tudo seguido</a></div>' +
    '<p class="imp-intro">8.º ano, pela ordem do manual. Clica numa parte para a projetar e a turma passar para o caderno. Com as setas ← e → segues para as partes seguintes.</p>' +
    '<div class="cad-temas">' + CADERNO.map(function (t) {
      return '<section><h2><small>' + t.tema + '</small>' + esc(t.nome) + '</h2>' + t.sub.map(function (s) {
        var ult = s.partes.some(function (p) { return p.id === CAD.ultima; });
        return '<details class="cad-sub"' + (ult ? ' open' : '') + '><summary>' + s.n + '. ' + esc(s.nome) + '</summary><ul class="cad-lista">' + s.partes.map(function (p) {
          return '<li><a href="#caderno/' + p.id + '" class="' + (p.id === CAD.ultima ? 'ult' : '') + '"><span>' + esc(p.t) + '</span>' + (p.id === CAD.ultima ? '<span class="pg">última aberta</span>' : '') + '<span class="pg">' + cadPag(p) + '</span></a></li>';
        }).join('') + '</ul></details>';
      }).join('') + '</section>';
    }).join('') + '</div></div>';
}

function renderCadParte(app, l, i) {
  var x = l[i], seta = function (y, t, n) { return y ? '<a class="btn" href="#caderno/' + y.p.id + '" title="' + esc(y.p.t) + '" aria-label="' + n + ': ' + esc(y.p.t) + '">' + t + '</a>' : '<button class="btn" disabled aria-label="' + n + '">' + t + '</button>'; };
  var cheio = document.fullscreenElement && document.fullscreenElement.id === 'cadPag';
  CAD.ultima = x.p.id;
  try { localStorage.setItem(CAD.chave, CAD.ultima); } catch (e) { /* sem armazenamento */ }
  var dentro = '<div class="wrap"><div class="cad-barra"><a class="btn o" href="#caderno">Índice</a><span class="onde">' + x.s.n + '. ' + esc(x.s.nome) + ' · ' + cadPag(x.p) + '</span>' +
    seta(l[i - 1], '←', 'Parte anterior') + seta(l[i + 1], '→', 'Parte seguinte') + '<button class="btn p" id="cadRecB" aria-expanded="false" aria-controls="cadRec">Recursos</button><button class="btn t" id="cadEcra">Ecrã inteiro</button><div class="cad-rec" id="cadRec" hidden></div></div><article class="cad-folha" id="cadFolha">' + cadFolha(x.p) + '</article></div>';
  /* Em ecrã inteiro troca-se só o interior, para não sair do ecrã inteiro ao mudar de parte. */
  if (cheio) $('#cadPag').innerHTML = dentro; else app.innerHTML = '<div class="cad-pag" id="cadPag">' + dentro + '</div>';
  $('#cadEcra').onclick = cadEcra;
  cadLigarRecursos();
  cadAjustar();
}
function cadEcra() {
  if (document.fullscreenElement) document.exitFullscreen();
  else if ($('#cadPag') && $('#cadPag').requestFullscreen) $('#cadPag').requestFullscreen().catch(function () {});
}
/* A maior letra com que a parte cabe no ecrã sem deslizar (no telemóvel desliza-se). */
function cadAjustar() {
  var f = $('#cadFolha'); if (!f) return;
  f.style.fontSize = '';
  if (window.innerWidth <= 600) return;
  window.scrollTo(0, 0);
  var livre = window.innerHeight - f.getBoundingClientRect().top - 14, a = 18, b = 44;
  while (a < b) { var m = Math.ceil((a + b) / 2); f.style.fontSize = m + 'px'; if (f.scrollHeight <= livre && f.scrollWidth <= f.clientWidth) a = m; else b = m - 1; }
  f.style.fontSize = a + 'px';
}

function renderCadTudo(app) {
  app.innerHTML = '<div class="wrap sec cad-doc"><div class="cad-barra nao-imprimir"><a class="btn o" href="#caderno">Índice</a><button class="btn t" id="cadImp">Imprimir</button></div><h1>Apontamentos de caderno · 8.º ano</h1>' +
    CADERNO.map(function (t) { return t.sub.map(function (s) {
      return '<h2>' + t.tema + ' · ' + s.n + '. ' + esc(s.nome) + '</h2>' + s.partes.map(function (p) { return '<article class="cad-folha"><p class="cad-t">' + cadPag(p) + '</p>' + cadFolha(p) + '</article>'; }).join('');
    }).join(''); }).join('') + '</div>';
  $('#cadImp').onclick = function () { window.print(); };
}

window.addEventListener('resize', cadAjustar);
document.addEventListener('fullscreenchange', function () { if ($('#cadEcra')) $('#cadEcra').textContent = document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro'; cadAjustar(); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(cadAjustar);
document.addEventListener('keydown', function (e) {
  if (!$('#cadPag') || S || !$('#modal').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  var d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key];
  if (d) { var a = $$('#cadPag .cad-barra a[aria-label]').filter(function (y) { return y.getAttribute('aria-label').indexOf(d > 0 ? 'Parte seguinte' : 'Parte anterior') === 0; })[0]; if (a) { e.preventDefault(); location.hash = a.getAttribute('href'); } }
  else if (e.key === 'f' || e.key === 'F') cadEcra();
});
