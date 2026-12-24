/* =====================================================================
   DESAFIOS EM GRUPO, tipo 'passeio': um dia fora, com horas e dinheiro contados.
   Pedido pelo Nuno em 24/12/2026: os grupos somam custos e tempos, decidem, e explicam se valeu a pena.
   Escolhem os sítios, a ordem e o transporte de cada viagem. Ir devagar rouba tempo às visitas; ir depressa
   rouba dinheiro. A dificuldade está nas decisões: os euros são inteiros e os tempos múltiplos de 10.
   Cada decisão é uma lista de viagens: '2A' é ir de transportes ao sítio A, e '2', no fim, é voltar.
   Ao mudar preços ou tempos, confirmar que o plano mais barato não é o que tem mais estrelas, e que há
   pelo menos três planos bons e diferentes.
   ===================================================================== */
function pasSitio(d, l) { return d.sitios[l.charCodeAt(0) - 65]; }
/* [minutos, euros] de uma viagem, ou nada se esse transporte não serve. Dentro da mesma zona anda-se sempre a pé. */
function pasViagem(d, de, para, m) {
  if (de === para) return d.perto;
  var v = d.viagens.filter(function (x) { return x[0] === de && x[1] === para || x[0] === para && x[1] === de; })[0];
  return v[2 + m];
}
function pasConta(d, dec) {
  var r = { min: 0, eur: 0, estrelas: 0, viagens: [], ops: [], em: d.partida, voltou: false, falha: false };
  dec.forEach(function (x) {
    var s = x[1] ? pasSitio(d, x[1]) : null, para = s ? s.z : d.partida, m = r.em === para ? 0 : +x[0] - 1, v = pasViagem(d, r.em, para, m);
    if (!v) r.falha = true;
    r.min += (v ? v[0] : 0) + (s ? s.t : 0); r.eur += (v ? v[1] : 0) + (s ? s.c : 0);
    if (s) { r.ops.push(s); r.estrelas += s.e; } else r.voltou = true;
    r.viagens.push({ m: m, s: s }); r.em = para;
  });
  r.ops.sort(function (a, b) { return d.sitios.indexOf(a) - d.sitios.indexOf(b); });
  return r;
}
function pasRegra(d, c) {
  if (c.falha) return 'Vão a pé entre dois sítios muito longe um do outro.';
  if (!c.voltou) return 'Não voltam a ' + d.zonas[d.partida] + '.';
  if (c.ops.length < d.min) return 'Só visitam ' + c.ops.length + (c.ops.length === 1 ? ' sítio' : ' sítios') + '. São precisos ' + d.min + '.';
  return c.min > d.limite ? 'Demoram ' + desTempo(c.min) + ' e só há ' + desTempo(d.limite) + '.' : '';
}
function pasErro(d, dec) {
  var l = dec.map(function (x) { return x[1]; }).filter(Boolean);
  if (!l.length || dec.some(function (x, i) { return !/^[1-3][A-Z]?$/.test(x) || (x[1] ? !pasSitio(d, x[1]) : i < dec.length - 1); })) return 'O código não está completo.';
  return l.some(function (x, i) { return l.indexOf(x) !== i; }) ? 'Há um sítio repetido.' : '';
}
function pasLer(d, txt) {
  var dec = txt.match(/[1-3][A-Z]?/g) || [], erro = dec.join('') !== txt ? 'Escreve um número e uma letra por cada linha, e o número da volta.' : pasErro(d, dec);
  return erro ? { erro: erro } : { dec: dec };
}
function pasEstrelas(n) { return '<span class="dp-e" role="img" aria-label="' + n + (n === 1 ? ' estrela' : ' estrelas') + '">' + new Array(n + 1).join('★') + '</span>'; }

/* ---------- Os dados: os sítios e as viagens ---------- */
function pasSitios(d) {
  return '<table class="des-t dp-s"><thead><tr><th>Sítio</th><th>Zona</th><th class="n">Visita</th><th class="n">Entrada</th><th>Vale</th></tr></thead><tbody>' + d.sitios.map(function (s, i) {
    return '<tr><th scope="row">' + desLetra(String.fromCharCode(65 + i)) + ' <span aria-hidden="true">' + s.ic + '</span> ' + esc(s.n) + '</th><td>' + esc(d.zonas[s.z]) + '</td><td class="n">' + s.t + ' min</td><td class="n">' + s.c + ' €</td><td>' + pasEstrelas(s.e) + '</td></tr>';
  }).join('') + '</tbody></table>';
}
function pasViagens(d) {
  return '<table class="des-t dp-v"><thead><tr><th>Viagens (nos dois sentidos)</th>' + d.modos.map(function (m, i) { return '<th>' + desLetra(i + 1) + ' ' + m[0] + ' ' + esc(m[1]) + '</th>'; }).join('') + '</tr></thead><tbody>' + d.viagens.map(function (v) {
    return '<tr><th scope="row">' + esc(d.zonas[v[0]]) + ' ↔ ' + esc(d.zonas[v[1]]) + '</th>' + [2, 3, 4].map(function (k) { return '<td>' + (v[k] ? v[k][0] + ' min, <b>' + v[k][1] + ' €</b>' : '—') + '</td>'; }).join('') + '</tr>';
  }).join('') + '</tbody></table>';
}
function pasDados(d) { return '<div class="dp-dados"><div class="dp-cima"><div class="des-fig" role="img" aria-label="' + esc(d.figAlt) + '">' + desFig(d, []) + '</div>' + pasSitios(d) + '</div>' + pasViagens(d) + '<p class="des-fonte">' + esc(d.fonte) + '</p></div>'; }

/* ---------- Marcar uma folha com o rato ---------- */
function pasDecidir(d, r, c) {
  var bts = function (para, cod) {
    if (c.em === para) return '<button class="btn s" data-pas="1' + cod + '">🚶 ' + d.perto[0] + ' min</button>';
    return d.modos.map(function (m, i) { var v = pasViagem(d, c.em, para, i); return v ? '<button class="btn s" data-pas="' + (i + 1) + cod + '" aria-label="' + esc(m[1]) + '">' + m[0] + ' ' + v[0] + ' min, ' + v[1] + ' €</button>' : ''; }).join('');
  };
  return '<div class="dp-dec"><section><h2>' + (c.voltou ? 'Voltaram a ' + esc(d.zonas[d.partida]) : 'Estão em: ' + esc(d.zonas[c.em]) + '. Para onde vão?') + '</h2>' + (c.voltou ? '' : '<ul>' + d.sitios.map(function (s, i) {
    return c.ops.indexOf(s) >= 0 ? '' : '<li><b>' + desLetra(String.fromCharCode(65 + i)) + ' ' + esc(s.n) + '</b><span>' + bts(s.z, String.fromCharCode(65 + i)) + '</span></li>';
  }).join('') + (c.ops.length ? '<li><b>🏠 Voltar</b><span>' + bts(d.partida, '') + '</span></li>' : '') + '</ul>') + '</section><section class="des-iti"><h2>O dia</h2><ol>' + (c.viagens.map(function (v) {
    return '<li><span aria-hidden="true">' + d.modos[v.m][0] + '</span> <b>' + (v.s ? esc(v.s.n) : 'Voltar') + '</b></li>';
  }).join('') || '<li class="esp">Ainda não saíram.</li>') + '</ol><p><b>' + desTempo(c.min) + '</b> de ' + desTempo(d.limite) + '</p>' + (r.length ? '<button class="btn o s" id="desVolta">← Tirar a última</button>' : '') + '</section></div>';
}
function pasTexto(d, c) { return c.viagens.map(function (v) { return d.modos[v.m][0] + ' ' + (v.s ? v.s.n : 'volta'); }).join(' → '); }

/* ---------- A folha: um quadro com uma linha por viagem ---------- */
function pasFolha(d) {
  var linha = '<tr><td class="q"></td><td class="q"></td><td></td><td></td><td></td><td></td></tr>';
  return pasSitios(d) + pasViagens(d) + '<table class="df-plano dp-plano"><caption>A nossa decisão</caption><thead><tr><th>Transporte (número)</th><th>Sítio (letra)</th><th>Tempo da viagem</th><th>Tempo da visita</th><th>Preço da viagem</th><th>Preço da entrada</th></tr></thead><tbody>' + new Array(5).join(linha) +
    '<tr><td class="q"></td><td><b>Voltar a ' + esc(d.zonas[d.partida]) + '</b></td><td></td><td class="x">—</td><td></td><td class="x">—</td></tr><tr class="tt"><td colspan="2">Somem tudo</td><td colspan="2">Tempo: ________ min</td><td colspan="2">Dinheiro: ________ €</td></tr></tbody></table>';
}
