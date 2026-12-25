/* =====================================================================
   JOGO DO GALO (#arrastar/galo), pedido pelo Nuno em 24/12/2026.
   Aqui está só o tabuleiro. As perguntas, as vezes e o que fica guardado
   são de js/duelo.js e servem para outros jogos de equipa contra equipa.
   b: nove casas, com 0, 1 ou null.
   ===================================================================== */
DUELOS.galo = {
  t: 'Jogo do galo', ic: '❌',
  d: 'Uma equipa contra a outra. Quem acerta as perguntas põe uma peça. Escolhes a matéria que pode sair, há sempre cultura geral à mistura e as perguntas têm a mesma dificuldade para as duas equipas.',
  linhas: [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]],
  como: function (regra) {
    return [
      ['💬', 'A equipa conversa.', 'O porta-voz diz a resposta em voz alta.'],
      ['✅', regra === 3 ? 'Três certas: põem uma peça.' : 'Duas certas em três: põem uma peça.', regra === 3 ? 'Se falharem uma, passa a vez.' : 'Se falharem duas, passa a vez.'],
      ['🏆', 'Três peças em linha: ganham.', 'Olhem para o tabuleiro e pensem já onde vão jogar.']
    ];
  },
  peca: function (e) { return '<svg class="ga-p p' + e + '" viewBox="0 0 100 100" aria-hidden="true">' + (e ? '<circle cx="50" cy="50" r="32"/>' : '<path d="M20 20L80 80M80 20L20 80"/>') + '</svg>'; },
  novo: function () { return [null, null, null, null, null, null, null, null, null]; },
  html: function (b, f, posta) {
    var l = f && f.linha, P = this;
    return '<div class="ga-g">' + b.map(function (x, i) {
      return '<button type="button" data-casa="' + i + '" class="' + (x == null ? '' : 'cheia') + (l && l.indexOf(i) >= 0 ? ' linha' : '') + (i === posta ? ' ult' : '') + '" aria-label="Casa ' + (i + 1) + (x == null ? ', vazia' : x ? ', bola' : ', cruz') + '">' + (x == null ? '<span>' + (i + 1) + '</span>' : P.peca(x)) + '</button>';
    }).join('') + '</div>';
  },
  jogar: function (b, i, e) { b[i] = e; },
  pecas: function (b, e) { return b.filter(function (x) { return x === e; }).length; },
  fim: function (b) {
    var l = this.linhas.filter(function (y) { return b[y[0]] != null && b[y[0]] === b[y[1]] && b[y[0]] === b[y[2]]; });
    if (l.length) return { v: b[l[0][0]], linha: [].concat.apply([], l), motivo: 'Três em linha.' };
    if (b.indexOf(null) >= 0) return null;
    return { v: this.pecas(b, 0) > this.pecas(b, 1) ? 0 : 1, motivo: 'Ninguém fez três em linha. Ganha quem tem mais peças.' };
  }
};
