/* =====================================================================
   BANDEIRAS PARA PINTAR (#bandeiras e #bandeiras/<continente>): folhas A4 com
   seis bandeiras em contorno. Os números dizem as cores, porque na escola só se
   imprime a preto e branco. Duas versões: com o nome, a capital e a população,
   ou com linhas para os alunos escreverem. Dados em js/bandeiras-dados.js;
   desenhos em imprimir/bandeiras/ (gerados; não editar à mão).
   ===================================================================== */
var BAND = { dados: true, linha: true };
var BAND_POR_FOLHA = 6;

function bandFolhas(c) { var l = [], i; for (i = 0; i < c.p.length; i += BAND_POR_FOLHA) l.push(c.p.slice(i, i + BAND_POR_FOLHA)); return l; }
function bandImg(p) { return 'imprimir/bandeiras/' + p[0].toLowerCase() + '.svg'; }
function bandCapital(p) { return BAND_CAPITAIS[p[0]] || GEO_CAPITAIS[p[0]] || ''; }

function renderBandeiras(app, id) {
  var c = BANDEIRAS.filter(function (x) { return x.id === id; })[0];
  if (c) return renderBandFolhas(app, c);
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Bandeiras para pintar</h1></div>' +
    '<p class="imp-intro">Folhas A4 com seis bandeiras cada. Os números dizem que cor usar. <b>Com dados</b> traz o país, a capital e a população já escritos; <b>Para preencher</b> tem linhas para os alunos escreverem.</p>' +
    '<div class="imp-grelha">' + BANDEIRAS.map(function (c) {
      var n = bandFolhas(c).length;
      return '<article class="imp-cartao"><div class="imp-mini band-mini">' + c.p.slice(0, 4).map(function (p) { return '<img src="' + bandImg(p) + '" alt="">'; }).join('') + '</div><h3>' + esc(c.t) + '</h3><p class="fic-d">' + c.p.length + ' bandeiras, ' + n + ' folhas</p>' +
        '<div class="acoes"><button class="btn o s" data-band="' + c.id + '" data-n="1">Com dados</button><button class="btn o s" data-band="' + c.id + '" data-n="0">Para preencher</button></div></article>';
    }).join('') + '</div></div>';
  $$('[data-band]', app).forEach(function (b) { b.onclick = function () { BAND.dados = b.dataset.n === '1'; location.hash = '#bandeiras/' + b.dataset.band; }; });
}

function bandFolha(c, l, i, n) {
  var cores = {}, cinza = false;
  l.forEach(function (p) { p[3].forEach(function (k) { cores[k] = 1; }); if (p[4]) cinza = true; });
  var campo = function (t, v) { return '<p>' + t + ': ' + (BAND.dados ? '<b>' + esc(v) + '</b>' : '<i></i>') + '</p>'; };
  return '<div class="folha v band-folha' + (BAND.dados ? '' : ' vazia') + '"><div class="folha-topo"><h2>Bandeiras: ' + esc(c.t) + ' (' + (i + 1) + ' de ' + n + ')</h2>' +
    (BAND.linha ? '<div class="folha-id"><span>Nome: <i class="l1"></i></span><span>N.º <i class="l2"></i></span><span>Turma: <i class="l2"></i></span><span>Data: <i class="l3"></i></span></div>' : '') +
    '<p class="band-cores"><b>Pinta pelos números:</b> ' + Object.keys(cores).map(function (k) { return '<span><b>' + k + '</b> ' + esc(BAND_CORES[k]) + '</span>'; }).join(' ') + '<br>Sem número: fica branco.' + (cinza ? ' A cinzento: já está feito, não se pinta.' : '') + '</p></div>' +
    '<div class="band-g">' + l.map(function (p) {
      return '<div class="band-c"><div class="band-f"><img src="' + bandImg(p) + '" style="width:' + (p[5] / 1.9).toFixed(2) + 'cqw" alt="' + (BAND.dados ? 'Bandeira para pintar: ' + esc(p[1]) : 'Bandeira para pintar') + '"></div>' + campo('País', p[1]) + campo('Capital', bandCapital(p)) + campo('População', p[2]) + '</div>';
    }).join('') + '</div><div class="folha-rodape"><p class="fonte">Fonte: bandeiras, Wikimedia Commons (domínio público)' + (BAND.dados ? '; população de 2025, Banco Mundial' + (l.some(function (p) { return p[0] === 'VA'; }) ? ' (Vaticano: ONU)' : '') + ', valores arredondados' : '') + '.</p></div></div>';
}

function renderBandFolhas(app, c) {
  var fs = bandFolhas(c);
  app.innerHTML = '<div class="wrap sec imp-pag"><h1 class="nao-imprimir">Bandeiras: ' + esc(c.t) + '</h1><div class="imp-barra nao-imprimir"><a class="btn o s" href="#bandeiras">← Bandeiras</a>' +
    '<div class="seg" role="group" aria-label="Versão"><button class="' + (BAND.dados ? 'on' : '') + '" data-v="1">Com dados</button><button class="' + (BAND.dados ? '' : 'on') + '" data-v="0">Para preencher</button></div>' +
    '<label class="tg-op"><input type="checkbox" id="bandLinha"' + (BAND.linha ? ' checked' : '') + '> Linha para o nome</label>' +
    '<button class="btn p" id="bandTudo">Imprimir as ' + fs.length + ' folhas</button></div>' +
    '<p class="imp-dica nao-imprimir">Na primeira folha estão as mais conhecidas; nas outras, a ordem é alfabética. Imprime em <b>A4</b>.</p>' +
    fs.map(function (l, i) { return '<div class="band-p"><div class="band-b nao-imprimir"><b>Folha ' + (i + 1) + '</b><button class="btn o s" data-f="' + i + '">Imprimir só esta</button></div>' + bandFolha(c, l, i, fs.length) + '</div>'; }).join('') + '</div>';
  var pg = $('#pgImp'); if (!pg) { pg = document.createElement('style'); pg.id = 'pgImp'; document.head.appendChild(pg); }
  pg.textContent = '@page{size:A4 portrait;margin:10mm}';
  $$('.seg [data-v]', app).forEach(function (b) { b.onclick = function () { BAND.dados = b.dataset.v === '1'; renderBandFolhas(app, c); }; });
  $('#bandLinha').onchange = function () { BAND.linha = this.checked; renderBandFolhas(app, c); };
  var ps = $$('.band-p', app);
  /* Espera pelos desenhos: imprimir antes de carregarem deixava bandeiras em branco. */
  var imprime = function (so) {
    ps.forEach(function (p, i) { p.classList.toggle('nao-imprimir', so >= 0 && i !== so); });
    Promise.all($$('.band-f img', app).map(function (m) { return m.decode().catch(function () {}); })).then(function () {
      window.print();
    });
  };
  $('#bandTudo').onclick = function () { imprime(-1); };
  $$('[data-f]', app).forEach(function (b) { b.onclick = function () { imprime(+b.dataset.f); }; });
}
/* Depois de imprimir uma só, o Ctrl+P volta a dar todas. */
window.addEventListener('afterprint', function () { $$('.band-p.nao-imprimir').forEach(function (p) { p.classList.remove('nao-imprimir'); }); });
