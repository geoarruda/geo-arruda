/* =====================================================================
   MAPAS PARA IMPRIMIR: mapas A4 a preto e branco, mudos ou com nomes.
   Os desenhos estão em imprimir/*.svg (gerados a partir da Natural Earth e
   da CAOP; não editar à mão). Os nomes ficam no grupo .nomes de cada SVG;
   os países pequenos levam um número e a chave fica em data-chave.
   ===================================================================== */
var FONTE_NE = 'Natural Earth (domínio público)';
var FONTE_CAOP = 'Carta Administrativa Oficial de Portugal, DGT (simplificada)';
var IMPRIMIR = [
  { g: 'Mundo', id: 'mundo-continentes', t: 'Mundo: continentes e oceanos', o: 'h', f: FONTE_NE },
  { g: 'Mundo', id: 'mundo-paises', t: 'Mundo: países', o: 'h', f: FONTE_NE, nota: 'Só estão escritos os nomes que cabem no mapa.' },
  { g: 'Continentes', id: 'europa', t: 'Europa: países', o: 'h', f: FONTE_NE },
  { g: 'Continentes', id: 'africa', t: 'África: países', o: 'v', f: FONTE_NE },
  { g: 'Continentes', id: 'asia', t: 'Ásia: países', o: 'h', f: FONTE_NE },
  { g: 'Continentes', id: 'america-norte', t: 'América do Norte e Central: países', o: 'h', f: FONTE_NE },
  { g: 'Continentes', id: 'america-central', t: 'América Central e Caraíbas: países', o: 'h', f: FONTE_NE },
  { g: 'Continentes', id: 'america-sul', t: 'América do Sul: países', o: 'v', f: FONTE_NE },
  { g: 'Continentes', id: 'oceania', t: 'Oceânia: países', o: 'h', f: FONTE_NE },
  { g: 'Portugal e Lisboa', id: 'peninsula-iberica', t: 'Península Ibérica', o: 'h', f: FONTE_NE },
  { g: 'Portugal e Lisboa', id: 'portugal-distritos', t: 'Portugal: distritos e regiões autónomas', o: 'v', f: FONTE_CAOP + '; Espanha: ' + FONTE_NE },
  { g: 'Portugal e Lisboa', id: 'aml-concelhos', t: 'Área Metropolitana de Lisboa: concelhos', o: 'v', f: FONTE_CAOP },
  { g: 'Portugal e Lisboa', id: 'lisboa-freguesias', t: 'Lisboa: freguesias', o: 'h', f: FONTE_CAOP }
];
var IMP = { sel: '', nomes: true, linha: true };
var SVG_CACHE = {};

function carregarSVG(id) {
  if (SVG_CACHE[id]) return Promise.resolve(SVG_CACHE[id]);
  return fetch('imprimir/' + id + '.svg').then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    .then(function (t) { SVG_CACHE[id] = t; return t; });
}

function renderImprimir(app) {
  if (IMP.sel) return renderFolha(app);
  var grupos = [];
  IMPRIMIR.forEach(function (m) { if (grupos.indexOf(m.g) < 0) grupos.push(m.g); });
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Mapas para imprimir</h1><a class="btn o s" href="#mapas">Mapa interativo</a></div>' +
    '<p class="imp-intro">Mapas A4 a preto e branco. Cada um tem duas versões: <b>mudo</b> (sem nomes, para os alunos preencherem) e <b>com nomes</b> (para corrigir ou estudar).</p>' +
    grupos.map(function (g) {
      return '<h2 class="imp-g">' + esc(g) + '</h2><div class="imp-grelha">' + IMPRIMIR.filter(function (m) { return m.g === g; }).map(function (m) {
        return '<article class="imp-cartao">' + favBt('imprimir:' + m.id, m.t) + '<div class="imp-mini ' + m.o + '"><img src="imprimir/' + m.id + '.svg" alt="" loading="lazy"></div><h3>' + esc(m.t) + '</h3>' +
          '<div class="acoes"><button class="btn o s" data-imp="' + m.id + '" data-n="0">Mudo</button><button class="btn o s" data-imp="' + m.id + '" data-n="1">Com nomes</button></div></article>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  $$('[data-imp]', app).forEach(function (b) { b.onclick = function () { IMP.sel = b.dataset.imp; IMP.nomes = b.dataset.n === '1'; renderImprimir(app); window.scrollTo(0, 0); }; });
}

function renderFolha(app) {
  var m = IMPRIMIR.filter(function (x) { return x.id === IMP.sel; })[0];
  if (!m) { IMP.sel = ''; return renderImprimir(app); }
  app.innerHTML = '<div class="wrap sec imp-pag"><div class="imp-barra nao-imprimir">' +
    '<button class="btn o s" id="impVoltar">← Todos os mapas</button>' +
    '<div class="seg" role="group" aria-label="Versão"><button class="' + (!IMP.nomes ? 'on' : '') + '" data-v="0">Mudo</button><button class="' + (IMP.nomes ? 'on' : '') + '" data-v="1">Com nomes</button></div>' +
    '<label class="tg-op"><input type="checkbox" id="impLinha"' + (IMP.linha ? ' checked' : '') + '> Linha para o nome</label>' +
    '<button class="btn p" id="impGo">Imprimir</button></div>' +
    '<p class="imp-dica nao-imprimir">No quadro de impressão, escolhe <b>A4</b> e, se aparecer, desliga “Cabeçalhos e rodapés”. A orientação (' + (m.o === 'h' ? 'horizontal' : 'vertical') + ') já vai certa.</p>' +
    '<div class="folha ' + m.o + (IMP.nomes ? '' : ' mudo') + '" id="folha"><div class="folha-topo"><h2>' + esc(m.t) + '</h2>' +
    (IMP.linha ? '<div class="folha-id"><span>Nome: <i class="l1"></i></span><span>N.º <i class="l2"></i></span><span>Turma: <i class="l2"></i></span><span>Data: <i class="l3"></i></span></div>' : '') + '</div>' +
    '<div class="folha-mapa" id="folhaMapa"><p>A carregar o mapa…</p></div>' +
    '<div class="folha-rodape"><div id="folhaChave"></div><p class="fonte">Fonte: ' + esc(m.f) + '. Elaboração própria.' + (m.nota && IMP.nomes ? ' ' + esc(m.nota) : '') + '</p></div></div></div>';
  var pg = $('#pgImp'); if (!pg) { pg = document.createElement('style'); pg.id = 'pgImp'; document.head.appendChild(pg); }
  pg.textContent = '@page{size:A4 ' + (m.o === 'h' ? 'landscape' : 'portrait') + ';margin:10mm}';
  $('#impVoltar').onclick = function () { IMP.sel = ''; renderImprimir(app); };
  $$('.seg [data-v]', app).forEach(function (b) { b.onclick = function () { IMP.nomes = b.dataset.v === '1'; renderFolha(app); }; });
  $('#impLinha').onchange = function () { IMP.linha = this.checked; renderFolha(app); };
  $('#impGo').onclick = function () { window.print(); };
  carregarSVG(m.id).then(function (t) {
    var el = $('#folhaMapa'); if (!el) return;
    el.innerHTML = t;
    var svg = $('svg', el); svg.setAttribute('preserveAspectRatio', 'xMidYMid meet'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', m.t);
    var ch = (svg.getAttribute('data-chave') || '').split('|').filter(Boolean);
    $('#folhaChave').innerHTML = ch.length && IMP.nomes ? '<p class="chave"><b>Números no mapa:</b> ' + ch.map(function (c) { var i = c.indexOf(' '); return '<span><b>' + esc(c.slice(0, i)) + '</b> ' + esc(c.slice(i + 1)) + '</span>'; }).join(' ') + '</p>' : '';
  }).catch(function () { var el = $('#folhaMapa'); if (el) el.innerHTML = '<p class="aviso">Não foi possível abrir o mapa. Verifica a ligação à internet.</p>'; });
}
