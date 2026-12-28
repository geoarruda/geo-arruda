/* =====================================================================
   CADERNO: apontamentos para os alunos passarem (conteúdo em caderno-dados.js e caderno-dados-7.js).
     #caderno          índice, pela ordem do manual
     #caderno/<id>     uma parte, com a letra ajustada ao ecrã
     #caderno/tudo-7   o documento seguido de um ano (7 ou 8), para ler ou imprimir
   ===================================================================== */
/* ultimas: a última parte aberta em cada ano. O 8.º guarda-se na chave antiga, sem número. */
var CAD = { chave: 'geofarruda-caderno', ano: 8, ultimas: {} };
function cadChave(ano) { return CAD.chave + (ano === 8 ? '' : '-' + ano); }
try { [7, 8].forEach(function (n) { CAD.ultimas[n] = localStorage.getItem(cadChave(n)) || ''; }); CAD.ano = +localStorage.getItem(CAD.chave + '-ano') || 8; } catch (e) { /* sem armazenamento */ }
function cadAno(n) { CAD.ano = n; try { localStorage.setItem(CAD.chave + '-ano', n); } catch (e) { /* sem armazenamento */ } }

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
      Object.keys(rede).map(function (k) { return txt(rede[k][0], rede[k][1] + 6, k); }).join('')]),
    /* 7.º ano */
    rosa: svg(480, 190, 'Rosa dos ventos com os pontos cardeais e colaterais', [
      '<path d="M240 27L250 85L308 95L250 105L240 163L230 105L172 95L230 85Z"/><path d="M250 85L283 52M250 105L283 138M230 105L197 138M230 85L197 52"/>',
      txt(240, 20, 'N') + txt(240, 184, 'S') + txt(322, 101, 'E') + txt(156, 101, 'O') + txt(298, 48, 'NE') + txt(298, 154, 'SE') + txt(180, 154, 'SO') + txt(180, 48, 'NO')]),
    esfera: svg(480, 190, 'Globo com os paralelos e o Equador, e globo com os meridianos e o meridiano de Greenwich', [
      '<g transform="translate(0 18)"><circle cx="120" cy="75" r="62"/><path d="M66 45H174M81 27H159M66 105H174M81 123H159"/><path d="M58 75H182" stroke-width="6"/>' +
      '<circle cx="360" cy="75" r="62"/><ellipse cx="360" cy="75" rx="24" ry="62"/><ellipse cx="360" cy="75" rx="46" ry="62"/><path d="M360 13V137" stroke-width="6"/></g>',
      txt(120, 178, 'Paralelos') + txt(360, 178, 'Meridianos') + '<text x="188" y="98" style="text-anchor:start;font-size:14px">Equador</text>' + '<text x="360" y="20" style="font-size:14px">Greenwich</text>']),
    zonas: svg(480, 170, 'Globo dividido em zona fria do norte, temperada do norte, quente, temperada do sul e fria do sul', [
      '<circle cx="150" cy="85" r="75"/><path d="M119 17H181M81 55H219M81 115H219M119 153H181"/><path d="M75 85H225" stroke-dasharray="6 5"/>',
      [['Zona fria', 17], ['Zona temperada', 41], ['Zona quente', 90], ['Zona temperada', 139], ['Zona fria', 163]].map(function (z) { return '<text x="245" y="' + z[1] + '" style="text-anchor:start">' + z[0] + '</text>'; }).join('')]),
    relevo: svg(480, 130, 'Perfil com montanha, vale, planalto, colina e planície', [
      '<path d="M8 95L62 18L88 48L108 32L140 92Q150 100 160 92L182 52H262L284 96Q315 50 346 96H472"/><path d="M8 105H472" stroke-width="1"/>',
      txt(66, 124, 'Montanha') + txt(150, 124, 'Vale') + txt(222, 124, 'Planalto') + txt(315, 124, 'Colina') + txt(420, 124, 'Planície')]),
    curvas: svg(480, 130, 'Curvas de nível de 100, 200 e 300 metros, mais juntas do lado esquerdo', [
      '<ellipse cx="240" cy="65" rx="200" ry="58"/><ellipse cx="185" cy="65" rx="120" ry="40"/><ellipse cx="135" cy="65" rx="52" ry="22"/>',
      txt(136, 71, '300 m') + txt(246, 71, '200 m') + txt(370, 71, '100 m')]),
    rio: svg(480, 165, 'Rio com nascente, dois afluentes e foz no mar, dentro da bacia hidrográfica', [
      '<path d="M60 85C120 60 160 110 230 85S340 90 395 85" stroke-width="5"/><path d="M130 25Q150 60 190 90M250 140Q265 110 300 85" stroke-width="3"/><path d="M395 15Q380 50 395 85T395 155"/><path d="M392 70C340 5 90-5 30 60S120 165 250 158S370 125 393 100" stroke-dasharray="7 6"/>',
      txt(88, 112, 'Nascente') + txt(192, 42, 'Afluente') + txt(212, 135, 'Afluente') + txt(352, 112, 'Foz') + txt(435, 90, 'Mar')]),
    foz: svg(480, 150, 'Estuário, com uma só saída larga, e delta, com vários braços', [
      '<path d="M20 50H110Q150 48 175 18M20 68H110Q150 72 175 105M175 18V5M175 105V118"/>' +
      '<path d="M260 50H330L415 20M260 68H330L415 100M415 38L355 55L415 53M415 68L355 64L415 84M415 20V5M415 38V53M415 68V84M415 100V118"/>',
      txt(110, 142, 'Estuário') + txt(340, 142, 'Delta') + txt(205, 66, 'Mar') + txt(445, 66, 'Mar')]),
    leitos: svg(480, 160, 'Corte de um rio com o leito de estiagem, o leito normal e o leito de inundação', [
      '<path d="M10 15L60 45H160L185 80H215L228 104H252L265 80H295L320 45H420L470 15"/><path d="M222 92H258M172 62H308M36 30H444" stroke-dasharray="6 5" stroke-width="2"/>' ,
      '<text x="240" y="25">Leito de inundação</text><text x="240" y="57" style="font-size:15px">Leito normal</text>' + txt(240, 130, 'Leito de estiagem')]),
    arriba: svg(480, 110, 'Três fases do recuo de uma arriba', [
      [0, 165, 330].map(function (x, i) { return '<path d="M' + (x + 8) + ' 20H' + (x + [80, 80, 50][i]) + ['V82', 'V60Q' + (x + 55) + ' 68 ' + (x + 72) + ' 82', 'V82'][i] + 'H' + (x + 142) + '"/><path d="M' + (x + 90) + ' 68q8-9 16 0t16 0 16 0"/>'; }).join('') + '<path d="M385 82l6-12 10 2 4 10M404 82l5-9 8 9"/>',
      txt(70, 106, '1') + txt(235, 106, '2') + txt(400, 106, '3')]),
    litoral: svg(480, 170, 'Costa vista de cima com um cabo, uma baía, uma península e uma ilha', [
      '<path d="M10 60H70Q95 62 105 125Q118 62 140 58C150 15 235 15 245 58H285Q300 62 292 82C270 95 270 150 330 150S390 95 362 82Q352 62 368 58H470"/><ellipse cx="435" cy="118" rx="32" ry="20"/>',
      txt(105, 146, 'Cabo') + txt(192, 62, 'Baía') + txt(330, 125, 'Península') + txt(435, 124, 'Ilha') + txt(60, 40, 'Terra') + txt(200, 120, 'Mar')])
  };
})();

function cadTexto(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
function cadBloco(b) {
  var x = cadTexto;
  if (b[0] === 'd') return '<p><dfn>' + x(b[1]) + ':</dfn> ' + x(b[2]) + '</p>';
  if (b[0] === 'l') return '<div><h3>' + x(b[1]) + '</h3><ul>' + b[2].map(function (i) { return '<li>' + x(i) + '</li>'; }).join('') + '</ul></div>';
  if (b[0] === 'n') return '<div><h3>' + x(b[1]) + '</h3><ol>' + b[2].map(function (i) { return '<li>' + x(i) + '</li>'; }).join('') + '</ol></div>';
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
function cadPag(p) { return !p.p ? '' : (/[–e]/.test(p.p) ? 'pp. ' : 'p. ') + p.p; }

function renderCaderno(app, id) {
  if (/^tudo/.test(id)) { cadAno(id === 'tudo-7' ? 7 : 8); return renderCadTudo(app); }
  var x = cadPartes().filter(function (y) { return y.p.id === id; })[0];
  if (x) {
    cadAno(x.t.ano);
    var l = cadPartes().filter(function (y) { return y.t.ano === CAD.ano; });
    return renderCadParte(app, l, l.findIndex(function (y) { return y.p.id === id; }));
  }
  var ultima = CAD.ultimas[CAD.ano];
  app.innerHTML = '<div class="wrap sec cad-ind"><div class="mapas-topo"><h1>Apontamentos de caderno</h1><a class="btn o" href="#caderno/tudo-' + CAD.ano + '">Ver tudo seguido</a><a class="btn o" href="#espacos">Caderno com espaços</a></div>' +
    '<div class="filtros">' + [7, 8].map(function (n) { return '<button class="chip' + (n === CAD.ano ? ' on' : '') + '" data-cano="' + n + '">' + n + '.º ano</button>'; }).join('') + '</div>' +
    '<p class="imp-intro">Pela ordem do manual. Clica numa parte para a projetar e a turma passar para o caderno. Com as setas ← e → segues para as partes seguintes.</p>' +
    '<div class="cad-temas">' + CADERNO.filter(function (t) { return t.ano === CAD.ano; }).map(function (t) {
      return '<section><h2><small>' + t.tema + '</small>' + esc(t.nome) + '</h2>' + t.sub.map(function (s) {
        var ult = s.partes.some(function (p) { return p.id === ultima; });
        return '<details class="cad-sub"' + (ult ? ' open' : '') + '><summary>' + s.n + '. ' + esc(s.nome) + '</summary><ul class="cad-lista">' + s.partes.map(function (p) {
          return '<li><a href="#caderno/' + p.id + '" class="' + (p.id === ultima ? 'ult' : '') + '"><span>' + esc(p.t) + '</span>' + (p.id === ultima ? '<span class="pg">última aberta</span>' : '') + '<span class="pg">' + cadPag(p) + '</span></a>' + favBt('cad:' + p.id, p.t) + '</li>';
        }).join('') + '</ul></details>';
      }).join('') + '</section>';
    }).join('') + '</div></div>';
  $$('[data-cano]', app).forEach(function (b) { b.onclick = function () { cadAno(+b.dataset.cano); renderCaderno(app, ''); }; });
}

function renderCadParte(app, l, i) {
  var x = l[i], seta = function (y, t, n) { return y ? '<a class="btn" href="#caderno/' + y.p.id + '" title="' + esc(y.p.t) + '" aria-label="' + n + ': ' + esc(y.p.t) + '">' + t + '</a>' : '<button class="btn" disabled aria-label="' + n + '">' + t + '</button>'; };
  var cheio = document.fullscreenElement && document.fullscreenElement.id === 'cadPag';
  CAD.atual = CAD.ultimas[CAD.ano] = x.p.id;
  /* O Caderno abre sempre com o texto completo; só o botão «Completar» o põe com espaços. */
  if (CAD.completar !== x.p.id) { CAD.completar = ''; CAD.jogo = null; }
  var jogo = CAD.completar ? espJogoHtml(x.p) : null;
  try { localStorage.setItem(cadChave(CAD.ano), x.p.id); } catch (e) { /* sem armazenamento */ }
  var dentro = '<div class="wrap"><div class="cad-barra">' + (FAV.voltar ? '<a class="btn t" href="#favoritos">Voltar aos favoritos</a>' : '') + '<a class="btn o" href="#caderno">Índice</a>' + favBt('cad:' + x.p.id, x.p.t) + '<span class="onde">' + x.s.n + '. ' + esc(x.s.nome) + (x.p.p ? ' · ' + cadPag(x.p) : '') + '</span>' +
    seta(l[i - 1], '←', 'Parte anterior') + seta(l[i + 1], '→', 'Parte seguinte') + '<button class="btn" id="cadCompl">' + (!jogo ? 'Completar' : jogo.acabou ? 'Recomeçar' : 'Ver completo') + '</button><button class="btn p" id="cadRecB" aria-expanded="false" aria-controls="cadRec">Recursos</button><button class="btn t" id="cadEcra">Ecrã inteiro</button><div class="cad-rec" id="cadRec" hidden></div></div>' + (jogo ? jogo.caixa : '') + '<article class="cad-folha" id="cadFolha">' + (jogo ? jogo.folha : cadFolha(x.p)) + '</article></div>';
  /* Em ecrã inteiro troca-se só o interior, para não sair do ecrã inteiro ao mudar de parte. */
  if (cheio) $('#cadPag').innerHTML = dentro; else app.innerHTML = '<div class="cad-pag" id="cadPag">' + dentro + '</div>';
  $('#cadEcra').onclick = cadEcra;
  $('#cadCompl').onclick = function () { CAD.completar = jogo && !jogo.acabou ? '' : x.p.id; CAD.jogo = null; renderCadParte(app, l, i); };
  espDesligar();
  if (jogo) espLigar(x.p, function () { renderCadParte(app, l, i); });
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
  app.innerHTML = '<div class="wrap sec cad-doc"><div class="cad-barra nao-imprimir"><a class="btn o" href="#caderno">Índice</a><button class="btn t" id="cadImp">Imprimir</button></div><h1>Apontamentos de caderno · ' + CAD.ano + '.º ano</h1>' +
    CADERNO.filter(function (t) { return t.ano === CAD.ano; }).map(function (t) { return t.sub.map(function (s) {
      return '<h2>' + t.tema + ' · ' + s.n + '. ' + esc(s.nome) + '</h2>' + s.partes.map(function (p) { return '<article class="cad-folha"><p class="cad-t">' + (cadPag(p) || '(não vem no índice)') + '</p>' + cadFolha(p) + '</article>'; }).join('');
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
