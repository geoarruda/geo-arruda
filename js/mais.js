/* =====================================================================
   MAIS OU MENOS? (#arrastar/mais7/<nível> e #arrastar/mais8/<nível>)
   Dois países, cidades, montanhas ou rios. A turma aposta de braço no ar, sem sair do lugar,
   o professor carrega na aposta e aparecem os números, com o porquê.
   Pedido pelo Nuno em 24/12/2026. Oito pares por jogo, sorteados; não há tempo nem pontos por aluno.
   Faz parte da página "Jogos": a barra e os níveis são os de js/arrastar.js e a entrada do jogo
   está em js/arrastar-dados.js (níveis com tipo 'aposta' e campo pares). Os dados estão em js/mais-dados.js.
   ===================================================================== */
var MAIS_QUANTOS = 8;
var MAIS = { l: [], i: 0, feito: false, visto: false };

function maisPais(c) { var M = window.GEO_MAPA, f = function (p) { return p.c === c; }; return M.countries.filter(f)[0] || M.dots.filter(f)[0]; }
function maisValor(m, id) {
  var l = MAIS_LUGAR[id];
  if (l) return l[4][MAIS_MEDE[m].v || m];
  return MAIS_PAIS[m] ? MAIS_PAIS[m][id] : window.GEO_IND.mundo[m].valores[id];
}
function maisNum(v, casas) { return v.toFixed(casas || 0).replace('.', ',').replace('-', '−').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
/* Números fáceis de ler: 49,4 milhões; 527 mil; 16 °C; 73. */
function maisTexto(m, v) {
  var x = MAIS_MEDE[m];
  if (x.graus) return maisNum(Math.round(v) || 0) + ' °C';
  if (v >= 1e6) return (v >= 1e8 ? maisNum(v / 1e6) : maisNum(v / 1e6, 1).replace(',0', '')) + ' milhões';
  if (v >= 1e4) return maisNum(v / 1e3) + ' mil';
  if (x.dez) return maisNum(Math.round(v / 10) * 10);
  return v < 1 ? 'Menos de 1' : maisNum(v);
}
/* Só quando ajuda: pelo menos o dobro. */
function maisVezes(m, a, b) {
  var x = MAIS_MEDE[m], r = Math.max(a, b) / Math.min(a, b);
  if (!x.vezes || r < 1.9) return '';
  return 'Cerca de ' + maisNum(r < 20 ? Math.round(r) : Math.round(r / 10) * 10) + ' vezes ' + x.vezes + '.';
}

/* ---------- Figuras ---------- */
/* Contorno do país. A Rússia passa a linha dos 180°: tira-se o bocado que aparece do outro lado do mapa. */
function maisForma(c) {
  var subs = maisPais(c).d.match(/M[^M]+/g).map(function (s) {
    var p = s.match(/-?[\d.]+,-?[\d.]+/g).map(function (q) { return q.split(',').map(Number); }), a = 0;
    p.forEach(function (q, i) { var r = p[(i + 1) % p.length]; a += q[0] * r[1] - r[0] * q[1]; });
    return { s: s, p: p, a: Math.abs(a) / 2 };
  });
  if (c === 'RU') subs = subs.filter(function (s) { return s.p[0][0] > 200; });
  var x = [], y = [], A = 0;
  subs.forEach(function (s) { A += s.a; s.p.forEach(function (q) { x.push(q[0]); y.push(q[1]); }); });
  var x0 = Math.min.apply(0, x), y0 = Math.min.apply(0, y);
  return { d: subs.map(function (s) { return s.s; }).join(''), x: x0, y: y0, w: Math.max.apply(0, x) - x0, h: Math.max.apply(0, y) - y0, a: A };
}
/* k: escala. Antes da aposta, os dois contornos têm o mesmo tamanho (não dão a resposta);
   depois ficam à escala um do outro, pela área verdadeira. */
function maisFormas(par) {
  var W = 400, H = 220, f = [par[1], par[2]].map(function (c) {
    var g = maisForma(c); g.v = maisValor('area', c); g.u = Math.sqrt(g.v / g.a); g.k0 = Math.min(360 / g.w, 200 / g.h); return g;
  }), t = Math.min.apply(0, f.map(function (g) { return Math.min(360 / g.w, 200 / g.h) / g.u; }));
  return f.map(function (g) {
    return '<svg class="ma-forma" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><g transform="translate(' + W / 2 + ' ' + H / 2 + ')"><path data-k="' + (t * g.u / g.k0).toFixed(4) + '" d="' + g.d + '" transform="scale(' + g.k0.toFixed(4) + ') translate(' + -(g.x + g.w / 2) + ' ' + -(g.y + g.h / 2) + ')"/></g></svg>';
  });
}
function maisMundo(id) {
  var M = window.GEO_MAPA, l = MAIS_LUGAR[id], p = !l && maisPais(id), c, r = 15, eq = window.geoProj(0, 0)[1];
  if (l) c = window.geoProj(l[3], l[2]);
  else if (p.d) { var f = maisForma(id); c = [f.x + f.w / 2, f.y + f.h / 2]; if (Math.max(f.w, f.h) > 60) r = 0; else r = Math.max(24, Math.max(f.w, f.h) / 2 + 12); } else { c = [p.x, p.y]; r = 24; }
  return '<svg class="ma-mundo" viewBox="20 24 960 440" aria-hidden="true"><path class="t" d="' + M.countries.map(function (x) { return x.d; }).join('') + '"/>' +
    '<path class="eq" d="M20,' + eq + 'H980"/>' + (p && p.d ? '<path class="on" d="' + p.d + '"/>' : '') +
    (r ? '<circle class="' + (l ? 'pt' : 'an') + '" cx="' + c[0] + '" cy="' + c[1] + '" r="' + r + '"/>' : '') + '</svg>';
}
function maisPortugal(id) {
  var m = window.GEO_PT.portugal, l = MAIS_LUGAR[id], p = window.geoProjBase('portugal', l[3], l[2]), d = function (x, c) { return '<path class="' + c + '" d="' + x.map(function (r) { return r.d; }).join('') + '"/>'; };
  return '<svg class="ma-mundo ma-pt" viewBox="0 0 370 ' + m.H + '" aria-hidden="true">' + d(m.regioes, 't') + '<circle class="pt" cx="' + p[0] + '" cy="' + p[1] + '" r="22"/></svg>';
}
function maisFiguras(par) {
  var f = MAIS_MEDE[par[0]].fig;
  if (f === 'forma') return maisFormas(par);
  return [par[1], par[2]].map(f === 'portugal' ? maisPortugal : maisMundo);
}

/* ---------- Jogo ---------- */
/* Oito pares, com o lado sorteado: quatro respostas à esquerda e quatro à direita. */
function maisSortear(tema) {
  var lados = baralhar([0, 0, 0, 0, 1, 1, 1, 1]);
  return baralhar(MAIS_PARES[tema]).slice(0, MAIS_QUANTOS).map(function (p, i) {
    var certo = maisValor(p[0], p[1]) > maisValor(p[0], p[2]) ? 0 : 1;
    return { p: certo === lados[i] ? p : [p[0], p[2], p[1], p[3]], certo: lados[i], aposta: null };
  });
}
function maisComecar(el, n) {
  MAIS.l = maisSortear(n.pares); MAIS.i = 0;
  ARR.motor = { desligar: function () {} };
  if (MAIS.visto) maisPar(el, n); else maisComo(el, n);
}
/* Como se joga: só na primeira vez que se abre o jogo. */
function maisComo(el, n) {
  el.innerHTML = arrBarra('Ver resposta') + '<div class="ma-corpo ma-como"><h2 class="ma-q">Como se joga</h2><ol>' + [
    ['👀', 'Aparecem dois sítios: A e\u00a0B.', 'A pergunta está em cima. Por exemplo: «Que país é maior?»'],
    ['✋', 'A turma vota de braço no ar.', 'Quem acha que é A? Quem acha que é B?'],
    ['👆', 'Clica no mais votado.', 'Aparecem os números e a explicação. Acertaram?']
  ].map(function (p) { return '<li><span aria-hidden="true">' + p[0] + '</span><div><b>' + p[1] + '</b>' + p[2] + '</div></li>'; }).join('') + '</ol></div>' +
    '<div class="arr-pe"><p id="arrMsg">São ' + MAIS_QUANTOS + ' perguntas sobre: ' + esc(n.n) + '.</p><button class="btn p" id="maVai">Começar →</button></div>';
  arrBarraLigar(el, function () {}); $('#arrSol').disabled = true;
  $('#maVai').onclick = function () { MAIS.visto = true; maisPar(el, n); };
  $('#maVai').focus({ preventScroll: true });
}
function maisNome(id) { return MAIS_LUGAR[id] ? MAIS_LUGAR[id][0] : maisPais(id).n; }
function maisPar(el, n) {
  var x = MAIS.l[MAIS.i], m = MAIS_MEDE[x.p[0]], figs = maisFiguras(x.p);
  MAIS.feito = false;
  el.innerHTML = arrBarra('Ver resposta') +
    '<div class="ma-corpo"><h2 class="ma-q">' + esc(m.q) + '</h2><div class="ma-par">' + [0, 1].map(function (i) {
      var id = x.p[i + 1], l = MAIS_LUGAR[id];
      return '<button type="button" class="ma-c ' + (i ? 'b' : 'a') + '" data-ap="' + i + '"><span class="ma-l" aria-hidden="true">' + 'AB'[i] + '</span><span class="ma-f">' + figs[i] + '</span>' +
        '<span class="ma-n">' + esc(maisNome(id)) + (l && l[1] !== 'Portugal' ? '<small>' + esc(l[1]) + '</small>' : '') + '</span><span class="ma-v" id="maV' + i + '"></span></button>';
    }).join('') + '</div><p class="ma-fonte">Fonte: ' + esc(m.fonte) + '.</p></div>' +
    '<div class="arr-pe"><p id="arrMsg" role="status" aria-live="polite">' + esc(n.pede) + '</p><button class="btn p" id="maSeg" hidden>' + (MAIS.i === MAIS.l.length - 1 ? 'Ver o resultado →' : 'Seguinte →') + '</button><span id="arrConta">' + (MAIS.i + 1) + ' de ' + MAIS.l.length + '</span></div>';
  arrBarraLigar(el, function () { maisMostrar(null); });
  $$('[data-ap]', el).forEach(function (b) { b.onclick = function () { maisMostrar(+b.dataset.ap); }; });
  $('#maSeg').onclick = function () { MAIS.i++; if (MAIS.i < MAIS.l.length) maisPar(el, n); else maisFim(el); };
}
/* aposta: 0, 1 ou null (o professor carregou em "Ver resposta") */
function maisMostrar(aposta) {
  if (MAIS.feito) return;
  var x = MAIS.l[MAIS.i], m = x.p[0], v = [maisValor(m, x.p[1]), maisValor(m, x.p[2])], el = $('#arr'), max = Math.max(v[0], v[1]), msg = $('#arrMsg');
  MAIS.feito = true; x.aposta = aposta; $('#arrSol').disabled = true;
  $$('[data-ap]', el).forEach(function (b, i) {
    b.disabled = true; b.classList.add(i === x.certo ? 'sim' : 'nao'); if (i === aposta) b.classList.add('apostada');
    /* Nas temperaturas não há barra: 20 °C não é "o dobro" de 10 °C. */
    $('#maV' + i).innerHTML = '<b>' + maisTexto(m, v[i]) + '</b><small>' + esc(MAIS_MEDE[m].u) + '</small>' + (MAIS_MEDE[m].graus ? '' : '<i><u style="width:' + Math.max(1, v[i] / max * 100).toFixed(1) + '%"></u></i>');
    var f = $('path[data-k]', b); if (f) f.parentNode.style.transform = 'translate(200px,110px) scale(' + f.dataset.k + ')';
  });
  msg.className = aposta === null ? '' : aposta === x.certo ? 'certo' : 'errado';
  msg.innerHTML = '<b>' + (aposta === null ? 'Resposta: ' + esc(maisNome(x.p[x.certo + 1])) + '.' : aposta === x.certo ? 'Certo!' : 'Desta vez não.') + '</b> ' + esc([maisVezes(m, v[0], v[1]), x.p[3]].filter(Boolean).join(' '));
  $('#maSeg').hidden = false; $('#maSeg').focus({ preventScroll: true });
}
function maisFim(el) {
  var j = ARR.jogo, seg = j.niveis[ARR.nivel + 1], ap = MAIS.l.filter(function (x) { return x.aposta !== null; }), ok = ap.filter(function (x) { return x.aposta === x.certo; }).length;
  el.innerHTML = arrBarra('Ver resposta') + '<div class="ma-corpo ma-fim"><h2 class="ma-q">' + (ap.length ? 'A turma acertou ' + ok + ' em ' + ap.length : 'Fim do jogo') + '</h2><ol>' + MAIS.l.map(function (x) {
    var m = x.p[0], c = x.p[x.certo + 1], o = x.p[2 - x.certo], L = function (id, tag) { return '<' + tag + '>' + esc(maisNome(id)) + ' <em>' + maisTexto(m, maisValor(m, id)) + '</em></' + tag + '>'; };
    return '<li class="' + (x.aposta === null ? '' : x.aposta === x.certo ? 'sim' : 'nao') + '"><small>' + esc(MAIS_MEDE[m].q) + '</small>' + L(c, 'b') + L(o, 'span') + '</li>';
  }).join('') + '</ol></div><div class="arr-pe"><p>Qual foi a resposta que mais vos surpreendeu? Porquê?</p><button class="btn' + (seg ? '' : ' p') + '" id="maOutra">Jogar outra vez</button>' + (seg ? '<button class="btn p" id="arrSeg">Seguinte: ' + esc(seg.n) + ' →</button>' : '') + '</div>';
  arrBarraLigar(el, function () {}); $('#arrSol').disabled = true;
  $('#maOutra').onclick = arrComecar;
  if (seg) $('#arrSeg').onclick = function () { arrNivel(ARR.nivel + 1); };
  $(seg ? '#arrSeg' : '#maOutra').focus({ preventScroll: true });
}
/* Teclas: A ou B para apostar; Enter passa ao seguinte (o botão fica com o foco). */
document.addEventListener('keydown', function (e) {
  if (!$('.ma-par') || MAIS.feito || e.ctrlKey || e.metaKey || e.altKey) return;
  var i = 'ab'.indexOf(e.key.toLowerCase()); if (e.key.length === 1 && i >= 0) maisMostrar(i);
});
