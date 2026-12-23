/* =====================================================================
   MOTOR DE ARRASTAR: liga peças e sítios que já estão na página.
   Serve para qualquer página do site (os jogos estão em js/arrastar.js).

   var m = arrLigar({
     raiz:     elemento que contém tudo (as peças voam dentro dele, também em ecrã inteiro)
     pecas:    lista de <button> com a classe arr-peca
     alvos:    lista de elementos, de preferência <button> com a classe arr-alvo
     serve:    function (peca, alvo) devolve true se serve; se não, o texto da pista
     certo:    function (peca, alvo) põe o conteúdo da peça no sítio
     errado:   function (peca, alvo, pista) mostra a pista
     completo: function () já não há peças por pôr
     varias:   true se cada sítio recebe mais do que uma peça
   });
   m.tentar(peca, alvo) · m.escolher(peca ou null) · m.escolhida() · m.acabar(peca, alvo) · m.desligar()

   Também funciona sem arrastar: clicar na peça e depois no sítio (ou com o teclado).
   Classes que o motor põe: feita (peça posta), cheio (sítio ocupado), sel, fora, perto, nao
   e, na raiz, escolhida. Um sítio com a classe posto está fechado desde o início.
   Chamar desligar() antes de sair da página ou de recomeçar.
   ===================================================================== */
function arrLigar(o) {
  var sel = null, largar = null, ouvidos = [];
  function fechado(a) { return a.classList.contains('cheio') || a.classList.contains('posto'); }
  function feita(b) { return b.classList.contains('feita'); }
  function ouvir(el, t, f) { el.addEventListener(t, f); ouvidos.push([el, t, f]); }
  function escolher(b) {
    sel = b && !feita(b) ? b : null;
    o.pecas.forEach(function (x) { x.classList.toggle('sel', x === sel); });
    o.raiz.classList.toggle('escolhida', !!sel);
  }
  /* Dá a peça como posta e fecha o sítio, sem perguntar se serve. */
  function acabar(b, a) { b.classList.add('feita'); b.disabled = true; if (!o.varias) a.classList.add('cheio'); }
  /* Devolve true se a peça ficou no sítio. */
  function tentar(b, a) {
    if (feita(b) || fechado(a)) return false;
    escolher(null);
    var r = o.serve(b, a);
    if (r !== true) {
      a.classList.remove('nao'); void a.offsetWidth; a.classList.add('nao');
      setTimeout(function () { a.classList.remove('nao'); }, 700);
      if (o.errado) o.errado(b, a, r || '');
      return false;
    }
    acabar(b, a);
    if (o.certo) o.certo(b, a);
    if (o.completo && o.pecas.every(feita)) o.completo();
    return true;
  }
  /* O sítio debaixo do ponteiro ou, se não houver, aquele que a peça tapa mais. */
  function alvoEm(x, y, r) {
    var melhor = null, area = 0;
    o.alvos.forEach(function (a) {
      if (fechado(a)) return;
      var q = a.getBoundingClientRect();
      if (x >= q.left && x <= q.right && y >= q.top && y <= q.bottom) { melhor = a; area = Infinity; return; }
      var s = Math.max(0, Math.min(r.right, q.right) - Math.max(r.left, q.left)) * Math.max(0, Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top));
      if (s > area && s > 0.2 * Math.min((q.right - q.left) * (q.bottom - q.top), (r.right - r.left) * (r.bottom - r.top))) { melhor = a; area = s; }
    });
    return melhor;
  }
  /* Rato, dedo ou caneta: uma cópia da peça segue o ponteiro. */
  function pegar(e) {
    var b = this;
    if (e.button || largar || feita(b)) return;
    e.preventDefault(); b.focus({ preventScroll: true });
    var r = b.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, moveu = false, perto = null, id = e.pointerId, g = b.cloneNode(true);
    g.removeAttribute('id'); g.classList.remove('sel'); g.classList.add('arr-voa'); g.setAttribute('aria-hidden', 'true');
    g.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;font-size:' + getComputedStyle(b).fontSize;
    function marcar(a) { if (perto === a) return; if (perto) perto.classList.remove('perto'); perto = a; if (a) a.classList.add('perto'); }
    function mover(ev) {
      if (ev.pointerId !== id) return;
      var dx = ev.clientX - x0, dy = ev.clientY - y0;
      if (!moveu && Math.abs(dx) + Math.abs(dy) < 6) return;
      if (!moveu) { moveu = true; escolher(null); o.raiz.appendChild(g); b.classList.add('fora'); }
      g.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      marcar(alvoEm(ev.clientX, ev.clientY, { left: r.left + dx, top: r.top + dy, right: r.right + dx, bottom: r.bottom + dy }));
    }
    function limpar() { g.remove(); b.classList.remove('fora'); }
    function fim() {
      document.removeEventListener('pointermove', mover); document.removeEventListener('pointerup', solta); document.removeEventListener('pointercancel', cancela);
      marcar(null); largar = null;
    }
    function voltar() { g.classList.add('volta'); g.style.transform = 'none'; setTimeout(limpar, 260); }
    function solta(ev) {
      if (ev.pointerId !== id) return;
      var a = perto; fim();
      if (!moveu) { escolher(sel === b ? null : b); return; }
      if (a && tentar(b, a)) limpar(); else voltar();
    }
    function cancela(ev) { if (ev.pointerId !== id) return; fim(); if (moveu) voltar(); }
    largar = function () { fim(); limpar(); };
    document.addEventListener('pointermove', mover); document.addEventListener('pointerup', solta); document.addEventListener('pointercancel', cancela);
  }
  o.pecas.forEach(function (b) {
    ouvir(b, 'pointerdown', pegar);
    /* detail 0: Enter ou Espaço no teclado (com rato ou dedo, trata a função solta). */
    ouvir(b, 'click', function (e) { if (e.detail === 0) escolher(sel === b ? null : b); });
  });
  o.alvos.forEach(function (a) {
    ouvir(a, 'click', function () { if (sel) tentar(sel, a); });
    if (a.tagName !== 'BUTTON') ouvir(a, 'keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); a.click(); } });
  });
  ouvir(document, 'keydown', function (e) { if (e.key === 'Escape' && sel) escolher(null); });
  return {
    tentar: tentar, escolher: escolher, acabar: acabar, escolhida: function () { return sel; },
    desligar: function () { if (largar) largar(); escolher(null); ouvidos.forEach(function (x) { x[0].removeEventListener(x[1], x[2]); }); ouvidos = []; }
  };
}
