/* =====================================================================
   QUESTÕES: desenho de cada tipo de pergunta, gráficos e mapa
   ===================================================================== */

/* ---------------- Gráficos (SVG desenhado a partir dos dados) ---------------- */
function maxBonito(v) { if (v <= 0) return 1; var e = Math.pow(10, Math.floor(Math.log10(v))); var n = v / e; var m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10; return m * e; }
function graficoHTML(g) {
  if (!g || !g.linhas || !g.linhas.length) return '<div class="graf"><p class="fonte">Sem dados para o gráfico.</p></div>';
  var corpo = g.tipo === 'tabela' ? tabelaHTML(g) : g.tipo === 'piramide' ? piramideSVG(g) : g.tipo === 'linha' ? eixosSVG(g, true) : eixosSVG(g, false);
  return '<figure class="graf" style="margin:0">' + (g.titulo ? '<h4>' + esc(g.titulo) + '</h4>' : '') + corpo + (g.fonte ? '<p class="fonte">Fonte: ' + esc(g.fonte) + '</p>' : '') + '</figure>';
}
function tabelaHTML(g) {
  return '<div class="scroll"><table><thead><tr>' + g.cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
    g.linhas.map(function (l) { return '<tr>' + l.map(function (v, i) { return '<td>' + esc(i && typeof v === 'number' ? fmtN(v) : v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
}
var COR_SERIE = ['#178383', '#D8432A', '#C98A10', '#2D5DA8'];
function eixosSVG(g, linha) {
  var W = 640, H = 360, L = 52, R = 16, T = 34, B = 48, cw = W - L - R, ch = H - T - B;
  var S = g.cab.length - 1, n = g.linhas.length;
  var max = 0, min = Infinity; g.linhas.forEach(function (l) { for (var s = 1; s <= S; s++) { max = Math.max(max, num(l[s])); min = Math.min(min, num(l[s])); } });
  var lo = 0, passoEixo = 0;
  if (linha && min > 0 && (max - min) < max * 0.5) {
    /* gráfico de linha com pouca variação: o eixo não começa em zero, para se ver a evolução */
    var passo = maxBonito((max - min) / 3 || 1); passoEixo = passo; lo = Math.floor((min - passo * 0.6) / passo) * passo; max = Math.ceil((max + passo * 0.6) / passo) * passo; if (lo < 0) lo = 0;
  } else max = maxBonito(max * 1.08);
  var y = function (v) { return T + ch - ((num(v) - lo) / (max - lo)) * ch; };
  var o = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(g.titulo || 'Gráfico') + '" style="font-family:inherit">';
  /* linhas de referência com valores redondos (ex.: 5, 10, 15…) */
  var nDiv = passoEixo ? Math.round((max - lo) / passoEixo) : 4;
  for (var k = 0; k <= nDiv; k++) { var v = lo + (max - lo) * k / nDiv, yy = y(v); o += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + yy + '" y2="' + yy + '" style="stroke:var(--linha)" stroke-width="1"/><text x="' + (L - 8) + '" y="' + (yy + 5) + '" text-anchor="end" font-size="14" style="fill:var(--ink2)">' + fmtN(v) + '</text>'; }
  if (g.unidade) o += '<text x="' + L + '" y="18" font-size="14" font-weight="700" style="fill:var(--ink2)">' + esc(g.unidade) + '</text>';
  if (S > 1) { var lx = W - R; for (var s2 = S; s2 >= 1; s2--) { var tw = String(g.cab[s2]).length * 8 + 26; lx -= tw; o += '<rect x="' + lx + '" y="8" width="14" height="14" rx="3" fill="' + COR_SERIE[(s2 - 1) % 4] + '"/><text x="' + (lx + 19) + '" y="20" font-size="14" style="fill:var(--ink)">' + esc(g.cab[s2]) + '</text>'; } }
  var gw = cw / n;
  if (!linha) {
    var bw = Math.min(70, gw * 0.7 / S);
    g.linhas.forEach(function (l, i) {
      var x0 = L + gw * i + (gw - bw * S) / 2;
      for (var s = 1; s <= S; s++) {
        var x = x0 + bw * (s - 1), yy = y(l[s]);
        o += '<rect x="' + x + '" y="' + yy + '" width="' + (bw - 3) + '" height="' + Math.max(0, T + ch - yy) + '" rx="4" fill="' + COR_SERIE[(s - 1) % 4] + '"/>';
        o += '<text x="' + (x + (bw - 3) / 2) + '" y="' + (yy - 6) + '" text-anchor="middle" font-size="' + (S > 1 ? 13 : 16) + '" font-weight="700" style="fill:var(--ink)">' + fmtN(num(l[s])) + '</text>';
      }
      o += '<text x="' + (L + gw * i + gw / 2) + '" y="' + (H - B + 22) + '" text-anchor="middle" font-size="' + (n > 7 ? 12 : 15) + '" style="fill:var(--ink)">' + esc(l[0]) + '</text>';
    });
  } else {
    for (var s3 = 1; s3 <= S; s3++) {
      var pts = g.linhas.map(function (l, i) { return [L + gw * i + gw / 2, y(l[s3])]; });
      o += '<polyline fill="none" stroke="' + COR_SERIE[(s3 - 1) % 4] + '" stroke-width="4" stroke-linejoin="round" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>';
      pts.forEach(function (p, i) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + COR_SERIE[(s3 - 1) % 4] + '" style="stroke:var(--bg)" stroke-width="2"/><text x="' + p[0] + '" y="' + (p[1] - 12) + '" text-anchor="middle" font-size="15" font-weight="700" style="fill:var(--ink)">' + fmtN(num(g.linhas[i][s3])) + '</text>'; });
    }
    g.linhas.forEach(function (l, i) { o += '<text x="' + (L + gw * i + gw / 2) + '" y="' + (H - B + 22) + '" text-anchor="middle" font-size="15" style="fill:var(--ink)">' + esc(l[0]) + '</text>'; });
  }
  o += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + (T + ch) + '" y2="' + (T + ch) + '" style="stroke:var(--ink2)" stroke-width="2"/>';
  return o + '</svg>';
}
function piramideSVG(g) {
  var W = 640, rows = g.linhas.length, rh = Math.max(26, Math.min(46, 300 / rows)), T = 40, B = 34, H = T + rows * rh + B, mid = W / 2, gap = 34, half = mid - gap - 20;
  var max = 0; g.linhas.forEach(function (l) { max = Math.max(max, num(l[1]), num(l[2])); }); max = maxBonito(max * 1.15);
  var o = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(g.titulo || 'Pirâmide etária') + '" style="font-family:inherit">';
  o += '<text x="' + (mid - gap - 4) + '" y="22" text-anchor="end" font-size="16" font-weight="800" fill="#2D5DA8">' + esc(g.cab[1] || 'Homens') + '</text><text x="' + (mid + gap + 4) + '" y="22" font-size="16" font-weight="800" fill="#D8432A">' + esc(g.cab[2] || 'Mulheres') + '</text>';
  g.linhas.slice().reverse().forEach(function (l, i) {
    var yy = T + i * rh, wh = num(l[1]) / max * half, wm = num(l[2]) / max * half;
    o += '<rect x="' + (mid - gap - wh) + '" y="' + (yy + 2) + '" width="' + wh + '" height="' + (rh - 4) + '" rx="3" fill="#2D5DA8"/>';
    o += '<rect x="' + (mid + gap) + '" y="' + (yy + 2) + '" width="' + wm + '" height="' + (rh - 4) + '" rx="3" fill="#D8432A"/>';
    o += '<text x="' + mid + '" y="' + (yy + rh / 2 + 5) + '" text-anchor="middle" font-size="14" font-weight="700" style="fill:var(--ink)">' + esc(l[0]) + '</text>';
    o += '<text x="' + (mid - gap - wh - 6) + '" y="' + (yy + rh / 2 + 5) + '" text-anchor="end" font-size="13" style="fill:var(--ink2)">' + fmtN(num(l[1])) + '</text>';
    o += '<text x="' + (mid + gap + wm + 6) + '" y="' + (yy + rh / 2 + 5) + '" font-size="13" style="fill:var(--ink2)">' + fmtN(num(l[2])) + '</text>';
  });
  o += '<text x="' + mid + '" y="' + (H - 10) + '" text-anchor="middle" font-size="13" style="fill:var(--ink2)">' + esc(g.unidade || '') + '</text>';
  return o + '</svg>';
}

/* ---------------- Mapas interativos ----------------
   Base "mundo" (por defeito): mapa-mundo, clica-se em países.
   Bases "portugal" (distritos) e "aml" (concelhos da Área Metropolitana de
   Lisboa): js/mapa-pt.js. Clica-se em regiões, como nos países.          */
var NOMES_BASE = { mundo: 'Mapa-mundo', portugal: 'Mapa de Portugal (distritos)', aml: 'Mapa da Área Metropolitana de Lisboa (concelhos)' };
function dadosBase(b) { return b && b !== 'mundo' && window.GEO_PT && window.GEO_PT[b] ? window.GEO_PT[b] : null; }
function nomePais(c, base) {
  var B = dadosBase(base);
  if (B) { var r = B.regioes.filter(function (p) { return p.c === c; })[0]; return r ? r.n : c; }
  var m = window.GEO_MAPA; var x = m.countries.filter(function (p) { return p.c === c; })[0] || m.dots.filter(function (p) { return p.c === c; })[0]; return x ? x.n : c;
}
function criarMapa(el, o) {
  var B = dadosBase(o.base), M = window.GEO_MAPA, AQ = !B && o.antartida && window.GEO_ANTARTIDA, W = B ? B.W : 1000, H = B ? B.H : AQ ? 540 : 520, R = H / W, api = {};
  var vb = { x: 0, y: 0, w: W, h: H };
  el.classList.add('mapa');
  var conteudo = B
    ? '<g>' + B.viz.map(function (v) { return '<path class="viz" d="' + v.d + '"/>'; }).join('') + '</g><g>' +
      B.regioes.map(function (c) { return '<path class="c" data-c="' + c.c + '" d="' + c.d + '"/>'; }).join('') + '</g><g class="rot">' +
      (B.rotulos || []).map(function (t) { var p = window.geoProjBase(o.base, t.lon, t.lat); return '<text x="' + p[0] + '" y="' + p[1] + '"' + (t.v ? ' transform="rotate(-90 ' + p[0] + ' ' + p[1] + ')"' : '') + ' text-anchor="middle">' + esc(t.t) + '</text>'; }).join('') + '</g>'
    : '<path class="esf" d="' + M.sphere + '"/><path class="grat" d="' + M.graticule + '"/><g>' +
      (AQ ? '<path class="c" data-c="AQ" d="' + AQ.d + '"/>' : '') + M.countries.map(function (c) { return '<path class="c" data-c="' + c.c + '" d="' + c.d + '"/>'; }).join('') +
      M.dots.map(function (c) { return '<circle class="c" data-c="' + c.c + '" cx="' + c.x + '" cy="' + c.y + '" r="3.2"/>'; }).join('') + '</g>';
  el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" aria-label="' + esc(NOMES_BASE[o.base] || NOMES_BASE.mundo) + '"' + (B ? ' class="base-pt"' : '') + '>' + conteudo + '<g class="pins"></g></svg>' +
    '<div class="zoom"><button type="button" data-z="1" aria-label="Aproximar">+</button><button type="button" data-z="-1" aria-label="Afastar">−</button><button type="button" data-z="0" aria-label="Ver o mapa todo">○</button></div><div class="nome"></div>';
  /* píxeis do ecrã por unidade do mapa (o SVG pode ter margens dos lados) */
  function escala() { var cw = svg.clientWidth, ch = svg.clientHeight; if (!cw || !ch) return 1000 / vb.w * 0.75; return Math.min(cw / vb.w, ch / vb.h); }
  function aplicar() { svg.setAttribute('viewBox', vb.x + ' ' + vb.y + ' ' + vb.w + ' ' + vb.h); if (!B) { var r = 3.2 * Math.pow(vb.w / 1000, 0.75); $$('circle.c', svg).forEach(function (c) { c.setAttribute('r', r); }); } if (o.aoZoom) o.aoZoom(vb); desenharPins(); }
  function zoom(f, cx, cy) {
    var nw = Math.max(W * 0.08, Math.min(W, vb.w / f)); var nh = nw * R;
    if (cx == null) { cx = vb.x + vb.w / 2; cy = vb.y + vb.h / 2; }
    var rx = (cx - vb.x) / vb.w, ry = (cy - vb.y) / vb.h;
    vb.x = cx - rx * nw; vb.y = cy - ry * nh; vb.w = nw; vb.h = nh; limitar(); aplicar();
  }
  function limitar() { var mx = W * 0.05, my = H * 0.06; vb.x = Math.max(-mx, Math.min(W + mx - vb.w, vb.x)); vb.y = Math.max(-my, Math.min(H + my - vb.h, vb.y)); }
  api.zoom = zoom;
  api.W = W;
  api.vista = function () { return vb; };
  api.centrar = function (x, y, w) { vb.w = Math.min(W, w); vb.h = vb.w * R; vb.x = x - vb.w / 2; vb.y = y - vb.h / 2; limitar(); aplicar(); };
  el.querySelector('.zoom').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var z = +b.dataset.z;
    if (z === 0) { vb = { x: 0, y: 0, w: W, h: H }; aplicar(); } else zoom(z > 0 ? 1.8 : 1 / 1.8);
  });
  var svg = el.querySelector('svg'), pins = el.querySelector('.pins'), nome = el.querySelector('.nome');
  function ptSvg(e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
  svg.addEventListener('wheel', function (e) { e.preventDefault(); var p = ptSvg(e); zoom(e.deltaY < 0 ? 1.25 : 0.8, p.x, p.y); }, { passive: false });
  var arr = null;
  svg.addEventListener('pointerdown', function (e) { arr = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y, mov: false }; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener('pointermove', function (e) {
    if (!arr) { if (o.mostrarNomes) { var t = e.target.closest && e.target.closest('[data-c]'); nome.textContent = t ? (o.rotulo ? o.rotulo(t.dataset.c) : nomePais(t.dataset.c, o.base)) : (o.semAlvo ? o.semAlvo() : ''); } return; }
    var dx = e.clientX - arr.x, dy = e.clientY - arr.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) arr.mov = true;
    if (arr.mov && vb.w < W) { var k = 1 / escala(); vb.x = arr.vx - dx * k; vb.y = arr.vy - dy * k; limitar(); aplicar(); }
  });
  svg.addEventListener('pointerup', function (e) {
    var a = arr; arr = null; if (!a || a.mov) return;
    var alvo = document.elementFromPoint(e.clientX, e.clientY); var t = alvo && alvo.closest && alvo.closest('[data-c]');
    var p = ptSvg(e);
    if (o.onClique) o.onClique({ pais: t ? t.dataset.c : null, x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 });
  });
  svg.addEventListener('pointercancel', function () { arr = null; });
  function desenharPins() {
    var k = 0.75 / escala(), h = '';
    (api.pins || []).forEach(function (p) {
      if (p.linha) { h += '<line x1="' + p.linha[0] + '" y1="' + p.linha[1] + '" x2="' + p.x + '" y2="' + p.y + '" stroke="' + p.cor + '" stroke-width="' + 2 * k + '" stroke-dasharray="' + 5 * k + ' ' + 4 * k + '"/>'; }
      if (p.raio) h += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + p.raio + '" fill="' + p.cor + '" fill-opacity=".15" stroke="' + p.cor + '" stroke-width="' + 1.5 * k + '"/>';
      h += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + 7 * k + '" fill="' + p.cor + '" stroke="#fff" stroke-width="' + 2.5 * k + '"/>';
      if (p.nome) h += '<text x="' + (p.x + 10 * k) + '" y="' + (p.y - 9 * k) + '" font-size="' + 17 * k + '" font-weight="800" fill="' + p.cor + '" stroke="#fff" stroke-width="' + 4 * k + '" paint-order="stroke">' + esc(p.nome) + '</text>';
    });
    pins.innerHTML = h;
  }
  api.marcar = function (classes) {
    $$('[data-c]', svg).forEach(function (n) { n.classList.remove('sel', 'alvo', 'errado'); });
    Object.keys(classes || {}).forEach(function (cl) { (classes[cl] || []).forEach(function (c) { $$('[data-c="' + c + '"]', svg).forEach(function (n) { n.classList.add(cl); }); }); });
  };
  api.setPins = function (p) { api.pins = p; desenharPins(); };
  api.setNome = function (t) { nome.textContent = t || ''; };
  api.mostrarNomes = function (v) { o.mostrarNomes = v; };
  return api;
}

/* ---------------- Estado e avaliação de cada pergunta ---------------- */
function novoEstado(q, baralharOpcoes) {
  var st = { sel: null, revelada: false, excl: [], ocultas: [] };
  if (q.opcoes) { var ord = q.opcoes.map(function (_, i) { return i; }); st.ordem = baralharOpcoes ? baralhar(ord) : ord; }
  if (q.tipo === 'erro' && q.erro) st.ordemCorr = baralhar([q.erro.correcao].concat(q.erro.alternativas || []));
  return st;
}
function avaliar(q, st) {
  if (q.tipo === 'escolha' || q.tipo === 'grafico') return st.sel == null ? null : st.sel === q.correta;
  if (q.tipo === 'vf') return st.sel == null ? null : st.sel === q.resposta;
  if (q.tipo === 'rapida') return st.auto == null ? null : st.auto;
  if (q.tipo === 'mapa') {
    if (st.sel == null) return null;
    if (q.mapa.modo === 'pais') return (q.mapa.alvos || []).indexOf(st.sel.pais) >= 0;
    var p = q.mapa.ponto; if (!p) return null; return Math.hypot(st.sel.x - p.x, st.sel.y - p.y) <= (q.mapa.tol || 25);
  }
  if (q.tipo === 'erro') return st.corr == null ? null : (st.achou === true && st.corr === q.erro.correcao);
  return null;
}
function tempoPergunta(q) { return q.tempo || TIPOS[q.tipo].t; }

/* ---------------- Desenho de uma pergunta ----------------
   o.modo: 'projetar' (o professor marca e revela), 'praticar' (verificação
   automática) ou 'previa' (pré-visualização no editor).
   o.aoMudar(): chamado sempre que o estado muda.                         */
function desenharQuestao(cont, q, st, o) {
  var rev = st.revelada, pr = o.modo === 'praticar';
  var h = '<div class="cab"><span class="etq">' + esc(TIPOS[q.tipo] ? TIPOS[q.tipo].n : q.tipo) + '</span><span class="unid">' + esc(q.conteudo || '') + '</span><span class="etq">' + esc(DIF[q.dificuldade] || '') + '</span>' + (q.pontos ? '<span class="etq">' + q.pontos + ' pts</span>' : '') + '</div>';
  if (podeFalar()) h = h.replace(/<\/div>$/, '<button type="button" class="btn s o ouvir" data-ouvir="1" title="Ouvir (tecla L)" aria-label="Ouvir a pergunta em voz alta">🔊 Ouvir</button></div>');
  h += '<h2 class="enun">' + esc(q.enunciado) + '</h2>';
  var img = imagemHTML(q.imagem);
  var ops = function () {
    return '<div class="opcs' + (rev ? ' rev' : '') + '">' + st.ordem.map(function (i, pos) {
      var fora = !rev && ((st.excl || []).indexOf(i) >= 0 || (st.ocultas || []).indexOf(i) >= 0);
      var cl = 'op' + (st.sel === i ? ' sel' : '') + (fora ? ' fora' : '') + (rev && i === q.correta ? ' certa' : '') + (rev && (st.sel === i || (st.excl || []).indexOf(i) >= 0) && i !== q.correta ? ' errada' : '');
      var mk = rev ? (i === q.correta ? '<span class="marca2" aria-label="certa">✓</span>' : (st.sel === i ? '<span class="marca2" aria-label="errada">✗</span>' : '')) : '';
      return '<button type="button" class="' + cl + '" data-i="' + i + '" style="--c:' + CORES_OP[pos % 6] + '"><span class="fm"><i style="clip-path:' + FORMAS[pos % 6] + '"></i></span><span>' + esc(q.opcoes[i]) + '</span>' + mk + '</button>';
    }).join('') + '</div>';
  };
  if (q.tipo === 'escolha') h += img ? '<div class="gq">' + img + ops() + '</div>' : ops();
  else if (q.tipo === 'grafico') h += '<div class="gq">' + graficoHTML(q.grafico) + ops() + '</div>';
  else if (q.tipo === 'vf') {
    h += (img ? '<div class="gq">' + img : '') + '<div class="vfw opcs' + (rev ? ' rev' : '') + '">' + [[true, 'Verdadeiro', 'var(--rio)'], [false, 'Falso', 'var(--ponte)']].map(function (v) {
      var cl = 'op' + (st.sel === v[0] ? ' sel' : '') + (!rev && (st.excl || []).indexOf(v[0]) >= 0 ? ' fora' : '') + (rev && q.resposta === v[0] ? ' certa' : '') + (rev && (st.sel === v[0] || (st.excl || []).indexOf(v[0]) >= 0) && q.resposta !== v[0] ? ' errada' : '');
      return '<button type="button" class="' + cl + '" data-v="' + v[0] + '" style="--c:' + v[2] + '">' + v[1] + (rev && q.resposta === v[0] ? ' ✓' : '') + '</button>';
    }).join('') + '</div>' + (img ? '</div>' : '');
  }
  else if (q.tipo === 'rapida') {
    if (img) h += '<div class="gq">' + img + '<div>';
    if (!rev) h += '<div class="rapida-ph">' + (pr ? 'Pensa na resposta. Depois carrega em <b>Ver resposta</b>.' : 'Pensem na resposta e escrevam-na. Quem sabe?') + '</div>';
    else {
      h += '<div class="resp">' + esc(q.respostaTexto) + '</div>';
      if (pr) h += '<div class="barra-acoes"><span class="lbl">Acertaste?</span><button type="button" class="btn r' + (st.auto === true ? '' : ' o') + '" data-auto="1">Sim, acertei</button><button type="button" class="btn' + (st.auto === false ? ' p' : ' o') + '" data-auto="0">Não</button></div>';
    }
    if (img) h += '</div></div>';
  }
  else if (q.tipo === 'mapa') h += '<div class="mapa" id="mapaQ"></div><div class="teclas">' + (q.mapa.modo === 'pais' ? (dadosBase(q.mapa.base) ? (q.mapa.base === 'aml' ? 'Clica num concelho.' : 'Clica num distrito.') : 'Clica num país.') : 'Clica no sítio certo do mapa.') + ' Usa + e − para aproximar e arrasta para mover o mapa.</div>';
  else if (q.tipo === 'erro') {
    var e = q.erro || { frase: '', errado: '' }, k = e.frase.indexOf(e.errado);
    h += img;
    if (k < 0) h += '<p class="aviso">A expressão errada não aparece na frase. Corrige no editor.</p>';
    else {
      var pals = function (txt, err) { return txt.split(/(\s+)/).map(function (w) { if (!w.trim()) return w; return '<button type="button" class="pal' + (err && (st.achou || rev) ? ' e' : '') + '"' + (err ? ' data-e="1"' : '') + '>' + esc(w) + '</button>'; }).join(''); };
      var erroHTML = pals(e.errado, true) + ((rev) ? ' <span class="corr">→ ' + esc(e.correcao) + '</span>' : '');
      h += '<p class="frase">' + pals(e.frase.slice(0, k), false) + erroHTML + pals(e.frase.slice(k + e.errado.length), false) + '</p>';
      if (st.achou || rev) {
        h += '<div><p class="lbl" style="font-size:18px;margin:6px 0 10px">' + (st.achou ? 'Encontrado! Qual é a correção?' : 'Qual é a correção?') + '</p><div class="opcs' + (rev ? ' rev' : '') + '">' + st.ordemCorr.map(function (t, pos) {
          var cl = 'op' + (st.corr === t ? ' sel' : '') + (!rev && (st.excl || []).indexOf(t) >= 0 ? ' fora' : '') + (rev && t === e.correcao ? ' certa' : '') + (rev && (st.corr === t || (st.excl || []).indexOf(t) >= 0) && t !== e.correcao ? ' errada' : '');
          return '<button type="button" class="' + cl + '" data-corr="' + esc(t) + '" style="--c:' + CORES_OP[pos % 6] + '"><span class="fm"><i style="clip-path:' + FORMAS[pos % 6] + '"></i></span><span>' + esc(t) + '</span></button>';
        }).join('') + '</div></div>';
      } else h += '<div class="teclas">Clica na palavra ou expressão que está errada.</div>';
    }
  }
  if (rev && o.modo === 'praticar') { var r = avaliar(q, st); if (r !== null) h += '<p class="feed ' + (r ? 'c' : 'e') + '">' + (r ? 'Certo!' : 'Não é bem assim.') + '</p>'; }
  if (rev && q.explicacao) h += '<div class="expl"><b>Porquê?</b> ' + esc(q.explicacao) + '</div>';
  cont.innerHTML = h;

  var mudou = function () { if (o.aoMudar) o.aoMudar(); };
  $$('[data-ouvir]', cont).forEach(function (b) { b.onclick = function () { lerPergunta(q, st); }; });
  var bloquear = function () { return rev && o.modo !== 'previa'; };
  if (q.opcoes && q.tipo !== 'erro') $$('.op[data-i]', cont).forEach(function (b) { b.onclick = function () { if (bloquear() || b.classList.contains('fora')) return; st.sel = +b.dataset.i; if (pr) st.revelada = true; mudou(); }; });
  $$('.op[data-v]', cont).forEach(function (b) { b.onclick = function () { if (bloquear() || b.classList.contains('fora')) return; st.sel = b.dataset.v === 'true'; if (pr) st.revelada = true; mudou(); }; });
  $$('[data-auto]', cont).forEach(function (b) { b.onclick = function () { st.auto = b.dataset.auto === '1'; mudou(); }; });
  $$('.pal', cont).forEach(function (b) {
    b.onclick = function () {
      if (bloquear() || st.achou) return;
      if (b.dataset.e) { st.achou = true; mudou(); }
      else { st.falhas = (st.falhas || 0) + 1; b.classList.add('x', 'fail'); }
    };
  });
  $$('.op[data-corr]', cont).forEach(function (b) { b.onclick = function () { if (bloquear() || b.classList.contains('fora')) return; st.corr = b.dataset.corr; if (pr) st.revelada = true; mudou(); }; });

  if (q.tipo === 'mapa') {
    var mp = criarMapa($('#mapaQ', cont), { base: q.mapa.base, mostrarNomes: rev || o.modo === 'previa', onClique: function (c) {
      if (bloquear()) return;
      if (q.mapa.modo === 'pais') { if (!c.pais || (st.excl || []).indexOf(c.pais) >= 0) return; st.sel = { pais: c.pais }; }
      else st.sel = { x: c.x, y: c.y };
      if (pr) st.revelada = true;
      mudou();
    } });
    if (!st.vista && q.mapa.vista) st.vista = { x: q.mapa.vista.x, y: q.mapa.vista.y, w: q.mapa.vista.w };
    if (st.ajuda && !st.ajudaMapa) {
      /* ajuda: aproxima a zona da resposta, sem a pôr exatamente ao centro */
      var alvo = null;
      if (q.mapa.modo === 'pais') { var n0 = $('#mapaQ [data-c="' + q.mapa.alvos[0] + '"]', cont); if (n0) { var bb = n0.getBBox(); alvo = { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2, w: Math.max(bb.width, bb.height) }; } }
      else if (q.mapa.ponto) alvo = { x: q.mapa.ponto.x, y: q.mapa.ponto.y, w: 0 };
      if (alvo) { var w = Math.min(mp.W, Math.max(mp.W * (q.mapa.modo === "pais" ? 0.22 : 0.15), alvo.w * 3.2)); st.vista = { x: alvo.x + (Math.random() - 0.5) * w * 0.35, y: alvo.y + (Math.random() - 0.5) * w * 0.15, w: w }; }
      st.ajudaMapa = true;
    }
    if (st.vista) mp.centrar(st.vista.x, st.vista.y, st.vista.w);
    var cls = {}, pinsA = [];
    if (q.mapa.modo === 'pais') {
      if (st.sel) cls.sel = [st.sel.pais];
      cls.errado = (st.excl || []).slice();
      if (rev) { cls.alvo = q.mapa.alvos; if (st.sel && q.mapa.alvos.indexOf(st.sel.pais) < 0) cls.errado.push(st.sel.pais); mp.setNome('Resposta: ' + q.mapa.alvos.map(function (c) { return nomePais(c, q.mapa.base); }).join(', ') + (st.sel ? ' · Escolhido: ' + nomePais(st.sel.pais, q.mapa.base) : '')); }
      else if (st.sel && o.modo !== 'projetar') mp.setNome('Escolhido: ' + nomePais(st.sel.pais, q.mapa.base));
    } else if (q.mapa.ponto) {
      var pt = q.mapa.ponto;
      (st.excl || []).forEach(function (e) { pinsA.push({ x: e.x, y: e.y, cor: '#C62F2F' }); });
      if (st.sel) pinsA.push({ x: st.sel.x, y: st.sel.y, cor: rev ? (avaliar(q, st) ? '#1E8F4E' : '#C62F2F') : '#2D5DA8', linha: rev ? [pt.x, pt.y] : null });
      if (rev || o.modo === 'previa') pinsA.push({ x: pt.x, y: pt.y, cor: '#1E8F4E', nome: pt.nome, raio: o.modo === 'previa' ? (q.mapa.tol || 25) : 0 });
      if (rev) { mp.setNome('Resposta: ' + pt.nome); var v = mp.vista(); if (v.w < mp.W && (pt.x < v.x || pt.x > v.x + v.w || pt.y < v.y || pt.y > v.y + v.h)) mp.centrar((pt.x + (st.sel ? st.sel.x : pt.x)) / 2, (pt.y + (st.sel ? st.sel.y : pt.y)) / 2, Math.max(v.w, st.sel ? Math.abs(pt.x - st.sel.x) * 1.6 : 0)); }
    }
    mp.marcar(cls); mp.setPins(pinsA);
    /* guarda o zoom/posição para não "saltar" quando a pergunta se redesenha */
    var svgEl = $('#mapaQ svg', cont);
    new MutationObserver(function () { var v = svgEl.getAttribute('viewBox').split(' ').map(Number); st.vista = { x: v[0] + v[2] / 2, y: v[1] + v[3] / 2, w: v[2] }; }).observe(svgEl, { attributes: true, attributeFilter: ['viewBox'] });
    if (o.aoMapa) o.aoMapa(mp);
  }
}

/* ---------------- Imagens nas perguntas ----------------
   q.imagem = { id: 'aldeia' } usa uma ilustração do site (js/imagens.js);
   q.imagem = { forma: 'IT' } desenha o contorno de um país (js/duelo.js);
   q.imagem = { url: 'https://…', alt: '…', fonte: '…' } usa uma fotografia tua. */
function urlImagemSegura(u) { u = String(u || '').trim(); return /^https:\/\/[^\s"'<>]+$/i.test(u) || /^(imagens|img)\/[\w\-\/.]+$/i.test(u) ? u : ''; }
function imagemHTML(im) {
  if (!im) return '';
  if (im.forma) return dueForma(im.forma);
  var I = window.ILUSTRACOES || {};
  if (im.id && I[im.id]) return '<figure class="img-q">' + I[im.id].svg + (im.legenda ? '<figcaption>' + esc(im.legenda) + '</figcaption>' : '') + '</figure>';
  var u = urlImagemSegura(im.url);
  if (!u) return '';
  return '<figure class="img-q"><img src="' + esc(u) + '" alt="' + esc(im.alt || 'Imagem da pergunta') + '" loading="lazy" referrerpolicy="no-referrer">' + (im.legenda || im.fonte ? '<figcaption>' + esc(im.legenda || '') + (im.fonte ? ' <span>Fonte: ' + esc(im.fonte) + '</span>' : '') + '</figcaption>' : '') + '</figure>';
}

/* ---------------- Ler em voz alta (voz portuguesa do computador) ---------------- */
function podeFalar() { return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window; }
function calar() { try { if (podeFalar()) window.speechSynthesis.cancel(); } catch (e) {} }
function vozPT() {
  var v = podeFalar() ? window.speechSynthesis.getVoices() : [];
  return v.filter(function (x) { return /^pt[-_]PT/i.test(x.lang); })[0] || v.filter(function (x) { return /^pt/i.test(x.lang); })[0] || null;
}
function falar(txt) {
  if (!podeFalar()) return;
  var sp = window.speechSynthesis;
  if (sp.speaking) { sp.cancel(); return; }
  var u = new SpeechSynthesisUtterance(txt.replace(/‰/g, ' por mil').replace(/…/g, '...'));
  u.lang = 'pt-PT'; u.rate = 0.9; var v = vozPT(); if (v) u.voice = v;
  sp.speak(u);
}
function textoLeitura(q, st) {
  var t = [q.enunciado];
  if (q.tipo === 'vf') t.push('Verdadeiro ou falso?');
  if (q.tipo === 'erro' && q.erro) t.push(q.erro.frase);
  if (q.opcoes && st.ordem) {
    var vis = st.ordem.filter(function (i) { return (st.ocultas || []).indexOf(i) < 0 && (st.revelada || (st.excl || []).indexOf(i) < 0); });
    t.push('As opções são:'); vis.forEach(function (i, k) { t.push((k + 1) + '. ' + q.opcoes[i] + '.'); });
  }
  if (st.revelada) {
    var r = q.tipo === 'vf' ? (q.resposta ? 'Verdadeiro' : 'Falso') : q.tipo === 'rapida' ? q.respostaTexto : q.opcoes ? q.opcoes[q.correta] : q.tipo === 'erro' && q.erro ? q.erro.correcao : q.tipo === 'mapa' && q.mapa.ponto ? q.mapa.ponto.nome : q.tipo === 'mapa' ? (q.mapa.alvos || []).map(function (c) { return nomePais(c, q.mapa.base); }).join(', ') : '';
    if (r) t.push('Resposta: ' + r + '.');
    if (q.explicacao) t.push(q.explicacao);
  }
  return t.join(' ');
}
function lerPergunta(q, st) { falar(textoLeitura(q, st)); }
if (podeFalar()) { try { window.speechSynthesis.getVoices(); window.speechSynthesis.onvoiceschanged = function () {}; } catch (e) {} }
