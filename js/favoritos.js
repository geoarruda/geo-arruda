/* =====================================================================
   FAVORITOS (#favoritos): uma estrela em tudo o que se usa na aula.
   Pedido do Nuno, 28/12/2026, em vez das Aulas preparadas: escolhe em casa
   os recursos, usa-os na sala e depois tira-os.
   Cada favorito é uma chave 'tipo:valor' (por exemplo 'quiz:z01') e só guarda
   o lugar na lista de cada ano: { o7: número, o8: número }. O título e os
   botões vêm sempre da página de origem: se um quiz for apagado, desaparece.
   Ficam em config/geral (campo "favoritos"), comuns a todos os professores:
   qualquer computador os vê sem conta; para mudar é preciso entrar.
   Grava-se só a chave que muda. Um favorito tirado fica a null.
   Para dar a estrela a outro recurso: uma entrada em FAV_TIPOS e favBt(chave, nome) no cartão.
   Nas chaves não pode haver . / ~ * [ ] (regra do Firestore): usar | em vez de /.
   ===================================================================== */
var FAV = { grupo: '', voltar: '', saiu: null };
var FAV_ANOS = [7, 8];

/* um: nome do tipo; ver(valor, ano) devolve { t: título, anos: [7], b: [[texto, endereço ou função, noutro separador]] },
   ou null se já não existir. Sem um só ano em "anos", pergunta-se em que lista fica. */
function favPorId(l, id) { return l.filter(function (x) { return x.id === id; })[0]; }
function favPorNome(l, nome) { return l.filter(function (x) { return x[0] === nome; })[0]; }
function favIr(prepara, h) { return function () { prepara(); location.hash = h; }; }
var FAV_TIPOS = {
  quiz: { um: 'Quiz', ver: function (v) {
    var q = getQuiz(v); if (!q || !perguntasDoQuiz(q).length) return null;
    return { t: q.titulo, anos: quizInfo(q).anos, b: [['Projetar', function () { prepararSessao(v); }]] };
  } },
  ficha: { um: 'Ficha', ver: function (v) {
    var f = favPorId(FICHAS, v), b = 'fichas/' + v; if (!f) return null;
    return { t: f.t, anos: favAnosFicha(v, f), b: [['Ficha', b + '.pdf', 1]].concat(f.sol === false ? [] : [['Soluções', b + '-solucoes.pdf', 1]]) };
  } },
  mur: { um: 'Murdoku', ver: function (v) {
    var c = favPorId(MURDOKU, v); if (!c && v !== 'regras') return null;
    var abre = function (sol) { return favIr(function () { MUR.sel = v; MUR.sol = sol; }, '#fichas'); };
    return { t: c ? 'Murdoku ' + (MURDOKU.indexOf(c) + 1) + ': ' + c.t : 'Murdoku: como se joga', anos: [8], b: c ? [['Ficha', abre(false)], ['Soluções', abre(true)]] : [['Abrir', abre(false)]] };
  } },
  jogo: { um: 'Jogo', ver: function (v, ano) {
    if (v === 'lado') return { t: 'De que lado estás?', anos: [], b: [['Escolher a frase', '#arrastar/lado']] };
    if (v === 'apontamento') return { t: 'Completa o apontamento', anos: [], b: [['Escolher a matéria', '#arrastar/apontamento']] };
    if (DUELOS[v]) return { t: DUELOS[v].t, anos: [], b: [['Abrir', '#arrastar/' + v + (ano ? '/' + ano : '')]] };
    var j = arrJogo(v); if (!j) return null;
    return { t: j.t, anos: [j.ano], b: j.niveis.map(function (n, i) { return [n.n, '#arrastar/' + v + '/' + (i + 1)]; }) };
  } },
  /* Um jogo de equipas já preparado com «Guardar para a aula» (js/duelo.js). */
  pronto: { um: 'Jogo pronto', ver: function (v) {
    var p = duePrep(v); if (!p) return null;
    return { t: DUELOS[p.jogo].t + ' (' + p.turma + ')', anos: [parseInt(p.turma, 10)], b: [['Abrir', '#arrastar/' + p.jogo + '/pronto/' + p.id]] };
  } },
  completa: { um: 'Completa o apontamento', ver: function (v) {
    var x = favParte(v); if (!x) return null;
    return { t: x.p.t, anos: [x.t.ano], b: apoJogo(x).niveis.map(function (n, i) { return [n.n, '#arrastar/apontamento/' + v + '/' + (i + 1)]; }) };
  } },
  debate: { um: 'Debate', ver: function (v) { var f = getLado(v); return f ? { t: f.f, anos: [temaDe(f.tema).ano], b: [['Abrir', '#arrastar/lado/' + v]] } : null; } },
  desafio: { um: 'Desafio em grupo', ver: function (v) {
    var d = getDesafio(v); if (!d) return null;
    var l = [d].concat((d.par || []).map(getDesafio)), b = function (n, fim) { return l.map(function (x) { return [n + (l.length > 1 ? ' (' + x.nivel.toLowerCase() + ')' : ''), '#desafios/' + x.id + fim]; }); };
    return { t: d.grupo || d.t, anos: [d.ano], b: b('Projetar', '/problema').concat(b('Folha', '/folha')) };
  } },
  cad: { um: 'Caderno', ver: function (v) { var x = favParte(v); return x ? { t: x.p.t, anos: [x.t.ano], b: [['Projetar', '#caderno/' + v]] } : null; } },
  espacos: { um: 'Caderno com espaços', ver: function (v) {
    var ids = v.split('|'), l = ids.map(favParte).filter(Boolean); if (!l.length) return null;
    return { t: l[0].p.t + (l.length > 1 ? ' e mais ' + (l.length - 1) : ''), anos: [l[0].t.ano], b: [['Ver as folhas', favIr(function () { cadAno(l[0].t.ano); ESP.ids = ids; ESP.ver = true; ESP.sol = false; }, '#espacos')]] };
  } },
  bingo: { um: 'Bingo', ver: function (v) { var b = favPorId(bingoTemas(), v); return b ? { t: 'Bingo: ' + b.n, anos: [b.ano], b: [['Abrir', favIr(function () { BING.tema = v; BING.ver = ''; }, '#bingo')]] } : null; } },
  video: { um: 'Vídeo', ver: function (v) { var x = favPorId(VIDEOS, v); return x ? { t: x.t, anos: [temaDe(x.tema).ano], b: [['Ver o vídeo', vidUrl(x), 1]] } : null; } },
  lugar: { um: 'Lugar', ver: function (v) {
    var l = favPorId(LUGARES, v); if (!l) return null;
    var tema = TEMAS_LUGARES.filter(function (t) { return favPorId(t.grupos, l.grupo); })[0].id;
    return { t: l.nome, anos: { mundo: [7], plantas: [8], funcoes: [8] }[tema] || [], b: [['Ver a foto', function () { abrirFoto([l], 0); }], ['Ver no mapa', urlSatelite(l), 1]] };
  } },
  mapa: { um: 'Mapa interativo', ver: function (v) {
    var L = v === 'continentes' ? { nome: 'Continentes' } : window.GEO_IND.mundo[v];
    return L ? { t: L.nome, anos: [], b: [['Projetar', favIr(function () { MAPAS.a = v; MAPAS.comparar = false; }, '#mapas')]] } : null;
  } },
  portugal: { um: 'Mapa de Portugal', ver: function (v) {
    var l = v.split('|').filter(function (k) { return PT_CAMADAS[k]; }); if (!l.length) return null;
    var ideia = PT_IDEIAS.filter(function (i) { return favPortugal(i.c) === v; })[0];
    return { t: l.map(function (k) { return PT_CAMADAS[k].n; }).join(' + '), anos: [], b: [['Projetar', favIr(function () { PTM.on = l; PTM.rios = []; PTM.pergunta = ideia ? ideia.p : ''; }, '#portugal')]] };
  } },
  imprimir: { um: 'Mapa para imprimir', ver: function (v) {
    var m = favPorId(IMPRIMIR, v), abre = function (nomes) { return favIr(function () { IMP.sel = v; IMP.nomes = nomes; }, '#imprimir'); };
    return m ? { t: m.t, anos: [], b: (m.so ? [] : [['Mudo', abre(false)], ['Com nomes', abre(true)]]).concat([
      /* As folhas para escrever os nomes são muitas: abre a página Mapas nesse cartão. */
      ['Escrever os nomes', favIr(function () { IMP.sel = ''; IMP.ver = v; }, '#imprimir')]]) } : null;
  } },
  /* Um país (código em minúsculas) ou um continente inteiro. */
  bandeira: { um: 'Bandeira', ver: function (v) {
    var t = BANDEIRAS.reduce(function (r, c) { return r || (c.id === v ? 'Bandeiras: ' + c.t : (c.p.filter(function (p) { return p[0].toLowerCase() === v; })[0] || [])[1]); }, '');
    return t ? { t: t, anos: [], b: [['Abrir', 'imprimir/bandeiras/pdf/' + v + '.pdf', 1]] } : null;
  } },
  /* Um desenho, um grupo inteiro ou uma das folhas a mais (mapa dos biomas…). */
  desenho: { um: 'Desenho', ver: function (v) {
    var t = DESENHOS.reduce(function (r, c) { return r || (c.id === v ? 'Desenhos: ' + c.t : (favPorNome(c.p.concat(c.mais || []), v) || [])[1]); }, '');
    return t ? { t: t, anos: [], b: [['Abrir', 'imprimir/desenhos/pdf/' + v + '.pdf', 1]] } : null;
  } },
  cartoes: { um: 'Cartões', ver: function (v) { var c = CARTOES.filter(function (x) { return x[0] === '#cartoes/' + v; })[0]; return c ? { t: c[2], anos: [], b: [['Abrir', c[0]]] } : null; } },
  link: { um: 'Link', ver: function (v) { var l = LINKS.filter(function (x) { return favLink(x) === v; })[0]; return l ? { t: l.t, anos: [], b: [['Abrir', l.u, 1]] } : null; } }
};
function favParte(id) { return cadPartes().filter(function (x) { return x.p.id === id; })[0]; }
function favPortugal(l) { return l.slice().sort().join('|'); }
function favLink(l) { return l.t.toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
function favAnosFicha(id, f) {
  return f.nee ? [parseInt(f.nee, 10)] : FAV_ANOS.filter(function (a) { return favPorId(FIC_GRUPOS, String(a)).l.indexOf(id) >= 0; });
}

/* ---------- Dados ---------- */
function favMapa() { return (Dados.col.config.geral || {}).favoritos || {}; }
function favTem(k) { return !!favMapa()[k]; }
function favVer(k, ano) { var i = k.indexOf(':'), T = FAV_TIPOS[k.slice(0, i)], x = T && T.ver(k.slice(i + 1), ano); return x && Object.assign({ k: k, um: T.um }, x); }
/* Os favoritos de um ano que ainda existem, pela ordem escolhida. */
function favLista(ano) {
  var m = favMapa();
  return Object.keys(m).filter(function (k) { return m[k] && m[k]['o' + ano]; }).sort(function (a, b) { return m[a]['o' + ano] - m[b]['o' + ano]; }).map(function (k) { return favVer(k, ano); }).filter(Boolean);
}
/* mud: { chave: { o7, o8 } ou null }. Muda logo o ecrã; se a nuvem recusar, volta atrás. */
function favGuarda(mud) {
  var ks = Object.keys(mud), antes = {};
  ks.forEach(function (k) { antes[k] = favMapa()[k] || null; });
  if (!guardar('config', Object.assign({ id: 'geral' }, Dados.col.config.geral || {}, { favoritos: Object.assign({}, favMapa(), mud) }), ks.map(function (k) { return 'favoritos.' + k; }))) return false;
  ks.forEach(favPinta);
  Promise.resolve(Dados.gravacao).then(function (ok) {
    if (ok !== false) return;
    Dados.col.config.geral.favoritos = Object.assign({}, favMapa(), antes);
    ks.forEach(favPinta); FAV.saiu = null;
    if (location.hash === '#favoritos') render();
  });
  return true;
}

/* ---------- A estrela ---------- */
var FAV_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 3 1.1-6.1L3.2 9.6l6.1-.8z"/></svg>';
/* nome: o que se lê ao passar o rato. txt: com texto ao lado (nas páginas de uma coisa só). */
function favBt(k, nome, txt) {
  var on = favTem(k);
  return '<button type="button" class="' + (txt ? 'btn o s fav-t' : 'fav') + '" data-fav="' + esc(k) + '" data-nome="' + esc(nome) + '" aria-pressed="' + on + '" aria-label="Favorito: ' + esc(nome) + '" title="' + (on ? 'Tirar dos favoritos' : 'Pôr nos favoritos') + '">' + FAV_SVG + (txt ? '<span>Favorito</span>' : '') + '</button>';
}
function favPinta(k) {
  $$('[data-fav]').forEach(function (b) { if (b.dataset.fav !== k) return; var on = favTem(k); b.setAttribute('aria-pressed', on); b.title = on ? 'Tirar dos favoritos' : 'Pôr nos favoritos'; });
}
async function favTroca(k, ano) {
  if (!(await favPode())) return;
  if (favTem(k)) {
    var e = copia(favMapa()[k]), velho = copia(e);
    /* Na página Favoritos sai só da lista desse ano; nas outras, sai de todas. */
    if (ano) delete e['o' + ano];
    var fica = ano && FAV_ANOS.some(function (a) { return e['o' + a]; }), mud = {}; mud[k] = fica ? e : null;
    if (!favGuarda(mud)) return;
    if (ano) { FAV.saiu = { k: k, e: velho }; renderFavoritos($('#app')); $('#favAnula').focus({ preventScroll: true }); } else toast('Saiu dos favoritos.');
    return;
  }
  var x = favVer(k); if (!x) return;
  var anos = x.anos.filter(function (a) { return FAV_ANOS.indexOf(a) >= 0; });
  if (anos.length !== 1) anos = await favPergunta(x.t);
  if (!anos) return;
  var n = {}, m = {}; anos.forEach(function (a) { n['o' + a] = Date.now(); }); m[k] = n;
  if (favGuarda(m)) toast('Está nos favoritos do ' + anos.map(function (a) { return a + '.º'; }).join(' e do ') + ' ano.');
}
/* Uma janela com botões; fechar de qualquer maneira conta como «não». */
function favJanela(html, bts) {
  return new Promise(function (res) {
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    abrirModal(html + '<div class="barra-acoes">' + bts.map(function (b, i) { return '<button class="btn ' + (b[2] || 't') + '" data-fj="' + i + '">' + b[0] + '</button>'; }).join('') + '</div>', function (c) {
      $$('[data-fj]', c).forEach(function (b) { b.onclick = function () { fecharModal(); res(bts[+b.dataset.fj][1]); }; });
    });
  });
}
function favPergunta(t) { return favJanela('<h2>Em que favoritos?</h2><p>' + esc(t) + '</p>', [['7.º ano', [7]], ['8.º ano', [8]], ['Nos dois', [7, 8]], ['Cancelar', null, 'o']]); }
async function favPode() {
  if (podeEscrever()) return true;
  if (Dados.modo === 'cache') { toast('Sem ligação à internet, não dá para mudar os favoritos.'); return false; }
  if (!Dados.user) {
    if (!(await favJanela('<h2>Entrar para mudar os favoritos</h2><p>Só os professores podem pôr e tirar favoritos. Para os abrir não é preciso conta.</p>', [['Entrar com Google', true, 'p'], ['Cancelar', false, 'o']]))) return false;
    await entrarGoogle();
  }
  if (podeEscrever()) return true;
  if (Dados.user) toast('Esta conta não tem acesso à Área do professor.');
  return false;
}
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-fav]'); if (!b) return;
  e.preventDefault(); favTroca(b.dataset.fav, +b.dataset.ano || 0);
});

/* ---------- Voltar ao sítio de onde se veio (Caderno ou Favoritos) ---------- */
/* Devolve { t: texto do botão, h: endereço }. */
function sairPara(omissao) {
  return CAD.voltar ? { t: 'Voltar ao caderno', h: '#caderno/' + CAD.voltar } : FAV.voltar ? { t: 'Voltar aos favoritos', h: '#favoritos' } : { t: 'Sair', h: omissao };
}
function favRota() { return location.hash.slice(1).split('/')[0]; }

/* ---------- Página Favoritos ---------- */
function favCartao(x, ano, i, n, pode) {
  var seta = function (d, s, nome, off) { return '<button type="button" class="btn o s" data-fmove="' + d + '" data-k="' + esc(x.k) + '" data-ano="' + ano + '" aria-label="' + nome + ': ' + esc(x.t) + '" title="' + nome + '"' + (off ? ' disabled' : '') + '>' + s + '</button>'; };
  return '<article class="cartao fav-c">' + favBt(x.k, x.t).replace('data-fav=', 'data-ano="' + ano + '" data-fav=') + '<span class="unid">' + esc(x.um) + '</span><h3>' + esc(x.t) + '</h3><div class="acoes">' + x.b.map(function (b, j) {
    var c = 'btn ' + (j ? 'o' : 'p') + ' s';
    return typeof b[1] === 'function' ? '<button type="button" class="' + c + '" data-fabre="' + j + '" data-k="' + esc(x.k) + '" data-ano="' + ano + '">' + esc(b[0]) + '</button>' :
      '<a class="' + c + '" href="' + esc(b[1]) + '"' + (b[2] ? ' target="_blank" rel="noopener"' : ' data-fvai') + '>' + esc(b[0]) + '</a>';
  }).join('') + '</div>' + (pode && n > 1 ? '<div class="fav-o"><span>Ordem</span>' + seta(-1, '←', 'Pôr antes', !i) + seta(1, '→', 'Pôr depois', i === n - 1) + '</div>' : '') + '</article>';
}
function renderFavoritos(app) {
  var pode = podeEscrever(), gs = FAV_ANOS.map(function (a) { return { a: a, l: favLista(a) }; }), s = FAV.saiu && favVer(FAV.saiu.k);
  profMoldura(app, 'favoritos').innerHTML = '<div class="mapas-topo"><h2>Favoritos</h2></div>' +
    '<p class="imp-intro">Carrega na estrela <span class="fav-ex">' + FAV_SVG + '</span> de um quiz, de um jogo, de uma ficha ou de um mapa para o pores aqui. Carrega outra vez para o tirares.</p>' +
    (Dados.modo === 'firebase' && !Dados.user ? '<p class="fav-entra">Para abrir não é preciso conta. <button class="btn o s" id="favEntrar">Entrar para mudar</button></p>' : '') +
    '<div class="filtro"><div class="filtro-l curta">' + gruposChips(gs.map(function (g) { return [g.a, g.a + '.º ano']; }), FAV.grupo) + '</div></div>' +
    '<div role="status">' + (s ? '<p class="fav-saiu"><span>«' + esc(s.t) + '» saiu dos favoritos.</span><button class="btn o s" id="favAnula">Voltar a pôr</button></p>' : '') + '</div>' +
    gs.filter(function (g) { return !FAV.grupo || String(g.a) === FAV.grupo; }).map(function (g) {
      return '<h2 class="imp-g fic-ano">' + g.a + '.º ano</h2>' + (g.l.length ? '<div class="grelha">' + g.l.map(function (x, i) { return favCartao(x, g.a, i, g.l.length, pode); }).join('') + '</div>' : '<div class="vazio">Ainda não há favoritos do ' + g.a + '.º ano.</div>');
    }).join('');
  gruposLigar(app, function (g) { FAV.grupo = g; renderFavoritos(app); });
  if ($('#favEntrar')) $('#favEntrar').onclick = async function () { await entrarGoogle(); render(); };
  if ($('#favAnula')) $('#favAnula').onclick = function () { var m = {}; m[FAV.saiu.k] = FAV.saiu.e; if (favGuarda(m)) { FAV.saiu = null; renderFavoritos(app); } };
  /* Ao abrir uma página do site, fica lá um botão para voltar aqui. */
  $$('[data-fvai]', app).forEach(function (b) { b.onclick = function () { FAV.voltar = b.getAttribute('href').slice(1).split('/')[0]; }; });
  $$('[data-fabre]', app).forEach(function (b) {
    b.onclick = function () { favVer(b.dataset.k, +b.dataset.ano).b[+b.dataset.fabre][1](); if (favRota() !== 'favoritos') FAV.voltar = favRota(); };
  });
  $$('[data-fmove]', app).forEach(function (b) {
    b.onclick = function () {
      var ano = +b.dataset.ano, o = 'o' + ano, l = favLista(ano).map(function (x) { return x.k; }), i = l.indexOf(b.dataset.k), j = i + +b.dataset.fmove;
      if (i < 0 || !l[j]) return;
      var m = favMapa(), a = copia(m[l[i]]), c = copia(m[l[j]]), mud = {}, t = a[o]; a[o] = c[o]; c[o] = t; mud[l[i]] = a; mud[l[j]] = c;
      if (!favGuarda(mud)) return;
      renderFavoritos(app);
      var f = $$('[data-fmove]', app).filter(function (y) { return y.dataset.k === b.dataset.k && y.dataset.ano === b.dataset.ano; }), igual = f.filter(function (y) { return y.dataset.fmove === b.dataset.fmove && !y.disabled; })[0];
      (igual || f.filter(function (y) { return !y.disabled; })[0]).focus();
    };
  });
}
