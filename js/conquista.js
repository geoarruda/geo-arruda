/* =====================================================================
   CONQUISTA DO MAPA (#arrastar/conquista), pedido pelo Nuno em 24/12/2026.
   Aqui está só o mapa: as perguntas, as vezes e os jogos preparados são de js/duelo.js.
   Cada equipa parte de um país. Uma pergunta certa dá dois países vizinhos dos seus: dizem o
   número e o nome, e só ficam com o país se disserem bem o nome. Os países com estrela contam a
   dobrar. Ao fim de 6 rondas, ganha quem tiver mais pontos.
   Escolhido por simulação (12 perguntas, uns 15 minutos): sem as estrelas ganhava só quem acertasse
   mais e o mapa era um enfeite; com elas, interessa por onde se vai.
   Não se tiram países ao adversário e o tom é de exploradores, sem palavras militares.
   Os países a cinzento têm o nome, mas não entram no jogo (decisão do Nuno, 24/12/2026).
   b: { p: { país: equipa }, s: [países com estrela], q: país à espera do «sim», n: países que ainda
        faltam escolher nesta jogada, x: nomes errados nesta jogada, e: o último errado, l: lista à vista }
   ===================================================================== */
DUELOS.conquista = {
  t: 'Conquista do mapa', ic: '🗺️', cada: 1, quer: 12, rondas: 6, conta: 1,
  d: 'Uma equipa contra a outra, num mapa da Europa. Cada resposta certa dá dois países vizinhos, mas é preciso saber o nome deles. Escolhes a matéria que pode sair e há sempre cultura geral à mistura. Dura cerca de 15 minutos.',
  onde: 'escolham os países.',
  premio: 'Se acertarem, ficam com dois países.',
  /* Partidas equilibradas por simulação: os dois países de onde se parte e os seis com estrela.
     Ao mudar uma, simular outra vez: as duas equipas têm de ganhar mais ou menos o mesmo. */
  partidas: [
    'PRT LVA|AUT SWE ROU IRL BIH BEL', 'ISL LTU|SWE HUN GRC BIH FRA CZE', 'ESP ROU|SVK LVA DNK GBR HRV BEL',
    'ISL HRV|SWE LTU ITA CZE BGR ESP', 'PRT LVA|SRB GBR DEU SVK SVN ALB', 'PRT LTU|HRV ITA DEU IRL NOR MKD',
    'PRT LVA|DEU NOR ALB SVN BIH SVK', 'ISL ROU|SVN EST BEL GRC CZE ESP', 'PRT NOR|ROU IRL SVK BEL BIH DNK'
  ],
  /* Travessias de mar, de costa a costa. */
  mar: 'M150,165Q160,270 196,352M172,128Q300,150 376,246M284,574L298,602M474,462L496,452M638,300L652,326M533,962L540,992M812,984Q880,980 944,948M596,916L668,926',
  /* Nomes dos países a cinzento: x, y, nome e, se o país for pequeno, o tamanho da letra. */
  fora: [[880, 250, 'Rússia'], [752, 462, 'Bielorrússia', 17], [850, 575, 'Ucrânia'], [890, 850, 'Turquia']],
  ids: Object.keys(CONQ_MAPA.p),
  como: function () {
    return [
      ['💬', 'Uma pergunta certa: dois países.', 'A equipa conversa e o porta-voz responde.'],
      ['📍', 'Escolham vizinhos dos vossos países.', 'Digam o número e o nome. Se o nome estiver errado, tentem outro. Ao segundo erro, passa a vez.'],
      ['⭐', 'Os países com estrela valem 2 pontos.', 'Os outros valem 1. Pensem no caminho para lá chegar primeiro.'],
      ['🏆', 'Seis rondas. Ganha quem tiver mais pontos.', 'As linhas tracejadas são travessias de mar.']
    ];
  },
  peca: function (e) { return '<svg class="cq-p p' + e + '" viewBox="0 0 100 100" aria-hidden="true">' + (e ? '<circle cx="50" cy="50" r="38"/>' : '<path d="M50 10L92 86H8Z"/>') + '</svg>'; },
  novo: function () {
    var x = dueUma(this.partidas).split('|'), i = baralhar(x[0].split(' ')), p = {}; p[i[0]] = 0; p[i[1]] = 1;
    return { p: p, s: x[1].split(' '), q: null, n: 2, x: 0, e: null };
  },
  /* Países que a equipa pode escolher. Sem vizinhos livres, vai de barco para qualquer um. */
  livres: function (b, e) {
    var P = CONQ_MAPA.p, l = this.ids.filter(function (i) { return b.p[i] == null; }), v = l.filter(function (i) { return P[i].v.some(function (y) { return b.p[y] === e; }); });
    return { l: v.length ? v : l, barco: !v.length };
  },
  /* casa: o número do país; -1, disseram bem o nome; -2, não disseram; -3, mostrar ou esconder a lista de nomes */
  jogar: function (b, casa, e) {
    if (casa === -3) { b.l = !b.l; return true; }
    if (casa >= 0) { b.q = this.ids[casa]; b.e = null; return true; }
    if (!b.q) return true;
    if (casa === -1) { b.p[b.q] = e; b.n--; b.e = null; } else { b.x++; b.e = b.q; }
    b.q = null;
    if (b.n > 0 && b.x < 2 && this.livres(b, e).l.length) return true;
    b.n = 2; b.x = 0; b.e = null;
  },
  vale: function (b, i) { return b.s.indexOf(i) >= 0 ? 2 : 1; },
  pecas: function (b, e) { var P = this; return P.ids.reduce(function (s, i) { return s + (b.p[i] === e ? P.vale(b, i) : 0); }, 0); },
  fim: function (b, acabou) {
    if (!acabou && this.ids.some(function (i) { return b.p[i] == null; })) return null;
    var p = [this.pecas(b, 0), this.pecas(b, 1)], v = p[0] === p[1] ? null : p[0] > p[1] ? 0 : 1;
    return { v: v, motivo: v == null ? 'As duas equipas têm ' + p[0] + (p[0] === 1 ? ' ponto.' : ' pontos.') : p[v] + ' pontos contra ' + p[1 - v] + '.' };
  },
  html: function (b, f) {
    var M = CONQ_MAPA, P = M.p, T = this, j = dueTurma().j.conquista, casa = j.fase === 'casa', liv = casa ? this.livres(b, j.vez).l : [], num = '';
    var estrela = function (x, y, r) { var d = ''; for (var k = 0; k < 10; k++) { var a = Math.PI * (k / 5 - .5), q = k % 2 ? r * .45 : r; d += (k ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1); } return '<path class="cq-s" d="' + d + 'Z"/>'; };
    var terra = T.ids.map(function (i) { var e = b.p[i], l = liv.indexOf(i) >= 0; return '<path d="' + P[i].d + '" class="' + (e == null ? '' : 'e' + e) + (l ? ' liv' : '') + (i === b.q ? ' q' : '') + '"' + (l ? ' data-pais="' + T.ids.indexOf(i) + '"' : '') + '/>' + (e === 0 ? '<path d="' + P[i].d + '" class="risca"/>' : ''); }).join('');
    var sinais = T.ids.map(function (i) {
      var c = P[i], e = b.p[i], st = b.s.indexOf(i) >= 0, k = liv.indexOf(i), s = '';
      if (e != null) {
        var r = Math.max(9, Math.min(24, c.r * .8)); s = '<g transform="translate(' + (c.c[0] - r) + ' ' + (c.c[1] - r) + ') scale(' + r / 50 + ')" class="cq-m">' + (e ? '<circle cx="50" cy="50" r="38"/>' : '<path d="M50 10L92 86H8Z"/>') + '</g>';
        return s + (st ? estrela(c.c[0] + r + 8, c.c[1] - r * .4, 15) : '');
      }
      if (k >= 0) {
        var longe = Math.hypot(c.m[0] - c.c[0], c.m[1] - c.c[1]) > 9;
        if (longe) s = '<path class="cq-l" d="M' + c.c + 'L' + c.m + '"/><circle class="cq-pt" cx="' + c.c[0] + '" cy="' + c.c[1] + '" r="4"/>';
        num += '<button type="button" data-casa="' + T.ids.indexOf(i) + '" class="' + (st ? 'st' : '') + (i === b.q ? ' q' : '') + '" style="left:' + c.m[0] / M.W * 100 + '%;top:' + c.m[1] / M.H * 100 + '%" aria-label="País ' + (k + 1) + (st ? ', com estrela' : '') + '">' + (k + 1) + '</button>';
        return s;
      }
      return st ? estrela(c.c[0], c.c[1], 27) : '';
    }).join('');
    return '<div class="cq"><div class="cq-g"><svg viewBox="0 0 ' + M.W + ' ' + M.H + '" role="img" aria-label="Mapa da Europa com os países de cada equipa"><defs><pattern id="cqR" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V13" class="cq-r"/></pattern></defs>' +
      '<path class="cq-o" d="' + M.outros + '"/>' + T.fora.map(function (x) { return '<text class="cq-f" x="' + x[0] + '" y="' + x[1] + '"' + (x[3] ? ' style="font-size:' + x[3] + 'px"' : '') + '>' + x[2] + '</text>'; }).join('') + '<g class="cq-t">' + terra + '</g><path class="cq-mar" d="' + T.mar + '"/>' + sinais + '</svg>' + num + '</div>' +
      '<small>Os países a cinzento não entram neste jogo. Fonte: Natural Earth, adaptado.</small></div>';
  },
  painel: function (b, j) {
    var P = CONQ_MAPA.p, l = this.livres(b, j.vez), nome = j.n[j.vez];
    var topo = '<div class="du-vez"><b>Equipa ' + esc(nome) + '</b><span class="du-ronda">Ronda ' + j.n1 + ' de ' + this.rondas + '</span></div>';
    if (b.q) return topo + '<div class="cq-caixa"><p>Este país é</p><h2>' + esc(P[b.q].n) + (b.s.indexOf(b.q) >= 0 ? ' <span aria-label="com estrela">⭐</span>' : '') + '</h2><p>Disseram bem o nome?</p><div><button type="button" class="btn r" data-casa="-1">✓ Sim, é nosso</button><button type="button" class="btn p" data-casa="-2">✗ Não</button></div></div>';
    return topo + (b.e ? '<p class="cq-era">Aquele era: <b>' + esc(P[b.e].n) + '</b>. ' + (b.n === 2 ? 'Tentem outro.' : 'Tentem outro país.') + '</p>' : '') +
      '<h2 class="enun">' + (b.n === 2 ? 'Escolham um país.' : 'Escolham mais um país.') + '</h2><p class="cq-dica">' + (l.barco ? 'Já não têm vizinhos livres. Vão de barco para onde quiserem. ' : '') + 'Digam o número e o nome.</p>' +
      (b.l ? '<ul class="cq-nomes">' + l.l.map(function (i) { return P[i].n; }).sort(function (x, y) { return x.localeCompare(y, 'pt'); }).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '') +
      '<button type="button" class="btn o cq-aj" data-casa="-3">' + (b.l ? 'Esconder os nomes' : 'Ajuda: ver os nomes possíveis') + '</button>';
  },
  final: function (b, j) {
    var P = CONQ_MAPA.p, T = this;
    return '<div class="cq-fim">' + [0, 1].map(function (e) { return '<div class="e' + e + '"><h3>' + T.peca(e) + esc(j.n[e]) + ': ' + T.pecas(b, e) + '</h3><p>' + T.ids.filter(function (i) { return b.p[i] === e; }).map(function (i) { return esc(P[i].n) + (T.vale(b, i) > 1 ? ' ⭐' : ''); }).join(', ') + '</p></div>'; }).join('') + '</div>';
  },
  /* Também se pode carregar no próprio país, e não só no número. */
  ligar: function (el) { $$('[data-pais]', el).forEach(function (p) { p.onclick = function () { dueJoga(+p.dataset.pais); }; }); }
};
