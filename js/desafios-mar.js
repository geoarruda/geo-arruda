/* =====================================================================
   DESAFIOS EM GRUPO, tipo 'mar': um recurso de todos, ano a ano.
   Em cada ano, os grupos entregam em segredo um papel com o que querem pescar. O professor copia as letras,
   tapadas no ecrã, e só se mostra a soma: quem pescou quanto vê-se no fim. O peixe que fica duplica.
   Se todos pescarem metade, o peixe chega para sempre; basta alguns pescarem mais para acabar.
   No fim de um dos anos podem falar e combinar regras. Fica em est.mar (um { grupo: letra } por ano) e est.ok (anos já pescados).
   ===================================================================== */
function marConta(d, e) {
  var max = d.cada * e.n, s = max, anos = [], tot = [];
  for (var g = 0; g < e.n; g++) tot.push(0);
  e.mar.slice(0, e.ok).forEach(function (a) {
    var q = tot.map(function (x, g) { return d.escolhas[a[g].charCodeAt(0) - 65][1]; }), soma = q.reduce(function (x, y) { return x + y; }, 0), k = soma > s ? s / soma : 1;
    q = q.map(function (x) { return Math.round(x * k * 10) / 10; });
    q.forEach(function (x, g) { tot[g] = Math.round((tot[g] + x) * 10) / 10; });
    var r = { ini: s, soma: Math.min(soma, s), fica: Math.max(0, s - soma), q: q };
    s = r.fim = Math.min(max, r.fica * 2); anos.push(r);
  });
  return { max: max, agora: s, anos: anos, tot: tot, acabou: !s || e.ok >= d.anos5 };
}
/* Cada peixe são 5 toneladas. Os que faltam ficam a cinzento. */
function marPeixes(s, max) {
  var n = Math.round(max / 5), t = '';
  for (var i = 0; i < n; i++) t += '<span class="' + (i < Math.ceil(s / 5) ? '' : 'nao') + '">🐟</span>';
  return '<div class="dr-mar" role="img" aria-label="' + s + ' de ' + max + ' toneladas de peixe">' + t + '</div>';
}
function marEscolhas(d) {
  return '<table class="des-t"><thead><tr><th>Em cada ano, escolham uma letra</th><th class="n">Toneladas</th></tr></thead><tbody>' + d.escolhas.map(function (x, i) { return '<tr><th scope="row">' + desLetra(String.fromCharCode(65 + i)) + ' ' + esc(x[0]) + '</th><td class="n">' + x[1] + '</td></tr>'; }).join('') + '</tbody></table>';
}
function marDados(d) {
  var max = d.cada * DES.est.n;
  return '<div class="dr-dados"><section><h2>O mar no 1.º ano: ' + max + ' toneladas</h2>' + marPeixes(max, max) + '<p>Cada peixe são 5 toneladas.</p></section><section>' + marEscolhas(d) + '</section>' +
    '<section class="dr-ex"><h2>Um exemplo</h2><p>Há <b>' + max + '</b> toneladas e todos juntos pescam <b>' + max * .75 + '</b>. Ficam <b>' + max * .25 + '</b> no mar. No ano seguinte há o dobro: <b>' + max * .5 + '</b>.</p></section></div>' +
    '<div class="des-pe"><p>' + esc(d.pede) + '</p><button class="btn p" data-ecra="decisoes">Começar a pescar →</button></div>';
}

/* ---------- A pesca: um ecrã por ano, antes e depois de se saber a soma ---------- */
function marPesca() {
  var d = DES.d, e = DES.est, c = marConta(d, e), a = e.mar[e.ok] || {}, l = '', falta = 0, u = c.anos[c.anos.length - 1];
  if (e.mostra && u) return '<div class="dr-ano"><h2>' + e.ok + '.º ano: pescaram ' + u.soma + ' toneladas</h2>' + marPeixes(u.fim, c.max) + '<p class="dr-conta">Havia ' + u.ini + ' − ' + u.soma + ' = <b>' + u.fica + '</b>. ' + (u.fim ? u.fica * 2 > c.max ? 'O dobro passava de ' + c.max + ', por isso há <b>' + c.max + '</b> toneladas.' : 'Com as crias, há <b>' + u.fim + '</b> toneladas.' : '<b>O peixe acabou.</b>') + '</p>' +
    (e.ok === d.conversa && !c.acabou ? '<div class="des-ano"><span aria-hidden="true">🗣️</span><div><h2>Agora podem falar</h2><p>Os grupos têm 3 minutos para combinar regras. Depois, cada um volta a decidir em segredo.</p></div><button class="btn p" id="drFala">Começar os 3 minutos</button></div>' : '') +
    '</div><div class="des-pe"><button class="btn o" id="drVolta">← Corrigir este ano</button><p></p>' + (c.acabou ? '<button class="btn p" data-ecra="resultados">Ver quem pescou o quê →</button>' : '<button class="btn p" id="drSeg">' + (e.ok + 1) + '.º ano →</button>') + '</div>';
  if (c.acabou) return '<div class="des-reg"><h2>' + (c.agora ? 'Os ' + d.anos5 + ' anos acabaram' : 'O peixe acabou') + '</h2><div class="acoes"><button class="btn o" id="drVolta">← Corrigir o último ano</button><button class="btn p" data-ecra="resultados">Ver quem pescou o quê →</button></div></div>';
  for (var i = 0; i < e.n; i++) {
    if (!a[i]) falta++;
    l += '<li class="' + (a[i] ? 'ok' : '') + '"><b>Grupo ' + (i + 1) + '</b>' + (a[i] ? '<span class="des-ok">✓ Papel registado</span><button class="btn s" data-tira="' + i + '">Corrigir</button>' : '<input class="des-cod" data-mar="' + i + '" type="text" maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Letra do Grupo ' + (i + 1) + '">') + '<em role="status">' + (DES.aviso && DES.avisoG === i ? esc(DES.aviso) : '') + '</em></li>';
  }
  return '<div class="dr-pesca"><section><h2>' + (e.ok + 1) + '.º ano de ' + d.anos5 + '</h2>' + marPeixes(c.agora, c.max) + '<p class="dr-conta">Há <b>' + c.agora + '</b> toneladas no mar.</p></section><div class="des-folhas"><ol>' + l + '</ol></div></div>' +
    '<div class="des-pe"><p class="des-dica">Professor: escreve a letra de cada papel (A a ' + String.fromCharCode(64 + d.escolhas.length) + '). No ecrã só aparecem pontos.</p><button class="btn p" id="drPesca"' + (falta ? ' disabled' : '') + '>Pescar →</button></div>';
}
function marLigar(el) {
  var d = DES.d, e = DES.est, liga = function (id, f) { var b = $(id); if (b) b.onclick = function () { f(); desGuardar(); desDesenhar('[data-mar],#drPesca,.des-pe .btn.p'); }; };
  $$('[data-mar]', el).forEach(function (x) {
    x.oninput = function () {
      var v = x.value.toUpperCase(), g = +x.dataset.mar;
      if (!v) return;
      if (/^[A-Z]$/.test(v) && d.escolhas[v.charCodeAt(0) - 65]) { (e.mar[e.ok] = e.mar[e.ok] || {})[g] = v; DES.aviso = ''; } else { DES.aviso = 'Essa letra não existe.'; DES.avisoG = g; }
      desGuardar(); desDesenhar(DES.aviso ? '[data-mar="' + g + '"]' : '[data-mar],#drPesca');
    };
  });
  $$('[data-tira]', el).forEach(function (b) { b.onclick = function () { delete e.mar[e.ok][b.dataset.tira]; desGuardar(); desDesenhar('[data-mar="' + b.dataset.tira + '"]'); }; });
  liga('#drPesca', function () { e.ok++; e.mostra = 1; });
  liga('#drSeg', function () { e.mostra = 0; });
  liga('#drVolta', function () { e.ok--; e.mostra = 0; });
  if ($('#drFala')) $('#drFala').onclick = function () { desDebate(3); };
}

/* ---------- No fim: quem pescou o quê ---------- */
function marResultados() {
  var d = DES.d, e = DES.est, c = marConta(d, e);
  if (!c.acabou) return '<div class="des-reg"><h2>Só se vê quem pescou o quê no fim</h2><p>' + (e.ok ? 'Já passaram ' + e.ok + ' de ' + d.anos5 + ' anos.' : 'Ainda não começaram a pescar.') + '</p><div class="acoes"><button class="btn p" data-ecra="decisoes">Voltar à pesca →</button></div></div>';
  var vivo = c.agora >= c.max / 2, melhor = Math.max.apply(null, c.tot), ord = c.tot.map(function (x, g) { return g; }).sort(function (a, b) { return c.tot[b] - c.tot[a] || a - b; }), ganha = ord.filter(function (g) { return c.tot[g] === melhor; });
  return (vivo ? '<div class="des-venc" role="status">🏆 ' + (ganha.length > 1 ? 'Empate: ' : 'Ganha o ') + desNomes(ganha) + '</div>' : '<div class="des-venc dr-nao" role="status">' + (c.agora ? 'Sobrou pouco peixe: ' + c.agora + ' de ' + c.max + ' toneladas.' : 'O peixe acabou no ' + e.ok + '.º ano.') + ' Ninguém ganha.</div>') +
    '<div class="scroll"><table class="des-t des-res dr-res"><thead><tr><th>Grupo</th>' + c.anos.map(function (a, i) { return '<th class="n">' + (i + 1) + '.º ano</th>'; }).join('') + '<th class="n">Total</th></tr></thead><tbody>' + ord.map(function (g) {
      return '<tr' + (vivo && ganha.indexOf(g) >= 0 ? ' class="g1"' : '') + '><th scope="row">Grupo ' + (g + 1) + '</th>' + c.anos.map(function (a) { return '<td class="n">' + fmtN(a.q[g]) + '</td>'; }).join('') + '<td class="n"><b>' + fmtN(c.tot[g]) + ' t</b></td></tr>';
    }).join('') + '<tr class="dr-tt"><th scope="row">Peixe que ficou</th>' + c.anos.map(function (a) { return '<td class="n">' + a.fica + '</td>'; }).join('') + '<td></td></tr></tbody></table></div>' +
    marGrafico(c) + '<div class="des-duas"><section><h2>E se todos pescassem 10?</h2><p>Ficava metade do peixe em cada ano e no seguinte havia outra vez ' + c.max + ' toneladas. Em ' + d.anos5 + ' anos, cada grupo pescava <b>' + 10 * d.anos5 + ' toneladas</b> e o mar ficava cheio.</p></section><section><h2>Para debater</h2><ul>' + d.debate.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section></div>' +
    '<div class="des-pe"><button class="btn o" id="desLimpa">Jogar outra vez</button><p></p></div>';
}
function marGrafico(c) {
  var v = [c.max].concat(c.anos.map(function (a) { return a.fim; })), W = 900, H = 300, x0 = 70, y0 = 246, l = (W - x0 - 20) / v.length, Y = function (n) { return y0 - n / c.max * (y0 - 40); };
  return '<figure class="des-graf"><figcaption>Peixe no mar no início de cada ano (toneladas)</figcaption><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + v.join(', ') + ' toneladas"><path class="g" d="M' + x0 + ',' + y0 + 'H' + (W - 20) + '"/>' + v.map(function (n, i) {
    var x = x0 + i * l + l * .18;
    return '<rect x="' + x + '" y="' + Y(n) + '" width="' + l * .64 + '" height="' + (y0 - Y(n)) + '" rx="4" fill="#2D5DA8"/><text x="' + (x + l * .32) + '" y="' + (Y(n) - 8) + '" text-anchor="middle">' + n + '</text><text x="' + (x + l * .32) + '" y="' + (y0 + 28) + '" text-anchor="middle">' + (i < DES.d.anos5 ? (i + 1) + '.º ano' : 'No fim') + '</text>';
  }).join('') + '<path class="l" d="M' + x0 + ',' + Y(c.max / 2) + 'H' + (W - 20) + '"/></svg></figure>';
}

/* ---------- A folha: o registo do grupo e os papéis para entregar, um por ano ---------- */
function marFolha(d, n, linhas) {
  var anos = []; for (var i = 1; i <= d.anos5; i++) anos.push(i);
  return marEscolhas(d) + '<p><b>Exemplo:</b> há ' + d.cada * n + ' toneladas e todos juntos pescam ' + d.cada * n * .75 + '. Ficam ' + d.cada * n * .25 + '. No ano seguinte há o dobro: ' + d.cada * n * .5 + '.</p>' +
    '<table class="df-plano df-agua"><caption>O nosso registo</caption><thead><tr><th>Ano</th><th>Peixe no mar</th><th>O nosso grupo pescou</th><th>Todos juntos pescaram</th><th>Peixe que ficou</th></tr></thead><tbody>' + anos.map(function (a) { return '<tr><th>' + a + '.º</th><td>' + (a === 1 ? d.cada * n : '') + '</td><td></td><td></td><td></td></tr>'; }).join('') + '<tr class="tt"><th colspan="2">Total do nosso grupo</th><td></td><td colspan="2" class="x">—</td></tr></tbody></table>' +
    d.folha.map(function (f) { return '<p><b>' + esc(f[0]) + '</b></p>' + linhas(f[1]); }).join('') +
    '<p class="dr-corta">✂ Cortem os papéis. Em cada ano, entreguem um ao professor, dobrado.</p><div class="dr-papeis">' + anos.map(function (a) { return '<div><b>' + a + '.º ano</b><span>Grupo: <i></i></span><span>Letra: <i></i></span></div>'; }).join('') + '</div>';
}
