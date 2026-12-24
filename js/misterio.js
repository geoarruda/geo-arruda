/* =====================================================================
   IMAGEM MISTÉRIO (#arrastar/misterio-7/<tema> e #arrastar/misterio-8/<tema>)
   Uma fotografia ou vista de satélite está tapada com quadrados numerados. Os alunos,
   sentados, dizem um número; o professor destapa-o. A turma diz o que é e porquê.
   Ajudas, uma de cada vez: duas pistas e, no fim, três hipóteses.
   Quando a imagem aparece toda: o nome, o sítio no planisfério, como se descobria e uma pergunta curta.
   Faz parte da página "Jogos": a barra, as mensagens e os níveis (aqui, os temas) são os de
   js/arrastar.js, e a entrada do jogo está em js/arrastar-dados.js (níveis com tipo 'misterio').
   As imagens e os textos estão em js/misterio-dados.js.
   ===================================================================== */
var MIS = { lista: [], i: 0, ajudas: 0, feito: false };

/* Uma imagem com "lugar" usa a fotografia e o crédito da página Lugares. */
function misFoto(x) {
  var l = x.lugar && LUGARES.filter(function (y) { return y.id === x.lugar; })[0];
  return l ? { src: 'img/lugares/' + l.id + '.jpg', alt: l.alt, foto: l.foto, lat: l.lat, lon: l.lon } : { src: 'img/misterio/' + x.id + '.jpg', alt: x.alt, foto: x.foto, lat: x.lat, lon: x.lon };
}

function misComecar(el, n) {
  MIS.lista = baralhar(MISTERIO.filter(function (x) { return x.tema === n.tema; })); MIS.i = 0;
  el.innerHTML = arrBarra('Mostrar a imagem') + defsMini() +
    '<div class="mi-corpo"><div class="arr-palco" id="miPalco"></div><div class="mi-lado" id="miLado"></div></div>' +
    '<div class="arr-pe"><p id="arrMsg" role="status" aria-live="polite"></p><button class="btn p" id="miSeg" hidden></button><span id="arrConta"></span></div>';
  arrBarraLigar(el, function () { misMostrar(false); });
  ARR.motor = { desligar: function () {} };
  misImagem();
}

function misImagem() {
  var x = MIS.lista[MIS.i], f = misFoto(x), rz = x.tam[0] / x.tam[1], c = rz > 1.15 ? 4 : 3, l = rz < 0.87 ? 4 : 3, q = '';
  MIS.ajudas = 0; MIS.feito = false;
  for (var i = 1; i <= c * l; i++) q += '<button type="button" class="mi-q' + ((Math.ceil(i / c) + i - (Math.ceil(i / c) - 1) * c) % 2 ? ' b' : '') + '" data-q="' + i + '" aria-label="Destapar o quadrado ' + i + '">' + i + '</button>';
  $('#miPalco').innerHTML = '<div class="arr-caixa" style="--rz:' + rz + '"><div class="mi-fig"><img id="miImg" src="' + f.src + '" width="' + x.tam[0] + '" height="' + x.tam[1] + '" alt="Imagem tapada" draggable="false"><div class="mi-grelha" style="--c:' + c + ';--l:' + l + '">' + q + '</div></div></div>';
  $('#miLado').innerHTML = '<div class="mi-pede"><p>' + esc(x.p) + '</p><small>«Acho que é… porque vejo…»</small></div>' +
    '<div class="mi-pistas" id="miPistas" aria-live="polite"></div>' +
    '<div class="mi-botoes"><button class="btn p" id="miUm">Destapar um quadrado</button><button class="btn o" id="miAjuda">Dar uma pista</button></div>';
  $$('.mi-q').forEach(function (b) { b.onclick = function () { misDestapar(b); }; });
  $('#miUm').onclick = function () {
    /* Os quadrados que mais revelam (x.fim) ficam para o fim. */
    var t = baralhar($$('.mi-q:not(.fora)')), bons = t.filter(function (b) { return x.fim.indexOf(+b.dataset.q) < 0; });
    if (t.length) misDestapar(bons[0] || t[0]);
  };
  $('#miAjuda').onclick = misAjuda;
  $('#miSeg').hidden = true; $('#arrSol').disabled = false;
  $('#arrConta').textContent = 'Imagem ' + (MIS.i + 1) + ' de ' + MIS.lista.length;
  arrMsg('', 'Escolham um número. Vejam o que aparece e digam o que acham que é.');
  $('#miImg').onerror = function () { arrMsg('', 'Esta imagem não abriu. Confirma a ligação à internet e carrega em Recomeçar.'); };
  /* A imagem seguinte vai sendo carregada, para não haver espera na aula. */
  if (MIS.lista[MIS.i + 1]) new Image().src = misFoto(MIS.lista[MIS.i + 1]).src;
}

function misDestapar(b) {
  if (MIS.feito) return;
  b.classList.add('fora'); b.disabled = true;
  if (!$('.mi-q:not(.fora)')) misMostrar(false);
}

/* 1.ª e 2.ª ajuda: pistas. 3.ª: três hipóteses. */
function misAjuda() {
  var x = MIS.lista[MIS.i], n = MIS.ajudas++, p = $('#miPistas');
  if (n < 2) p.insertAdjacentHTML('beforeend', '<p><b>Pista ' + (n + 1) + '.</b> ' + esc(x.pistas[n]) + '</p>');
  if (n === 1) $('#miAjuda').textContent = 'Dar três hipóteses';
  if (n < 2) return;
  $('#miAjuda').hidden = true;
  p.insertAdjacentHTML('beforeend', '<div class="mi-hip">' + baralhar([[x.n, 1]].concat(x.h.map(function (h) { return [h, 0]; }))).map(function (h) { return '<button class="btn o" data-h="' + h[1] + '">' + esc(h[0]) + '</button>'; }).join('') + '</div>');
  $$('[data-h]', p).forEach(function (b) {
    b.onclick = function () {
      if (b.dataset.h === '1') return misMostrar(true);
      b.disabled = true; b.classList.add('nao'); arrMsg('errado', x.pistas[1]);
    };
  });
}

function misMostrar(certo) {
  if (MIS.feito) return;
  var x = MIS.lista[MIS.i], f = misFoto(x), ultima = MIS.i === MIS.lista.length - 1, seg = ARR.jogo.niveis[ARR.nivel + 1], b = $('#miSeg'), m = $('#arrMsg');
  MIS.feito = true; $('#arrSol').disabled = true;
  $$('.mi-q').forEach(function (q) { q.classList.add('fora'); q.disabled = true; });
  $('#miImg').alt = f.alt;
  $('#miLado').innerHTML = '<div class="mi-res"><h2>' + esc(x.n) + '</h2><p class="mi-onde">' + esc(x.onde) + '</p>' + miniMapa({ lat: f.lat, lon: f.lon }) + '<p><b>Como se descobre?</b> ' + esc(x.ver) + '</p></div>' +
    '<div class="mi-perg"><p>' + esc(x.q) + '</p><button class="btn p s" id="miResp">Ver resposta</button></div><p class="mi-cred">' + creditoFoto(f.foto) + '</p>';
  $('#miResp').onclick = function () { $('#miResp').outerHTML = '<p class="mi-r" role="status">' + esc(x.r) + '</p>'; };
  m.className = certo ? 'certo' : ''; m.innerHTML = (certo ? '<b>Certo!</b> ' : '') + 'Agora respondam à pergunta.';
  b.hidden = false; b.textContent = !ultima ? 'Imagem seguinte →' : seg ? 'Seguinte: ' + seg.n + ' →' : 'Jogar outra vez';
  b.onclick = function () { if (!ultima) { MIS.i++; misImagem(); } else if (seg) arrNivel(ARR.nivel + 1); else arrComecar(); };
}
