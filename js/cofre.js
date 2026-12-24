/* =====================================================================
   O COFRE SECRETO (#arrastar/cofre/<nível>), 7.º ano: localização relativa.
   Cada pista diz onde fica um lugar em relação a outro («a norte da escola»). O aluno clica
   nesse lugar do mapa e ganha um algarismo. Com quatro algarismos, o cofre abre: lá dentro
   está uma das imagens de Alcântara do Início (ALCANTARA, em js/app.js).
   Faz parte da página "Jogos": a barra, as mensagens e os níveis são os de js/arrastar.js
   e a entrada do jogo está em js/arrastar-dados.js (níveis com tipo 'cofre').
   As pistas não estão escritas: saem das posições verdadeiras dos lugares, por isso mudam
   de jogo para jogo. Com uma só direção, em cada pista aparecem apenas alguns lugares. Só entram pistas com um único lugar certo e uma direção bem clara
   (COF_CERTO e COF_FORA). Ao acrescentar um lugar, confirmar que cada nível continua com muitas.
   ===================================================================== */
/* lugares: [id, nome, artigo ('' se não tiver), emoji, x, y, lado do nome: d (direita), e (esquerda), c (cima), b (baixo), nome curto para o mapa]
   Em Lisboa as posições são [latitude, longitude]; em Portugal já são as do mapa (js/mapa-pt.js). */
var COF_MAPAS = {
  lisboa: {
    nome: 'Mapa de Lisboa e do rio Tejo', letra: 30, fonte: 'Mapa: © colaboradores do OpenStreetMap, simplificado',
    lugares: [
      ['escola', 'Escola Francisco de Arruda', 'a', '🏫', 38.7069, -9.1874, 'e', 'Escola'], ['belem', 'Torre de Belém', 'a', '⛵', 38.6917, -9.2160, 'b'],
      ['cristo', 'Cristo Rei', 'o', '⛪', 38.6783, -9.1713, 'd'], ['luz', 'Estádio da Luz', 'o', '⚽', 38.7527, -9.1847, 'e'],
      ['alvalade', 'Estádio de Alvalade', 'o', '⚽', 38.7612, -9.1608, 'e'], ['zoo', 'Jardim Zoológico', 'o', '🐘', 38.7451, -9.1717, 'd'],
      ['aeroporto', 'Aeroporto', 'o', '✈️', 38.7705, -9.1310, 'c'], ['oceanario', 'Oceanário', 'o', '🐟', 38.7635, -9.0937, 'e'],
      ['castelo', 'Castelo de São Jorge', 'o', '🏰', 38.7139, -9.1335, 'd', 'Castelo'], ['marques', 'Marquês de Pombal', 'o', '🦁', 38.7253, -9.1500, 'c']],
    base: function () {
      var m = window.COFRE_LISBOA;
      return { W: m.W, H: m.H, p: function (l) { return [(l[5] - m.proj[0]) * m.proj[2] * m.proj[3], (m.proj[1] - l[4]) * m.proj[3]]; }, rosa: [900, 660],
        svg: '<rect class="cf-terra" width="' + m.W + '" height="' + m.H + '"/><path class="cf-agua" d="' + m.agua + '"/><path class="cf-ponte" d="' + m.pontes + '"/><text class="cf-rio" x="730" y="700">Rio Tejo</text>' };
    }
  },
  portugal: {
    nome: 'Mapa de Portugal continental', letra: 25, fonte: 'Mapa: CAOP (DGT) e Natural Earth',
    lugares: [
      ['porto', 'Porto', 'o', '', 148.4, 159.3, 'd'], ['braganca', 'Bragança', '', '', 346.4, 68.4, 'b'], ['viseu', 'Viseu', '', '', 222.8, 227.5, 'c'],
      ['guarda', 'Guarda', 'a', '', 291.8, 244.1, 'd'], ['coimbra', 'Coimbra', '', '', 167.8, 289.8, 'd'], ['cbranco', 'Castelo Branco', '', '', 267.8, 343.0, 'b'],
      ['lisboa', 'Lisboa', '', '', 92.0, 495.5, 'd'], ['evora', 'Évora', '', '', 223.4, 516.4, 'd'], ['beja', 'Beja', '', '', 228.3, 593.4, 'd'], ['faro', 'Faro', '', '', 220.6, 731.3, 'c']],
    base: function () {
      var m = window.GEO_PT.portugal, d = function (l, c) { return l.map(function (r) { return '<path class="' + c + '" d="' + r.d + '"/>'; }).join(''); };
      return { W: m.W, H: m.H, p: function (l) { return [l[4], l[5]]; }, rosa: [62, 96],
        svg: '<rect class="cf-agua" width="' + m.W + '" height="' + m.H + '"/>' + d(m.viz, 'cf-viz') + d(m.regioes, 'cf-terra') };
    }
  }
};
var COF_RUMO = ['norte', 'nordeste', 'este', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'];
/* Em graus: o lugar certo está quase em cima da direção; os outros ficam longe dela. */
var COF_CERTO = 14, COF_FORA = 31;
var COF = { mapa: null, base: null, n: null, pistas: [], i: 0, erros: 0, feito: false };

/* Ângulo de a para b: 0 é norte e 90 é este. */
function cofAngulo(a, b) { var p = COF.base.p(a), q = COF.base.p(b); return (Math.atan2(q[0] - p[0], p[1] - q[1]) * 180 / Math.PI + 360) % 360; }
function cofRumo(a, b) { return Math.round(cofAngulo(a, b) / 45) % 8; }
function cofDesvio(a, b, r) { var d = Math.abs(cofAngulo(a, b) - r * 45); return Math.min(d, 360 - d); }
function cofO(l) { return (l[2] ? l[2] + ' ' : '') + l[1]; }
function cofDo(l) { return (l[2] ? 'd' + l[2] : 'de') + ' ' + l[1]; }
function cofMai(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

/* Todas as pistas boas do nível: { certo, refs: [[lugar de referência, rumo]] }. */
function cofPistas(m, quantas) {
  var L = m.lugares, l = [];
  L.forEach(function (certo) {
    var bons = [];
    L.forEach(function (ref) { if (ref !== certo) { var r = cofRumo(ref, certo); if (cofDesvio(ref, certo, r) <= COF_CERTO) bons.push([ref, r]); } });
    /* Os lugares que também podiam servir para esta pista. */
    var sobram = function (x) { return L.filter(function (o) { return o !== certo && o !== x[0] && cofDesvio(x[0], o, x[1]) < COF_FORA; }); };
    /* Uma direção: no mapa ficam só o ponto de partida, o lugar certo e quatro que não servem. */
    if (quantas === 1) return bons.forEach(function (x) {
      var perto = sobram(x), outros = L.filter(function (o) { return o !== certo && o !== x[0] && perto.indexOf(o) < 0; });
      if (outros.length > 3) l.push({ certo: certo, refs: [x], outros: outros });
    });
    /* Duas pistas: uma sozinha pode não chegar, mas as duas juntas só dão um lugar. */
    bons.forEach(function (x, i) { bons.slice(i + 1).forEach(function (y) {
      var a = sobram(x), b = sobram(y);
      if (x[1] !== y[1] && a.length + b.length && !a.some(function (o) { return b.indexOf(o) >= 0; })) l.push({ certo: certo, refs: [x, y] });
    }); });
  });
  return l;
}
/* Quatro lugares diferentes e, se der, sem repetir direções. */
function cofSortear(m, quantas) {
  var l = baralhar(cofPistas(m, quantas)), s = [], usa = {};
  [true, false].forEach(function (variar) { l.forEach(function (p) {
    if (s.length > 3 || s.some(function (x) { return x.certo === p.certo; }) || (variar && p.refs.some(function (r) { return usa[r[1]]; }))) return;
    s.push(p); p.refs.forEach(function (r) { usa[r[1]] = 1; });
  }); });
  var alg = baralhar([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  return s.map(function (p, i) { return { certo: p.certo, refs: p.refs, alg: alg[i], dada: false, ver: p.outros ? baralhar(p.outros).slice(0, 4).concat([p.certo, p.refs[0][0]]) : m.lugares }; });
}

function cofRosa(x, y, r, grande) {
  var s = '';
  for (var i = 0; i < 8; i++) {
    var a = i * Math.PI / 4, q = r * (i % 2 ? .72 : 1), t = r * (i % 2 ? 1 : 1.2), sx = Math.sin(a), cy = -Math.cos(a);
    s += '<path' + (i ? '' : ' class="n"') + ' d="M' + [[0, 0], [q * .3 * Math.sin(a - .4), -q * .3 * Math.cos(a - .4)], [q * sx, q * cy], [q * .3 * Math.sin(a + .4), -q * .3 * Math.cos(a + .4)]].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join('L') + 'Z"/>' +
      '<text x="' + (t * sx).toFixed(1) + '" y="' + (t * cy + r * .1).toFixed(1) + '" font-size="' + r * (i % 2 ? .24 : .34) + '">' + ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][i] + '</text>';
  }
  return '<g class="cf-rosa' + (grande ? ' sobre' : '') + '" transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
}

function cofCofre() {
  var c = '';
  for (var i = 0; i < 12; i++) c += '<path d="M0,-34V-29" transform="rotate(' + i * 30 + ')"/>';
  return '<div class="cf-cofre" id="cfCofre"><div class="cf-dentro" aria-hidden="true">✨</div><div class="cf-porta"><div class="cf-visor" id="cfVisor"></div>' +
    '<svg viewBox="-60 -44 120 88" aria-hidden="true"><circle class="a" r="40"/><g class="cf-roda" id="cfRoda"><circle class="b" r="27"/>' + c + '<path class="c" d="M0,-24V24M-24,0H24"/><circle class="d" r="8"/></g></svg></div></div>';
}

function cofComecar(el, n) {
  var m = COF_MAPAS[n.mapa], b = COF.base = m.base(), f = m.letra;
  COF.mapa = m; COF.n = n; COF.i = 0; COF.pistas = cofSortear(m, n.quantas);
  el.innerHTML = arrBarra('Mostrar resposta') +
    '<div class="cf-corpo"><div class="arr-palco cf-palco"><div class="arr-caixa" style="--rz:' + b.W / b.H + '"><svg class="cf-mapa" id="cfMapa" style="--rz:' + b.W / b.H + ';--l:' + f + 'px" viewBox="0 0 ' + b.W + ' ' + b.H + '" role="group" aria-label="' + esc(m.nome) + '">' + b.svg +
    (n.ajuda ? '' : cofRosa(b.rosa[0], b.rosa[1], f * 1.7)) + '<g id="cfAjuda"></g>' + m.lugares.map(function (l, i) {
      var p = b.p(l), r = l[3] ? f * .82 : f * .42, lado = l[6], tx = lado === 'd' ? r + f * .25 : lado === 'e' ? -r - f * .25 : 0, ty = lado === 'c' ? -r - f * .3 : lado === 'b' ? r + f * .95 : f * .34;
      return '<g class="cf-lugar" data-l="' + i + '" tabindex="0" role="button" aria-label="' + esc(l[1]) + '" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')"><circle class="toque" r="' + f * 1.25 + '"/><circle class="pino" r="' + r.toFixed(1) + '"/>' + (l[3] ? '<text class="ic" y="' + f * .34 + '" aria-hidden="true">' + l[3] + '</text>' : '') +
        '<text class="nome ' + lado + '" x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '">' + esc(l[7] || l[1]) + '</text></g>';
    }).join('') + '<text class="cf-fonte" x="' + (b.W - 8) + '" y="' + (b.H - 9) + '" font-size="' + f * .5 + '">' + esc(m.fonte) + '</text></svg></div></div>' +
    '<div class="cf-lado"><div class="cf-pista" id="cfPista" aria-live="polite"></div>' + cofCofre() + '</div></div>' +
    '<div class="arr-pe"><p id="arrMsg" role="status" aria-live="polite"></p><button class="btn p" id="cfSeg" hidden></button><span id="arrConta"></span></div>';
  arrBarraLigar(el, function () { cofResolver(true); });
  ARR.motor = { desligar: function () {} };
  $$('#cfMapa .cf-lugar').forEach(function (g) {
    var ir = function () { cofEscolher(m.lugares[+g.dataset.l], g); };
    g.addEventListener('click', ir);
    /* preventDefault: sem isto, o mesmo Enter carregava logo na "Pista seguinte". */
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(); } });
  });
  cofPista();
}

function cofPista() {
  var p = COF.pistas[COF.i];
  COF.feito = false; COF.erros = 0;
  $('#cfPista').innerHTML = '<small>Pista ' + (COF.i + 1) + '</small><p>O lugar secreto fica ' + p.refs.map(function (r) { return 'a <b>' + COF_RUMO[r[1]] + '</b> ' + esc(cofDo(r[0])); }).join(' <em>e</em> ') + '.</p>';
  $('#cfAjuda').innerHTML = COF.n.ajuda ? cofAjuda(p) : '';
  cofMarcar(p.refs.map(function (r) { return r[0]; }), 'ref');
  cofMarcar(COF.mapa.lugares.filter(function (l) { return p.ver.indexOf(l) < 0; }), 'escondido');
  cofMarcar([], 'sim'); $$('.cf-lugar.fora').forEach(function (g) { g.classList.remove('fora'); });
  $('#cfSeg').hidden = true; $('#arrSol').disabled = false;
  cofVisor(); arrMsg('', COF.n.pede);
}
function cofAjuda(p) { return p.refs.map(function (r) { var q = COF.base.p(r[0]); return cofRosa(q[0], q[1], COF.mapa.letra * 3.1, true); }).join(''); }
function cofMarcar(l, cls) { $$('.cf-lugar').forEach(function (g) { g.classList.toggle(cls, l.indexOf(COF.mapa.lugares[+g.dataset.l]) >= 0); }); }
function cofVisor() {
  $('#cfVisor').innerHTML = COF.pistas.map(function (p, i) { var tem = i < COF.i || (i === COF.i && COF.feito); return '<span class="' + (tem ? (p.dada ? 'dada' : 'on') : i === COF.i ? 'vez' : '') + '">' + (tem ? p.alg : '?') + '</span>'; }).join('');
  $('#cfRoda').style.transform = 'rotate(' + (COF.i + (COF.feito ? 1 : 0)) * 90 + 'deg)';
  $('#arrConta').textContent = 'Pista ' + (COF.i + 1) + ' de ' + COF.pistas.length;
}

/* A mensagem diz onde fica o lugar escolhido, para o aluno comparar com a pista. */
function cofErro(l, p) {
  if (p.refs.some(function (r) { return r[0] === l; })) return cofMai(cofO(l)) + ' é o ponto de partida. A partir daí, procura a ' + COF_RUMO[p.refs.filter(function (r) { return r[0] === l; })[0][1]] + '.';
  /* Com duas pistas, pode ter acertado numa. */
  var certa = p.refs.filter(function (r) { return cofRumo(r[0], l) === r[1]; })[0], falha = p.refs.filter(function (r) { return cofRumo(r[0], l) !== r[1]; })[0];
  if (!falha) return 'Está perto, mas há um lugar que fica mais na direção certa.';
  /* Quando a direção não é clara (fica entre duas), diz só que não é a da pista. */
  var r = cofRumo(falha[0], l), clara = cofDesvio(falha[0], l, r) <= COF_CERTO;
  return cofMai(cofO(l)) + (clara ? ' fica a ' + COF_RUMO[r] : ' não fica a ' + COF_RUMO[falha[1]]) + ' ' + cofDo(falha[0]) + '. ' + (certa ? 'A outra pista está certa. ' : '') + 'Procura a ' + COF_RUMO[falha[1]] + '.';
}
function cofEscolher(l, g) {
  if (COF.feito) return;
  var p = COF.pistas[COF.i];
  if (l === p.certo) return cofResolver(false);
  COF.erros++; arrMsg('errado', cofErro(l, p));
  g.classList.add('nao'); setTimeout(function () { g.classList.remove('nao'); }, 700);
  if (p.refs.every(function (r) { return r[0] !== l; })) g.classList.add('fora');
  /* Ao segundo erro, o mapa mostra para que lado procurar. Com duas direções, é onde as duas manchas se juntam. */
  if (COF.erros === 2) $('#cfAjuda').insertAdjacentHTML('afterbegin', p.refs.map(function (r) {
    var q = COF.base.p(r[0]), lado = function (g) { var a = (r[1] * 45 + g) * Math.PI / 180; return (q[0] + 2000 * Math.sin(a)).toFixed(0) + ',' + (q[1] - 2000 * Math.cos(a)).toFixed(0); };
    return '<path class="cf-zona" d="M' + q.join(',') + 'L' + lado(-22.5) + 'L' + lado(22.5) + 'Z"/>';
  }).join(''));
}

function cofResolver(dada) {
  if (COF.feito) return;
  var p = COF.pistas[COF.i], ultimo = COF.i === COF.pistas.length - 1, m = $('#arrMsg'), b = $('#cfSeg');
  COF.feito = true; p.dada = dada; $('#arrSol').disabled = true;
  cofMarcar([p.certo], 'sim'); cofVisor();
  $('#cfAjuda').innerHTML = p.refs.map(function (r) { var a = COF.base.p(r[0]), c = COF.base.p(p.certo); return '<path class="cf-linha" d="M' + a.join(',') + 'L' + c.join(',') + '"/>'; }).join('');
  m.className = dada ? '' : 'certo';
  m.innerHTML = '<b>' + (dada ? 'Resposta:' : 'Certo!') + '</b> ' + 'É ' + esc(cofO(p.certo)) + '. Algarismo do cofre: <b>' + p.alg + '</b>.';
  b.hidden = false; b.textContent = ultimo ? '🔓 Abrir o cofre' : 'Pista seguinte →';
  b.onclick = ultimo ? cofAbrir : function () { COF.i++; cofPista(); };
  b.focus({ preventScroll: true });
}

function cofAbrir() {
  var f = baralhar(ALCANTARA)[0], seg = ARR.jogo.niveis[ARR.nivel + 1], m = $('#arrMsg'), cofre = $('#cfCofre'), b = $('#cfSeg');
  b.hidden = true; cofre.classList.add('aberto');
  $('#cfPista').innerHTML = '<small>Cofre aberto!</small><p>Código: <b>' + COF.pistas.map(function (p) { return p.alg; }).join(' ') + '</b></p>';
  m.className = 'certo'; m.innerHTML = '<b>Abriram o cofre!</b> Lá dentro estava uma imagem de Alcântara.';
  b.textContent = seg ? 'Seguinte: ' + seg.n + ' →' : 'Jogar outra vez';
  b.onclick = function () { if (seg) arrNivel(ARR.nivel + 1); else arrComecar(); };
  /* Dá tempo para ver a porta abrir. Se entretanto recomeçarem o jogo, não faz nada. */
  setTimeout(function () {
    if (!cofre.isConnected) return;
    $('.cf-palco').innerHTML = '<figure class="cf-tesouro"><img src="img/inicio/' + f.id + '.jpg" alt="' + esc(f.alt) + '"><figcaption><b>Alcântara: ' + esc(f.n.charAt(0).toLowerCase() + f.n.slice(1)) + '</b><span>' + esc(f.q) + '</span><small>' + creditoFoto(f.foto) + '</small></figcaption></figure>';
    b.hidden = false; b.focus({ preventScroll: true });
  }, 1300);
}
