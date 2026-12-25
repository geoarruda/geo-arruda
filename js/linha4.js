/* =====================================================================
   4 EM LINHA (#arrastar/linha4), pedido pelo Nuno em 24/12/2026.
   Aqui está só o tabuleiro: o resto é de js/duelo.js, como no jogo do galo.
   Uma pergunta certa vale uma peça. A equipa diz o número da coluna e a peça cai.
   Grelha de 5 colunas por 4 linhas, escolhida por simulação: é a mais justa para quem não
   começa, e uma partida gasta umas 15 perguntas (30 nas compridas).
   b: vinte casas, com 0, 1 ou null; a casa 0 é a de baixo, à esquerda.
   ===================================================================== */
DUELOS.linha4 = {
  t: '4 em linha', ic: '🔴', cols: 5, lins: 4, cada: 1, quer: 30,
  d: 'Uma equipa contra a outra. Cada resposta certa vale uma peça e ganha quem juntar quatro seguidas. Escolhes a matéria que pode sair, há sempre cultura geral à mistura e as perguntas têm a mesma dificuldade para as duas equipas.',
  onde: 'digam o número da coluna.',
  como: function () {
    return [
      ['💬', 'A equipa conversa.', 'O porta-voz diz a resposta em voz alta.'],
      ['✅', 'Uma certa: põem uma peça.', 'Dizem o número da coluna e a peça cai até ao fundo.'],
      ['🔁', 'Uma pergunta para cada equipa em cada ronda.', 'Quem responde em último numa ronda começa a seguinte.'],
      ['🏆', 'Quatro peças seguidas: ganham.', 'Podem estar deitadas, em pé ou na diagonal.']
    ];
  },
  peca: function (e) { return '<svg class="l4-p p' + e + '" viewBox="0 0 100 100" aria-hidden="true">' + (e ? '<circle cx="50" cy="50" r="36"/>' : '<circle cx="50" cy="50" r="48"/><path d="M34 34L66 66M66 34L34 66"/>') + '</svg>'; },
  novo: function () { var b = []; while (b.length < this.cols * this.lins) b.push(null); return b; },
  /* Primeira casa livre da coluna, a contar de baixo; -1 se estiver cheia. */
  livre: function (b, c) { for (var i = c; i < b.length; i += this.cols) if (b[i] == null) return i; return -1; },
  html: function (b, f, posta) {
    var P = this, l = f && f.linha || [], h = '';
    for (var c = 0; c < P.cols; c++) {
      var livre = P.livre(b, c), topo = (livre < 0 ? b.length + c : livre) - P.cols, casas = '';
      for (var r = P.lins - 1; r >= 0; r--) {
        var i = r * P.cols + c, k = [l.indexOf(i) >= 0 ? 'linha' : '', i === livre ? 'cai' : '', c === posta && i === topo ? 'ult' : ''].join(' ').trim();
        casas += '<i' + (k ? ' class="' + k + '"' : '') + ' style="--n:' + (P.lins - r) + '">' + (b[i] == null ? '' : P.peca(b[i])) + '</i>';
      }
      h += '<button type="button" data-casa="' + c + '" class="' + (livre < 0 ? 'cheia' : '') + '" aria-label="Coluna ' + (c + 1) + (livre < 0 ? ', cheia' : '') + '"><b>' + (c + 1) + '</b>' + casas + '</button>';
    }
    return '<div class="l4-g">' + h + '</div>';
  },
  jogar: function (b, c, e) { b[this.livre(b, c)] = e; },
  pecas: function (b, e) { return b.filter(function (x) { return x === e; }).length; },
  fim: function (b) {
    var C = this.cols, R = this.lins, linha = [], v = null;
    for (var i = 0; i < b.length; i++) [[1, 0], [0, 1], [1, 1], [-1, 1]].forEach(function (d) {
      var x = i % C + 3 * d[0], y = Math.floor(i / C) + 3 * d[1], q = [0, 1, 2, 3].map(function (k) { return i + k * (d[0] + d[1] * C); });
      if (b[i] != null && x >= 0 && x < C && y < R && q.every(function (z) { return b[z] === b[i]; })) { v = b[i]; linha = linha.concat(q); }
    });
    if (v != null) return { v: v, linha: linha, motivo: 'Quatro em linha.' };
    if (b.indexOf(null) >= 0) return null;
    var p = [this.pecas(b, 0), this.pecas(b, 1)];
    return { v: p[0] === p[1] ? null : p[0] > p[1] ? 0 : 1, motivo: 'O tabuleiro encheu sem quatro em linha. ' + (p[0] === p[1] ? 'As duas equipas têm as mesmas peças.' : 'Ganha quem tem mais peças.') };
  }
};
