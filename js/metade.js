/* =====================================================================
   «METADE DO PAÍS» (#arrastar/metade/1), 8.º ano, na página "Jogos".
   Três momentos, sempre com um só botão principal em baixo:
     1. apostar   cada equipa diz quantos concelhos juntam metade da população
     2. acender   o mapa acende os concelhos, do que tem mais gente para o que tem menos,
                  e pára em metade; as apostas baixas vão ficando para trás
     3. concluir  três perguntas (litoral, Lisboa e Porto, porquê) e a frase para o caderno
   Só Portugal continental, com a população de cada concelho que já está em js/portugal-dados.js
   (camada «densidade»). O número certo é calculado, não está escrito. As definições são as do Caderno.
   Se os dados mudarem, confirmar MET_AM (áreas metropolitanas) e MET_INTERIOR.
   As apostas não se guardam.
   ===================================================================== */
var MET_AM = {
  l: ['Lisboa', 'Sintra', 'Cascais', 'Loures', 'Almada', 'Amadora', 'Oeiras', 'Seixal', 'Odivelas', 'Vila Franca de Xira', 'Setúbal', 'Mafra'],
  p: ['Vila Nova de Gaia', 'Porto', 'Matosinhos', 'Gondomar', 'Maia', 'Santa Maria da Feira', 'Valongo']
};
var MET_INTERIOR = 'Viseu';
/* As duas janelas ampliadas: [nome, zona do mapa] */
var MET_ZOOM = [['Zona do Porto', '118 110 92 92'], ['Zona de Lisboa', '46 440 118 104']];
var MET_PERG = [
  { p: 'Estes concelhos ficam quase todos no litoral ou no interior?', ops: ['No litoral', 'No interior'], pista: 'Litoral é junto ao mar. Olha para o lado do oceano.' },
  { p: 'À volta de que duas cidades há mais concelhos acesos?', ops: ['Coimbra e Faro', 'Lisboa e Porto', 'Braga e Viseu'], pista: 'Olha para as duas janelas ao lado do mapa.' }
];
var MET = { equipas: 4, apostas: [], ordem: [], total: 0, metade: 0, n: 0, soma: 0, conta: null };

function metNum(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

function metComecar(el, n) {
  metParar(); ARR.motor = { desligar: metParar };
  el.innerHTML = arrBarra('Mostrar resposta') + '<div class="met"><p class="met-abrir">A abrir o mapa…</p></div><div class="arr-pe"><p id="arrMsg" role="status" aria-live="polite"></p><div class="met-bt" id="metBt"></div></div>';
  arrBarraLigar(el, function () { metAcender(MET.metade); });
  $('#arrSol').disabled = true;
  if (window.PT_DADOS) return metPronto(el, n);
  var s = document.createElement('script'); s.src = 'js/portugal-dados.js';
  s.onload = function () { if ($('.met-abrir', el) && el.isConnected) metPronto(el, n); };
  s.onerror = function () { s.remove(); if ($('.met-abrir', el)) $('.met-abrir', el).textContent = 'Não foi possível abrir o mapa. Confirma a ligação à Internet e carrega em Recomeçar.'; };
  document.head.appendChild(s);
}
function metParar() { clearInterval(MET.conta); MET.conta = null; }

function metPronto(el, n) {
  var D = window.PT_DADOS.densidade, s = 0;
  MET.ordem = D.map(function (m, i) { return { i: i, nome: m[0], pop: m[2] }; }).sort(function (a, b) { return b.pop - a.pop; });
  MET.total = MET.ordem.reduce(function (t, m) { return t + m.pop; }, 0);
  for (MET.metade = 0; s < MET.total / 2; MET.metade++) s += MET.ordem[MET.metade].pop;
  MET.n = 0; MET.soma = 0; MET.apostas = [];
  var P = window.GEO_PT.portugal;
  $('.met', el).innerHTML =
    '<div class="met-mapa"><svg viewBox="0 0 ' + P.W + ' ' + P.H + '" role="img" aria-label="Mapa dos concelhos de Portugal continental"><g id="metViz">' + P.viz.map(function (v) { return '<path d="' + v.d + '"/>'; }).join('') + '</g>' +
      '<g id="metMapa">' + D.map(function (m, i) { return '<path data-m="' + i + '" d="' + m[3] + '"/>'; }).join('') + '</g><text x="438" y="300" transform="rotate(-90 438 300)">ESPANHA</text><text x="32" y="330" transform="rotate(-90 32 330)">OCEANO ATLÂNTICO</text></svg></div>' +
    '<div class="met-zoom">' + MET_ZOOM.map(function (z) { return '<figure><svg viewBox="' + z[1] + '" aria-hidden="true"><use href="#metViz"/><use href="#metMapa"/></svg><figcaption>' + z[0] + '</figcaption></figure>'; }).join('') + '</div>' +
    '<div class="met-lado" id="metLado"></div>';
  $('#arrSol').disabled = false;
  metApostar();
}

/* ---------- 1. Apostar ---------- */
function metApostar() {
  var l = '';
  for (var i = 0; i < MET.equipas; i++) l += '<label><span>Equipa ' + (i + 1) + '</span><input type="number" inputmode="numeric" min="1" max="' + MET.ordem.length + '" data-ap="' + i + '" value="' + (MET.apostas[i] || '') + '"></label>';
  $('#metLado').innerHTML = '<h2>Quantos concelhos chegam para juntar metade da população?</h2>' +
    '<p>Portugal continental tem <b>' + MET.ordem.length + ' concelhos</b>. Lisboa é um deles. Alcântara fica no concelho de Lisboa.</p>' +
    '<p>Começamos pelo concelho com mais gente.</p>' +
    '<div class="met-ap">' + l + '</div><div class="met-eq"><button class="btn s" data-eq="-1"' + (MET.equipas < 2 ? ' disabled' : '') + '>− Equipa</button><button class="btn s" data-eq="1"' + (MET.equipas > 5 ? ' disabled' : '') + '>+ Equipa</button></div>';
  $$('[data-ap]').forEach(function (x) {
    x.oninput = function () { var v = Math.round(+x.value); MET.apostas[+x.dataset.ap] = v > 0 ? Math.min(MET.ordem.length, v) : 0; };
    x.onchange = function () { x.value = MET.apostas[+x.dataset.ap] || ''; };
    x.onkeydown = function (e) { if (e.key === 'Enter') { var p = $('[data-ap="' + (+x.dataset.ap + 1) + '"]'); (p || $('#metVai')).focus(); e.preventDefault(); } };
  });
  $$('[data-eq]').forEach(function (b) { b.onclick = function () { MET.equipas += +b.dataset.eq; MET.apostas.length = Math.min(MET.apostas.length, MET.equipas); metApostar(); }; });
  arrMsg('', 'Cada equipa combina um número e escreve a sua aposta.');
  metBotoes([['Acender o mapa →', function () { metAcender(1); }, 'metVai']]);
}
/* l: [[texto, ação, id]]; o primeiro é o principal */
function metBotoes(l) {
  $('#metBt').innerHTML = l.map(function (b, i) { return '<button class="btn ' + (i ? 'o' : 'p') + '" id="' + b[2] + '">' + esc(b[0]) + '</button>'; }).join('');
  l.forEach(function (b) { $('#' + b[2]).onclick = b[1]; });
}

/* ---------- 2. Acender ---------- */
function metAcender(ate) {
  if (MET.n >= MET.metade) return;
  if (!$('#metBarra')) {
    $('#metLado').innerHTML = '<p class="met-n"><b id="metN">0</b> <span id="metC"></span></p><div class="met-barra" id="metBarra"><i></i><span>metade</span></div><p class="met-pc" id="metPc"></p><p class="met-ult" id="metUlt"></p><div class="met-chips" id="metChips"></div>';
  }
  while (MET.n < ate) {
    var m = MET.ordem[MET.n++]; MET.soma += m.pop;
    $$('#metMapa .novo').forEach(function (p) { p.classList.remove('novo'); });
    var p = $('#metMapa [data-m="' + m.i + '"]'); p.classList.add('on', 'novo'); p.parentNode.appendChild(p);
  }
  var pc = MET.soma / MET.total * 100, fim = MET.n >= MET.metade, u = MET.ordem[MET.n - 1];
  $('#metN').textContent = MET.n; $('#metC').textContent = MET.n === 1 ? 'concelho aceso' : 'concelhos acesos';
  $('#metBarra i').style.width = pc + '%';
  /* Arredonda para baixo: nunca diz 50 antes de lá chegar. */
  $('#metPc').innerHTML = 'Em cada 100 pessoas, <b>' + Math.floor(pc) + '</b> ' + (Math.floor(pc) === 1 ? 'vive' : 'vivem') + ' aqui.';
  $('#metUlt').innerHTML = '<b>' + esc(u.nome) + '</b> ' + metNum(u.pop) + ' habitantes';
  metChips(fim);
  if (fim) return metMetade();
  arrMsg('', MET.n === 1 ? 'Lisboa é o concelho com mais gente. Que concelho vem a seguir?' : 'Ainda não é metade. Qual será o próximo?');
  metBotoes([['Acender o seguinte', function () { metParar(); metAcender(MET.n + 1); }, 'metSeg'], [MET.conta ? 'Parar' : 'Acender sozinho', metSozinho, 'metAuto']]);
}
function metSozinho() {
  if (MET.conta) metParar();
  else MET.conta = setInterval(function () { metAcender(MET.n + 1); }, 900);
  $('#metAuto').textContent = MET.conta ? 'Parar' : 'Acender sozinho';
}
/* As equipas que apostaram, com as que já ficaram para trás; no fim, a mais perto. */
function metChips(fim) {
  var l = MET.apostas.map(function (v, i) { return { i: i, v: v, d: Math.abs(v - MET.metade) }; }).filter(function (x) { return x.v; });
  var min = Math.min.apply(null, l.map(function (x) { return x.d; }));
  $('#metChips').innerHTML = l.map(function (x) {
    var g = fim && x.d === min, fora = fim ? !g : x.v < MET.n || (x.v === MET.n);
    return '<span class="' + (g ? 'ganha' : fora ? 'fora' : '') + '">Equipa ' + (x.i + 1) + ': <b>' + x.v + '</b>' + (g ? (x.d ? ' · mais perto' : ' · certo!') : fora && !fim ? ' · não chegou' : '') + '</span>';
  }).join('');
}
function metMetade() {
  metParar(); $('#arrSol').disabled = true;
  $$('#metMapa .novo').forEach(function (p) { p.classList.remove('novo'); });
  $('#metUlt').innerHTML = 'Os outros <b>' + (MET.ordem.length - MET.metade) + ' concelhos</b> juntos têm a outra metade.';
  $('#metBarra').classList.add('cheia');
  arrMsg('certo', ''); $('#arrMsg').innerHTML = '<b>Metade!</b> Chegaram ' + MET.metade + ' concelhos em ' + MET.ordem.length + '.';
  metBotoes([['Porquê? →', function () { metPergunta(0); }, 'metSeg']]); $('#metSeg').focus({ preventScroll: true });
}

/* ---------- 3. Concluir ---------- */
function metPergunta(k) {
  var q = MET_PERG[k], certa = k;   /* a certa é a 1.ª na primeira pergunta e a 2.ª na segunda */
  $('#metLado').innerHTML = '<h2>' + esc(q.p) + '</h2><div class="met-ops">' + q.ops.map(function (o, i) { return '<button class="btn" data-op="' + i + '">' + esc(o) + '</button>'; }).join('') + '</div><div id="metRes"></div>';
  arrMsg('', 'Olhem para o mapa e respondam.'); metBotoes([]);
  $$('[data-op]').forEach(function (b) { b.onclick = function () {
    if (+b.dataset.op !== certa) { b.disabled = true; b.classList.add('nao'); return arrMsg('errado', q.pista); }
    $$('[data-op]').forEach(function (x) { x.disabled = true; }); b.classList.add('sim');
    var am = function (t) { return MET.ordem.slice(0, MET.metade).filter(function (m) { return MET_AM[t].indexOf(m.nome) >= 0; }); };
    if (k === 0) {
      metPintar([MET_INTERIOR], 'int');
      $('#metRes').innerHTML = '<p>São quase todos do litoral ou de perto dele.<br><i class="c-int"></i>' + MET_INTERIOR + ' fica no interior.</p>' + metDef('Litoralização');
    } else {
      metPintar([MET_INTERIOR], 'int', true); ['l', 'p'].forEach(function (t) { metPintar(MET_AM[t], 'am-' + t); });
      $('#metRes').innerHTML = '<p><i class="c-l"></i><b>' + am('l').length + '</b> ficam na Área Metropolitana de Lisboa.<br><i class="c-p"></i><b>' + am('p').length + '</b> ficam na Área Metropolitana do Porto.</p>' + metDef('Bipolarização');
    }
    arrMsg('certo', q.ops[certa] + '.');
    metBotoes([[k === 0 ? 'Pergunta seguinte →' : 'Última pergunta →', function () { if (k === 0) metPergunta(1); else metPorque(); }, 'metSeg']]);
    $('#metSeg').focus({ preventScroll: true });
  }; });
}
function metPintar(nomes, cls, tirar) {
  MET.ordem.slice(0, MET.metade).forEach(function (m) { if (nomes.indexOf(m.nome) >= 0) $('#metMapa [data-m="' + m.i + '"]').classList.toggle(cls, !tirar); });
}
/* A definição vem do Caderno, para ser sempre igual à que os alunos passaram. */
function metDef(nome) {
  var d = aulaParte('fix-portugal').p.b.filter(function (b) { return b[0] === 'd' && b[1] === nome; })[0];
  return d ? '<p class="met-def"><b>' + esc(d[1]) + ':</b> ' + esc(d[2]) + '</p>' : '';
}
function metPorque() {
  $('#metLado').innerHTML = '<h2>Porque é que tanta gente vive nestes concelhos?</h2><p>Falem dois a dois durante dois minutos. Cada par diz uma razão à turma.</p><div id="metRes"></div>';
  arrMsg('', 'Ouçam primeiro as razões da turma.');
  metBotoes([['Mostrar ideias', function () {
    $('#metRes').innerHTML = '<ul class="met-ideias"><li>Há mais emprego.</li><li>Há mais escolas, hospitais e lojas.</li><li>Há mais transportes.</li></ul>' +
      '<div class="met-cad"><b>Para o caderno</b><p>Metade da população de Portugal continental vive em ' + MET.metade + ' dos ' + MET.ordem.length + ' concelhos. Quase todos ficam no litoral, sobretudo à volta de Lisboa e do Porto.</p></div>' +
      '<p class="fonte-ind">População de 2023: INE, recolhida na Wikipédia. Limites: OpenStreetMap. Não inclui os Açores nem a Madeira.</p>';
    arrMsg('', 'Que razões da turma faltam aqui?'); metBotoes([['Jogar outra vez', arrComecar, 'metSeg']]);
  }, 'metSeg']]);
}
