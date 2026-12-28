/* =====================================================================
   JOGO «COMPLETA O APONTAMENTO» (7.º e 8.º ano), na página "Jogos".
     #arrastar/apontamento              escolher a parte (com o filtro por ano e tema)
     #arrastar/apontamento/<id>/<nível> o jogo: uma parte do Caderno com espaços
   Não tem conteúdos próprios: o texto é o do Caderno e as palavras são as de LACUNAS
   (js/caderno-espacos.js). No nível 2 há palavras a mais, tiradas das definições de
   outros capítulos do mesmo ano. No fim fica o texto do Caderno, igual, para a turma copiar.
   A barra, as mensagens e os níveis são os de js/arrastar.js.
   ===================================================================== */
var APO = { quantas: 3 };

function apoTema(x) {
  var pre = x.p.id.split('-')[0];
  return TEMAS.filter(function (t) { return t.ano === x.t.ano && (t.pre || []).indexOf(pre) >= 0; }).map(function (t) { return t.id; });
}
function apoItens() { return cadPartes().map(function (x) { return { x: x, anos: [x.t.ano], temas: apoTema(x) }; }); }
/* A parte do Caderno com a forma de um jogo, para usar a barra e os níveis dos outros. */
function apoJogo(x) {
  return { id: 'apontamento/' + x.p.id, t: x.p.t, lista: '#arrastar/apontamento', x: x, niveis: [
    { n: 'Palavras certas', tipo: 'texto', pede: 'Arrasta cada palavra para o seu espaço.' },
    { n: 'Palavras a mais', tipo: 'texto', mais: true, pede: 'Arrasta as palavras para os espaços. Atenção: há ' + APO.quantas + ' a mais.' }] };
}
/* resto: o que vem no endereço a seguir a "apontamento" */
function renderApontamento(app, resto) {
  var x = cadPartes().filter(function (y) { return y.p.id === resto[0]; })[0];
  if (x) return arrAbrir(app, apoJogo(x), +resto[1] === 2 ? 1 : 0);
  var itens = apoItens(), l = itens.filter(function (i) { return filtroPassa(i.anos, i.temas); }), abertos = !!FILTRO.tema;
  app.innerHTML = '<div class="wrap sec cad-ind"><div class="mapas-topo"><h1>Completa o apontamento</h1><a class="btn o" href="#arrastar">← Jogos</a></div>' +
    '<p class="imp-intro">Escolhe a parte da matéria. Aparece o apontamento do Caderno com espaços e os alunos arrastam as palavras para o sítio certo. No fim fica o texto completo, para a turma passar.</p>' +
    filtroHtml(itens) + (l.length ? '' : filtroVazio('apontamentos')) + '<div class="cad-temas">' + CADERNO.map(function (t) {
      var subs = t.sub.map(function (s) {
        var ps = l.filter(function (i) { return i.x.s === s; }); if (!ps.length) return '';
        return '<details class="cad-sub"' + (abertos ? ' open' : '') + '><summary>' + s.n + '. ' + esc(s.nome) + '</summary><ul class="cad-lista">' + ps.map(function (i) {
          return '<li><a href="#arrastar/apontamento/' + i.x.p.id + '/1"><span>' + esc(i.x.p.t) + '</span><span class="pg">' + espParte(i.x.p, false).ordem.length + ' palavras</span></a>' + favBt('completa:' + i.x.p.id, 'Completa: ' + i.x.p.t) + '</li>';
        }).join('') + '</ul></details>';
      }).join('');
      return subs && '<section><h2><small>' + t.ano + '.º ano · ' + t.tema + '</small>' + esc(t.nome) + '</h2>' + subs + '</section>';
    }).join('') + '</div></div>';
  filtroLigar(app, function () { renderApontamento(app, []); });
}

/* Palavras a mais: nomes de definições de outros capítulos do mesmo ano, que não aparecem neste texto. */
function apoMais(x) {
  var texto = JSON.stringify(x.p).toLowerCase(), l = [];
  cadPartes().forEach(function (y) {
    if (y.t.ano !== x.t.ano || y.s === x.s) return;
    y.p.b.forEach(function (b) {
      if (b[0] !== 'd') return;
      var w = b[1].replace(/\s*\([^)]*\)$/, '');
      if (w.length <= 18 && texto.indexOf(w.toLowerCase()) < 0 && l.indexOf(w) < 0) l.push(w);
    });
  });
  return baralhar(l).slice(0, APO.quantas);
}

function apoComecar(el, n) {
  var jogo = ARR.jogo, x = jogo.x, pal = espParte(x.p, false).ordem, total = pal.length, feitas = 0;
  var j = { id: x.p.id, pal: pal }, todas = pal.concat(n.mais ? apoMais(x) : []);
  var folha = '<h2 class="cad-tit">' + cadTexto(x.p.t) + '</h2>' + espParte(x.p, false, function (w, i) {
    return '<button type="button" class="arr-alvo esp-b" data-k="' + i + '" aria-label="Espaço ' + (i + 1) + '" style="min-width:' + Math.max(4, w.length * .6 + 1.2).toFixed(1) + 'em">&#8203;</button>';
  }).html;
  el.innerHTML = arrBarra('Ver solução') + '<div class="arr-corpo texto"><div class="arr-palco"><article class="cad-folha" id="apoFolha">' + folha + '</article></div>' +
    '<div class="arr-lista' + (todas.length > 9 ? ' cheia' : '') + '" aria-label="Palavras">' + baralhar(todas.map(function (_, i) { return i; })).map(function (i) { return '<button type="button" class="arr-peca" data-i="' + i + '">' + esc(todas[i]) + '</button>'; }).join('') +
    '</div></div><div class="arr-pe"><p id="arrMsg" role="status" aria-live="polite"></p><span id="arrConta"></span></div>';
  var conta = function () { $('#arrConta').textContent = feitas + ' de ' + total; };
  var espaco = function (i) { return $('.esp-b[data-k="' + i + '"]', el); };
  var por = function (i, cls) { var a = espaco(i); a.textContent = pal[i]; a.setAttribute('aria-label', pal[i]); if (cls) a.classList.add(cls); feitas++; conta(); };
  var fim = function (solucao) {
    $('#arrSol').disabled = true; ARR.motor.escolher(null);
    /* As palavras a mais saem e fica só o texto do Caderno, com a letra maior. */
    var mostra = function () {
      if (ARR.jogo !== jogo || !el.contains(corpo)) return;
      corpo.classList.add('feito'); $('#apoFolha').innerHTML = cadFolha(x.p); apoAjustar();
      var l = cadPartes().filter(function (y) { return y.t.ano === x.t.ano; }), seg = l[l.indexOf(l.filter(function (y) { return y.p === x.p; })[0]) + 1], m = $('#arrMsg');
      m.className = solucao ? '' : 'certo';
      m.innerHTML = '<b>' + (solucao ? 'Solução.' : 'Está completo!') + '</b> Agora passem para o caderno. ' + (seg ? '<button class="btn p s" id="arrSeg">Seguinte: ' + esc(seg.p.t) + ' →</button>' : '');
      if (seg) $('#arrSeg').onclick = function () { ARR.jogo = apoJogo(seg); arrNivel(ARR.nivel); };
    }, corpo = $('.arr-corpo', el);
    setTimeout(mostra, solucao ? 0 : 1200);
  };
  arrMsg('', n.pede); conta();
  arrBarraLigar(el, function () { fim(true); $('#arrConta').textContent = ''; });
  ARR.motor = arrLigar({
    raiz: el, pecas: $$('.arr-peca', el), alvos: $$('.esp-b', el),
    serve: function (b, a) {
      var i = +b.dataset.i, k = +a.dataset.k;
      return i >= total ? 'Essa palavra é de outra matéria.' : espServe(j, i, k) || espPista(pal[k]);
    },
    certo: function (b, a) {
      var i = +b.dataset.i;
      /* Se a palavra também servia noutro espaço, vai para o dela: o texto final é o do Caderno. */
      if (+a.dataset.k !== i) { a.classList.remove('cheio'); espaco(i).classList.add('cheio'); }
      por(i); arrMsg('certo', pal[i] + '.');
      if (feitas === total) fim(false);
    },
    errado: function (b, a, pista) { arrMsg('errado', pista); }
  });
  apoAjustar();
}
/* A maior letra com que o texto cabe no espaço sem deslizar (no telemóvel desliza-se). */
function apoAjustar() {
  var f = $('#apoFolha'); if (!f) return;
  f.style.fontSize = '';
  if (window.innerWidth <= 800) return;
  var p = f.parentNode, a = 16, b = 44;
  while (a < b) { var m = Math.ceil((a + b) / 2); f.style.fontSize = m + 'px'; if (f.scrollHeight <= p.clientHeight && f.scrollWidth <= p.clientWidth) a = m; else b = m - 1; }
  f.style.fontSize = a + 'px';
}
window.addEventListener('resize', apoAjustar);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(apoAjustar);
