/* =====================================================================
   FIGURAS DOS JOGOS DE ARRASTAR (desenhos originais, em SVG).
   ARR_FIG[id] = { w, h, svg }. As coordenadas dos espaços (js/arrastar-dados.js)
   usam a mesma medida do desenho: 1000 de largura.
   O planisfério usa js/mapa.js e js/antartida.js (Natural Earth, projeção Natural Earth 1).
   ===================================================================== */
/* Longitude e latitude para um ponto do planisfério (já com o corte de 20 em cima). */
function arrLugar(lon, lat) {
  var f = lat * Math.PI / 180, l = lon * Math.PI / 180, a = f * f, b = a * a;
  return [500 + 180 * l * (0.8707 + a * (-0.131979 + a * (-0.013791 + b * (0.003971 * a - 0.001529 * b)))),
    260 - 180 * f * (1.007226 + a * (0.015085 + b * (-0.044475 + 0.028874 * a - 0.005916 * b)))];
}
var ARR_FIG = (function () {
  var F = {}, n1 = function (v) { return Math.round(v * 10) / 10; };
  var fig = function (id, h, corpo) { F[id] = { w: 1000, h: h, svg: '<svg viewBox="0 0 1000 ' + h + '" aria-hidden="true">' + corpo + '</svg>' }; };
  var txt = function (x, y, t, s, extra) { return '<text x="' + x + '" y="' + y + '" font-size="' + (s || 22) + '" font-weight="700" text-anchor="middle" fill="#0B2C40" ' + (extra || '') + '>' + t + '</text>'; };
  var emo = function (x, y, t, s) { return '<text x="' + x + '" y="' + y + '" font-size="' + (s || 40) + '" text-anchor="middle">' + t + '</text>'; };
  var arvore = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-3 0h6v16h-6z" fill="#7a5638"/><circle cy="-8" r="14" fill="#3f8a46"/><circle cx="-8" cy="-2" r="9" fill="#4d9a52"/><circle cx="8" cy="-3" r="9" fill="#357a3c"/></g>'; };
  var ondas = function (l) { return '<g fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round">' + l.map(function (p) { return '<path d="M' + p[0] + ' ' + p[1] + 'q10-7 20 0t20 0"/>'; }).join('') + '</g>'; };
  /* Rio: uma fita que passa pelos pontos e alarga da largura a até à largura b. */
  var fita = function (pts, a, b, cor) {
    var c = [], i, k, e = [], d = [];
    for (i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      for (k = 0; k < 12; k++) { var t = k / 12; c.push([0, 1].map(function (j) { return 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t); })); }
    }
    c.push(pts[pts.length - 1]);
    c.forEach(function (p, j) {
      var q = c[Math.min(j + 1, c.length - 1)], r = c[Math.max(j - 1, 0)], dx = q[0] - r[0], dy = q[1] - r[1], m = Math.sqrt(dx * dx + dy * dy) || 1, w = (a + (b - a) * j / (c.length - 1)) / 2;
      e.push(n1(p[0] - dy / m * w) + ' ' + n1(p[1] + dx / m * w)); d.unshift(n1(p[0] + dy / m * w) + ' ' + n1(p[1] - dx / m * w));
    });
    return '<path d="M' + e.concat(d).join('L') + 'Z" fill="' + cor + '" stroke="' + cor + '" stroke-linejoin="round"/>';
  };
  var RIO = '#3E86B8', MAR = '#5E9FC4', CAMPO = '#9FD07C', AREIA = '#F1DBA0', ROCHA = '#A67C52';

  /* ---------- Rosa dos ventos ---------- */
  var ponta = function (ang, r, larg, c1, c2) { return '<g transform="rotate(' + ang + ')"><path d="M0 0L' + -larg + ' ' + -larg + 'L0 ' + -r + 'Z" fill="' + c1 + '"/><path d="M0 0L' + larg + ' ' + -larg + 'L0 ' + -r + 'Z" fill="' + c2 + '"/></g>'; };
  var roda = function (ini, passo, r, l, a, b) { var s = ''; for (var x = ini; x < 360; x += passo) s += ponta(x, r, l, a, b); return s; };
  var rosa = function (inter) {
    return '<rect width="1000" height="600" fill="#EAF3F7"/><g transform="translate(500 300)"><circle r="150" fill="#fff" stroke="#0B2C40" stroke-width="3"/><circle r="122" fill="none" stroke="#0B2C40" stroke-opacity=".35" stroke-width="2"/>' +
      (inter ? roda(22.5, 45, 150, 13, '#C9D6DD', '#93A9B5') : '') + roda(45, 90, 165, 20, '#5fb3b3', '#178383') + roda(0, 90, 190, 26, '#12405b', '#0B2C40') + '<circle r="12" fill="#fff" stroke="#0B2C40" stroke-width="3"/></g>';
  };
  fig('rosa', 600, rosa(false)); fig('rosa16', 600, rosa(true));

  /* ---------- Planisfério ---------- */
  var ty = function (lat) { return arrLugar(0, lat)[1]; }, M = window.GEO_MAPA;
  var LINHAS = [66.5, 23.4, 0, -23.4, -66.5];
  var mundo = function (forca, linhas) {
    var f = [90].concat([66.5, 23.4, -23.4, -66.5, -90]), cor = ['#CFE3F2', '#A9D88A', '#F6B54A', '#A9D88A', '#CFE3F2'], id = 'arrE' + linhas + String(forca).replace('.', '');
    return '<defs><clipPath id="' + id + '"><path d="' + M.sphere + '" transform="translate(0 -20)"/></clipPath></defs><rect width="1000" height="520" fill="#fff"/><g clip-path="url(#' + id + ')"><rect width="1000" height="520" fill="#DCEBF3"/>' +
      cor.map(function (c, i) { return '<rect y="' + n1(ty(f[i])) + '" width="1000" height="' + n1(ty(f[i + 1]) - ty(f[i])) + '" fill="' + c + '" opacity="' + forca + '"/>'; }).join('') +
      '<g transform="translate(0 -20)" fill="#0B2C40" fill-opacity=".34" stroke="#fff" stroke-opacity=".4" stroke-width=".5"><path d="' + window.GEO_ANTARTIDA.d + '"/>' + M.countries.map(function (c) { return '<path d="' + c.d + '"/>'; }).join('') + '</g>' +
      LINHAS.map(function (l) { return '<path d="M0 ' + n1(ty(l)) + 'H1000" stroke="' + (l ? '#0B2C40' : '#C62F2F') + '" stroke-width="' + (linhas ? 5 : 2) + '"' + (l ? ' stroke-dasharray="12 8"' : '') + '/>'; }).join('') +
      '</g><path d="' + M.sphere + '" transform="translate(0 -20)" fill="none" stroke="#0B2C40" stroke-width="2"/>';
  };
  fig('zonas', 520, mundo(0.75, 0)); fig('linhas', 520, mundo(0.35, 1)); fig('biomas', 520, mundo(0.3, 0));

  /* ---------- Formas de relevo ---------- */
  var relevo = '<rect width="1000" height="560" fill="#D3EAF5"/><circle cx="930" cy="62" r="30" fill="#F6C945"/>' +
    '<path d="M0 330L70 235L110 262L185 90L240 185L262 170L330 392Q345 402 362 392L410 205H590L640 372Q700 268 775 372L812 392H1000V560H0Z" fill="' + ROCHA + '"/>' +
    '<path d="M185 90L159 150L176 142L190 160L204 146L220 150Z" fill="#fff"/><path d="M240 185L262 170L330 392Q300 400 285 392Z" fill="#8E6843"/><path d="M410 205H590L594 219H406Z" fill="#7DB55C"/>' +
    '<path d="M640 372Q700 268 775 372Q705 392 640 372Z" fill="#7DB55C"/><path d="M0 400Q160 380 320 398H1000V560H0Z" fill="' + CAMPO + '"/><path d="M330 392Q345 402 362 392L372 405Q420 470 470 560H400Q360 470 322 402Z" fill="' + RIO + '"/>' +
    arvore(440, 188, 1) + arvore(545, 188, 1) + arvore(706, 300, 1) + [850, 905, 960].map(function (x) { return arvore(x, 392, 1.1); }).join('') + '<path d="M815 425h170M812 440h175" stroke="#7DB55C" stroke-width="5"/>';
  fig('relevo', 560, relevo);
  fig('relevo-nomes', 560, relevo + [['Montanha', 185, 72], ['Vale', 345, 330], ['Planalto', 500, 160], ['Colina', 706, 262], ['Planície', 905, 360]].map(function (x) { return txt(x[1], x[2], x[0], 25, 'stroke="#fff" stroke-width="6" paint-order="stroke"'); }).join(''));

  /* ---------- Rio ---------- */
  fig('rio', 560, '<rect width="1000" height="560" fill="' + CAMPO + '"/><path d="M0 0H1000V110Q700 70 500 120T0 190Z" fill="#D3EAF5"/><path d="M0 200L60 120L110 160L190 95L270 190L320 165L380 215Q200 250 0 250Z" fill="' + ROCHA + '"/><path d="M190 95L165 125L185 120L200 130L218 128Z" fill="#fff"/><path d="M430 150Q520 80 640 100T800 130Q640 175 430 150Z" fill="#7DB55C"/>' +
    fita([[205, 165], [240, 225], [330, 245], [420, 310], [520, 290], [620, 345], [730, 340], [885, 390]], 7, 58, RIO) + fita([[560, 120], [535, 180], [580, 240], [622, 340]], 5, 20, RIO) +
    '<path d="M900 100Q850 200 878 300Q886 345 868 356L872 420Q858 450 870 490T905 560H1000V92Z" fill="' + MAR + '"/>' + ondas([[930, 170], [945, 270], [930, 400], [945, 500]]) + txt(950, 335, 'Mar', 24, 'style="fill:#fff"') + [[80, 330], [120, 480], [680, 250], [340, 500], [640, 520], [780, 270]].map(function (p) { return arvore(p[0], p[1], 1.2); }).join('') +
    '<path d="M285 330q35 25 70 40" fill="none" stroke="#0B2C40" stroke-width="4"/><path d="M362 374l-20-1l9-15z" fill="#0B2C40"/>' );
  var vale = function (x, forma, w) { return '<g transform="translate(' + x + ' 10)"><rect width="310" height="190" fill="#D3EAF5"/>' + forma + '</g>'; };
  fig('cursos', 560, '<rect width="1000" height="560" fill="#EAF3F7"/>' +
    vale(15, '<path d="M0 20L70 40L145 165H165L240 40L310 20V190H0Z" fill="' + ROCHA + '"/><path d="M143 162H167L172 172H138Z" fill="' + RIO + '"/>') +
    vale(345, '<path d="M0 60Q60 70 110 150H200Q250 70 310 60V190H0Z" fill="' + ROCHA + '"/><path d="M0 60Q60 70 110 150L100 150Q50 82 0 72ZM310 60Q250 70 200 150L210 150Q260 82 310 72Z" fill="#7DB55C"/><path d="M122 150H188L180 164H130Z" fill="' + RIO + '"/>') +
    vale(675, '<path d="M0 118Q30 140 60 142H250Q280 140 310 118V190H0Z" fill="#C9A66B"/><path d="M0 118Q30 140 60 142H250Q280 140 310 118V130Q280 152 250 152H60Q30 152 0 130Z" fill="#7DB55C"/><path d="M85 142H225L212 160H98Z" fill="' + RIO + '"/><path d="M98 160H212L206 166H104Z" fill="' + AREIA + '"/>') +
    txt(170, 38, 'Perto da nascente', 21) + txt(500, 38, 'A meio do caminho', 21) + txt(830, 38, 'Perto da foz', 21));

  /* ---------- Litoral ---------- */
  var costa = 'M0 250Q100 262 190 250L250 268L292 372L330 268Q352 250 372 236Q470 150 580 238Q600 254 645 258Q668 262 655 285Q605 330 640 372Q690 410 738 368Q770 325 712 285Q700 262 725 256L778 254Q800 170 806 0';
  var costa2 = 'M842 0Q850 170 902 252Q950 262 1000 256';
  fig('litoral', 560, '<rect width="1000" height="560" fill="' + MAR + '"/><path d="M0 250Q100 262 190 250L250 268L292 372L330 268L372 236V285L334 316L292 422L248 318L190 300Q100 312 0 300Z" fill="' + ROCHA + '"/><path d="M40 258v44M85 262v44M130 260v44M175 254v44M225 262v42M262 300v46M318 298v42" stroke="#7E5B3A" stroke-width="4"/>' +
    '<path d="' + costa + 'H0Z" fill="' + CAMPO + '"/><path d="' + costa2 + 'V0Z" fill="' + CAMPO + '"/><path d="M372 236Q470 150 580 238Q600 254 610 256Q590 268 560 262Q470 205 392 258Q376 262 372 236Z" fill="' + AREIA + '"/>' +
    '<path d="M405 195q14-26 34-6q14-30 40-8q20-26 40 4q22-14 32 16Q470 150 405 195Z" fill="#E3C377" stroke="#B99548" stroke-width="2.5"/><path d="M424 178v-13M430 178l6-11M478 168v-13M484 169l6-11M528 178v-13M534 180l6-11" stroke="#4d9a52" stroke-width="3.5"/>' +
    '<ellipse cx="900" cy="392" rx="66" ry="36" fill="' + AREIA + '"/><ellipse cx="900" cy="388" rx="54" ry="27" fill="' + CAMPO + '"/>' + [[880, 380], [915, 385], [690, 325], [60, 190], [160, 160], [250, 210], [690, 190], [950, 190]].map(function (p) { return arvore(p[0], p[1], .9); }).join('') + ondas([[40, 400], [180, 440], [380, 390], [560, 440], [780, 440], [930, 470], [430, 320]]));
  fig('areia', 560, '<rect width="1000" height="560" fill="' + MAR + '"/><path d="M0 0H1000V200Q900 190 820 205T600 190T400 200T280 215Q150 240 0 225Z" fill="' + CAMPO + '"/>' +
    '<path d="M0 205Q150 220 285 195L290 218Q150 285 0 268Z" fill="' + AREIA + '"/><path d="M15 208q22-36 46-4q24-38 52 2q26-36 52-2q24-32 46-4Q110 225 15 208Z" fill="#E3C377" stroke="#B99548" stroke-width="2.5"/><path d="M38 186v-13M44 187l6-11M90 184v-13M96 185l6-11M142 184v-13M190 188v-13" stroke="#4d9a52" stroke-width="3.5"/>' +
    '<path d="M330 198Q352 200 372 196Q376 262 430 278Q490 292 545 284Q566 294 546 306Q470 318 400 296Q338 270 330 198Z" fill="' + AREIA + '"/><path d="M600 298Q690 274 790 292Q806 302 790 312Q690 300 604 318Q590 308 600 298Z" fill="' + AREIA + '"/>' +
    '<path d="M868 185H928Q908 240 912 300H884Q888 240 868 185Z" fill="' + AREIA + '"/><ellipse cx="898" cy="330" rx="72" ry="42" fill="' + ROCHA + '"/><ellipse cx="898" cy="324" rx="64" ry="35" fill="' + CAMPO + '"/>' + [[880, 318], [918, 322], [480, 130], [560, 90], [700, 130], [350, 120]].map(function (p) { return arvore(p[0], p[1], .9); }).join('') + ondas([[40, 330], [180, 350], [430, 390], [660, 390], [780, 440], [440, 235], [670, 240]]) + txt(480, 40, 'Terra', 24) + txt(500, 540, 'Mar', 24, 'style="fill:#fff"'));

  /* ---------- Cidade ---------- */
  var casas = function (x, y, c, l, cor, w, h, g) { var s = ''; for (var i = 0; i < l; i++) for (var j = 0; j < c; j++) s += '<rect x="' + (x + j * (w + g)) + '" y="' + (y + i * (h + g)) + '" width="' + w + '" height="' + h + '" rx="3" fill="' + cor + '"/>'; return s; };
  fig('cidade', 560, '<rect width="1000" height="560" fill="#EFE8DA"/><rect y="478" width="1000" height="82" fill="' + RIO + '"/>' + ondas([[60, 540], [300, 545], [560, 540], [900, 545]]) +
    '<rect width="1000" height="112" fill="#D9E8C4"/>' + casas(330, 12, 9, 1, '#C9B4A0', 34, 50, 10) + casas(330, 70, 9, 1, '#C9B4A0', 34, 26, 10) + emo(780, 60, '🏢', 48) + emo(835, 60, '🏢', 48) + emo(890, 60, '🏢', 48) + emo(780, 105, '🚆', 36) +
    '<path d="M0 126H1000" stroke="#8C98A0" stroke-width="24"/><path d="M0 126H1000" stroke="#fff" stroke-width="3" stroke-dasharray="18 14"/>' +
    '<rect x="15" y="150" width="290" height="310" rx="10" fill="#F7DF8B"/>' + casas(28, 163, 6, 6, '#E2B84A', 36, 38, 10) + emo(60, 245, '🏠', 44) + emo(160, 290, '🏠', 44) + emo(250, 240, '🏠', 44) + emo(80, 415, '🏠', 44) + emo(205, 425, '🏠', 44) +
    '<rect x="325" y="150" width="330" height="190" rx="10" fill="#F2B3A4"/>' + casas(338, 162, 8, 4, '#DC8370', 30, 32, 9) + emo(385, 210, '🏬', 48) + emo(490, 205, '🏦', 48) + emo(595, 210, '🏪', 48) + emo(430, 325, '☕', 38) + emo(570, 325, '🛍️', 38) +
    '<rect x="325" y="355" width="330" height="105" rx="10" fill="#8CCB74"/>' + [350, 395, 610, 635].map(function (x) { return arvore(x, 400, 1.3); }).join('') + '<ellipse cx="560" cy="430" rx="38" ry="15" fill="' + RIO + '"/>' + emo(440, 454, '🛝', 36) +
    '<rect x="675" y="150" width="310" height="190" rx="10" fill="#CFC6DA"/>' + emo(735, 225, '🏭', 64) + emo(830, 225, '🏭', 64) + emo(925, 225, '🏭', 64) + emo(740, 332, '🚚', 40) + emo(830, 332, '🚚', 40) +
    '<rect x="675" y="355" width="310" height="125" rx="6" fill="#B9BFC4"/>' + ['#D8432A', '#2D5DA8', '#E3A32B', '#178383', '#D8432A', '#2D5DA8', '#E3A32B', '#178383', '#2D5DA8', '#D8432A'].map(function (c, i) { return '<rect x="' + (690 + (i % 5) * 56) + '" y="' + (370 + Math.floor(i / 5) * 26) + '" width="50" height="20" fill="' + c + '"/>'; }).join('') + emo(760, 520, '🚢', 60) + emo(910, 520, '🚢', 60));
  /* As três plantas são as ilustrações das perguntas (js/imagens.js). */
  var planta = function (id, x) { return '<svg x="' + x + '" y="12" width="310" height="174" viewBox="0 0 640 360">' + window.ILUSTRACOES[id].svg.replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</svg>'; };
  fig('plantas', 500, '<rect width="1000" height="500" fill="#F6F1E7"/>' + planta('planta-irregular', 15) + planta('planta-ortogonal', 345) + planta('planta-radial', 675));
  return F;
})();
