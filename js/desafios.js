/* =====================================================================
   DESAFIOS EM GRUPO (#desafios/<id>/<ecrã> e #desafios/<id>/folha; a lista, #desafios, abre-se na página Jogos)
   Pedido pelo Nuno em 24/12/2026: projeta-se um problema, os grupos debatem com
   os dados à frente e no fim há uma tabela com todos os grupos e um vencedor.
   Cada grupo decide na folha A4, que tem tudo, e entrega-a ao professor. É ele que copia o
   código das folhas, tapado no ecrã, e só depois se mostram todas ao mesmo tempo: assim ninguém
   vê nem copia a escolha dos outros (pedido do Nuno, 24/12/2026).
   Este ficheiro é o molde e serve para qualquer matéria: os desafios estão em
   js/desafios-dados.js. São sempre quatro ecrãs: Problema, Dados, Folhas e Resultados.
   As decisões ficam só neste navegador (não há nomes de alunos nem nada na nuvem).
   ===================================================================== */
var DES = { d: null, ecra: 'problema', g: 0, est: null, rasc: null, aviso: '', fim: 0, resta: 0, rel: null };
var DES_CHAVE = 'geoarruda.desafios';
var DES_ECRAS = [['problema', 'Problema'], ['dados', 'Dados'], ['decisoes', 'Folhas'], ['resultados', 'Resultados']];

function getDesafio(id) { return DESAFIOS.filter(function (d) { return d.id === id; })[0]; }
function desDoCaderno(id) { return DESAFIOS.filter(function (d) { return d.cad.indexOf(id) >= 0; }); }

/* ---------- Estado: { n: grupos, crit, max, dec: { grupo: decisão }, votos: { grupo: n }, passo, visto: 1 depois de se mostrarem as soluções } ---------- */
function desNovo(d) { return { n: 5, mar: [], ok: 0, crit: d.criterios[0], max: d.max || 0, dec: {}, votos: {}, passo: 0, visto: 0 }; }
/* Uma decisão guardada que já não cumpre as regras (o desafio mudou entretanto) não serve. */
function desLer(d) { var t = lsGet(DES_CHAVE) || {}, e = t[d.id]; return e && e.dec && d.criterios.indexOf(e.crit) >= 0 && Object.keys(e.dec).every(function (g) { return !desErro(d, e.dec[g]); }) ? e : desNovo(d); }
function desGuardar() { var t = lsGet(DES_CHAVE) || {}; t[DES.d.id] = DES.est; lsSet(DES_CHAVE, t); }

/* ---------- Texto e números ---------- */
function desTxt(t, d, max) { return esc(t.replace(/\{max\}/g, max).replace(/\{total\}/g, max + (d.gasto || 0))).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
function desTempo(m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + String(r).padStart(2, '0') : '') : r + ' min'; }
/* Nome com o nível, para onde as versões fácil e difícil aparecem lado a lado. */
function desNivel(d) { return d.t + ' (' + d.nivel.toLowerCase() + ')'; }
function desNomes(l) { l = l.map(function (g) { return g + 1; }); return (l.length > 1 ? 'Grupos ' + l.slice(0, -1).join(', ') + ' e ' : 'Grupo ') + l[l.length - 1]; }
/* Uma figura pode ser fixa ou desenhar-se com o que já foi escolhido. */
function desFig(d, dec) { var f = DES_FIG[d.fig]; return typeof f === 'function' ? f(d, dec) : f; }
/* Distância em linha reta entre dois lugares [longitude, latitude], em km. */
function desKm(a, b) {
  var r = Math.PI / 180, x = Math.sin((b[1] - a[1]) * r / 2), y = Math.sin((b[0] - a[0]) * r / 2);
  return 12742 * Math.asin(Math.sqrt(x * x + Math.cos(a[1] * r) * Math.cos(b[1] * r) * y * y));
}
function desTemTempo(d) { return d.tipo === 'escolha' && desOps(d).some(function (o) { return o.t; }); }
/* A parte em que o grupo diz o que é mais importante, antes de escolher. */
function desRazao(d) { return (d.partes || []).filter(function (p) { return p.razao; })[0]; }
function desOps(d) { return d.partes.reduce(function (l, p) { return l.concat(p.ops); }, []); }

/* ---------- Contas de uma decisão (lista de ids) ---------- */
function desConta(d, dec, passo) {
  var r = {};
  if (d.tipo === 'orientacao') return oriConta(d, dec);
  if (d.tipo === 'passeio') return pasConta(d, dec);
  if (d.tipo === 'percurso') {
    var l = dec.map(function (id) { return d.ligacoes.filter(function (x) { return x[0] === id; })[0]; });
    r.lig = l;
    r.em = l.length ? l[l.length - 1][2] : d.de;
    r.eur = l.reduce(function (s, x) { return s + x[6]; }, 0);
    r.min = l.reduce(function (s, x) { return s + x[5]; }, 0) + d.espera * Math.max(0, l.length - 1);
    r.meios = l.map(function (x) { return x[3]; }).filter(function (m, i, a) { return a.indexOf(m) === i; });
    r.pontos = Math.round((r.eur + r.min / 6) * 10) / 10;
    return r;
  }
  r.ops = desOps(d).filter(function (o) { return dec.indexOf(o.id) >= 0; });
  r.razao = r.ops.filter(function (o) { return desRazao(d) && desRazao(d).ops.indexOf(o) >= 0; })[0];
  r.ops = r.ops.filter(function (o) { return o !== r.razao; });
  /* Um preço ou um tempo pode depender de outra escolha: { id da outra opção: valor }. */
  var val = function (v) { return v && typeof v === 'object' ? r.ops.reduce(function (s, o) { return s + (v[o.id] || 0); }, 0) : v || 0; };
  r.eur = r.ops.reduce(function (s, o) { return s + val(o.c); }, 0);
  r.min = r.ops.reduce(function (s, o) { return s + val(o.t); }, 0);
  if (d.agua) {
    r.agua = r.ops.reduce(function (s, o) { return s + o.a; }, 0);
    r.lucro = [0, 1].map(function (k) { return r.ops.reduce(function (s, o) { return s + o.g[k]; }, 0) - r.eur; });
  }
  if (d.sobra) r.sobra = d.sobra.total - r.min;
  if (d.missoes) {
    r.certas = r.ops.filter(function (o) { return o.certo; }).length;
    r.km = Math.round([{ g: d.partida }].concat(r.ops).reduce(function (s, o, i, l) { return i ? s + desKm(l[i - 1].g, o.g) : 0; }, 0) / 10) * 10;
  }
  if (d.anos) {
    r.perdas = d.anos.map(function (a) {
      var soma = function (m) { return dec.reduce(function (s, id) { return s + (m[id] || 0); }, 0); };
      return Math.max(0, (a.base || 0) + soma(a.perde) - soma(a.protege));
    });
    r.ficam = Math.max(0, r.perdas.slice(0, passo == null ? r.perdas.length : passo).reduce(function (s, x) { return s - x; }, d.inicio));
  }
  if (d.indicadores) {
    r.ind = d.indicadores.map(function (i) { return Math.max(0, Math.min(10, r.ops.reduce(function (s, o) { return s + (o.ef[i[0]] || 0); }, i[2]))); });
    r.pontos = r.ind.reduce(function (s, x) { return s + x; }, 0); r.pior = Math.min.apply(null, r.ind);
  }
  return r;
}
/* O que falta para a decisão poder ser registada ('' se está completa). */
function desErro(d, dec) {
  if (!dec.length) return 'Ainda não há decisão.';
  if (d.tipo === 'passeio') return pasErro(d, dec);
  if (d.tipo !== 'escolha') return '';
  for (var i = 0; i < d.partes.length; i++) {
    var p = d.partes[i], n = p.ops.filter(function (o) { return dec.indexOf(o.id) >= 0; }).length;
    if (n < p.min) return p.min > 1 ? 'Têm de escolher ' + p.min + '. Só escolheram ' + n + '.' : (p.razao ? 'Falta marcar: ' + p.n : 'Falta escolher: ' + p.n.toLowerCase() + '.');
    if (n > p.max) return 'Só podem escolher ' + p.max + '. Escolheram ' + n + '.';
  }
  return '';
}
/* A condição que a decisão não cumpre ('' se cumpre todas). Regista-se na mesma, para se falar dela, mas não ganha. */
function desRegra(d, dec, max) {
  var c = desConta(d, dec), u = ' ' + d.un;
  var mau = d.tipo === 'percurso' && c.lig.filter(function (x) { return x[7]; })[0];
  if (mau) return mau[7];
  if (d.max && c.eur > max && d.un === 'kg') return 'A mochila tem ' + c.eur + ' kg e só pode ter ' + max + ' kg.';
  if (d.max && c.eur > max) return 'Passa do dinheiro que há: gastam ' + c.eur + u + ' e só têm ' + max + u + '.';
  if (d.agua && c.agua > d.agua) return 'Passa da água que há: precisam de ' + c.agua + ' depósitos e só têm ' + d.agua + '.';
  if (d.tipo === 'orientacao') return oriFalta(d, c);
  if (d.tipo === 'passeio') return pasRegra(d, c);
  if (d.sobra && c.sobra < d.sobra.min) return 'Só ficam ' + desTempo(Math.max(0, c.sobra)) + '. São precisas ' + desTempo(d.sobra.min) + '.';
  if (d.tipo === 'percurso') {
    if (c.em !== d.para) return 'Não chegam a ' + d.sitios[d.para].n + '.';
    if (c.meios.length < d.meios) return 'Só usam ' + DES_MEIOS[c.meios[0]].n.toLowerCase() + '. São precisos ' + d.meios + ' meios de transporte diferentes.';
  }
  return d.limite && c.min > d.limite ? 'Demoram ' + desTempo(c.min) + '. Têm de chegar em menos de ' + desTempo(d.limite) + '.' : '';
}

/* ---------- O código que cada grupo escreve na folha e o professor copia ----------
   Cada opção tem uma letra; o que é mais importante e uma segunda escolha têm um número. */
function desNumero(d, p) { return p.razao || p !== d.partes.filter(function (x) { return !x.razao; })[0] && !d.missoes && !d.ordem; }
function desCod(d, p, i) { return desNumero(d, p) ? String(i + 1) : String.fromCharCode(65 + i); }
function desCodLig(d, x) { return String.fromCharCode(65 + d.ligacoes.indexOf(x)); }
/* Lê um código. Devolve { dec } ou { erro }, sem dizer no erro o que o grupo escolheu. */
function desLerCodigo(d, txt) {
  var l = txt.toUpperCase().replace(/[^A-Z0-9]/g, '').split(''), dec = [], mau = false;
  if (d.tipo === 'orientacao') {
    /* «O3 N2» são três passos para oeste e dois para norte. O caminho fica onde deixou de ser possível. */
    var passos = l.join('').match(/[A-Z]\d*/g) || [], parou = false;
    passos.forEach(function (x) {
      if (!ORI_RUMO[x[0]]) mau = true;
      else for (var n = Math.min(30, x.length > 1 ? +x.slice(1) : 1); n > 0 && !parou; n--) parou = !!oriPasso(d, dec, x[0]);
    });
    return mau || !passos.length ? { erro: 'Escreve N, S, E ou O e o número de passos.' } : dec.length ? { dec: dec } : { erro: 'O primeiro passo não é possível.' };
  }
  if (d.tipo === 'passeio') return pasLer(d, l.join(''));
  if (d.tipo === 'percurso') {
    var em = d.de;
    for (var i = 0; i < l.length; i++) {
      var x = d.ligacoes[l[i].charCodeAt(0) - 65];
      if (!x) return { erro: 'Há uma letra que não existe.' };
      /* O percurso fica onde deixou de ter ligação: a folha regista-se na mesma, mas a Maria não chega. */
      if (x[1] !== em) break;
      dec.push(x[0]); em = x[2];
    }
    if (l.length && !dec.length) return { erro: 'A primeira letra não sai do sítio de partida.' };
  } else l.forEach(function (c, i) {
    var o = (d.missoes || d.ordem ? d.partes.slice(i, i + 1) : d.partes).reduce(function (a, p) { return a || p.ops.filter(function (o, k) { return desCod(d, p, k) === c; })[0]; }, null);
    if (!o) mau = true; else if (dec.indexOf(o.id) < 0) dec.push(o.id);
  });
  if (mau) return { erro: 'Há uma letra ou um número que não existe.' };
  return desErro(d, dec) ? { erro: 'O código não está completo.' } : { dec: dec };
}
function desFeitos() { var l = []; for (var i = 0; i < DES.est.n; i++) if (DES.est.dec[i]) l.push(i); return l; }
function desFalhou(g) { return desRegra(DES.d, DES.est.dec[g], DES.est.max); }
/* Valor que conta para ganhar; quanto maior, melhor. */
function desValor(g) {
  var d = DES.d, c = desConta(d, DES.est.dec[g]);
  if (desFalhou(g)) return -1e9;
  return { equilibrio: -c.pontos, rapido: -c.min, barato: -c.eur, agua: -c.gasta, estrelas: c.estrelas * 1e4 - c.eur, missoes: c.certas * 1e6 - c.km, familias: c.ficam, energia: c.ficam, normal: c.lucro && c.lucro[0], seco: c.lucro && c.lucro[1], pontos: c.pontos, iguais: c.pior * 100 + c.pontos, voto: DES.est.votos[g] || 0 }[DES.est.crit];
}
function desOrdem() { return desFeitos().sort(function (a, b) { return desValor(b) - desValor(a) || a - b; }); }
/* O resultado de um desafio com acontecimentos ou indicadores só se vê depois de "E depois?". */
function desPassos(d) { return d.anos ? d.anos.length + 1 : d.indicadores || d.missoes || d.agua ? 1 : 0; }
function desAcabou() { return DES.est.passo >= desPassos(DES.d); }

/* ---------- A lista ---------- */
function renderDesafios(app, parte) {
  desFechar();
  var p = (parte || '').split('/'), d = getDesafio(p[0]);
  if (d && p[1] === 'folha') return renderDesFolha(app, d);
  if (d && p[1] === 'guia') return renderDesGuia(app, d);
  if (d) return desAbrir(app, d, p[1]);
  var itens = desItens(), l = itens.filter(function (x) { return filtroPassa(x.anos, x.temas); });
  app.innerHTML = '<div class="wrap sec arr-ind"><div class="mapas-topo"><h1>Desafios em grupo</h1><a class="btn o" href="#arrastar">← Jogos</a></div>' +
    '<p class="imp-intro">Para boa parte da aula. Dá uma folha a cada grupo e projeta o problema. Os grupos debatem, decidem na folha e entregam-ta. Copias os códigos das folhas, tapados no ecrã, e mostras as soluções todas ao mesmo tempo. Em <b>Guia</b> tens as soluções e o que convém saber antes da aula.</p>' +
    filtroHtml(itens) + (l.length ? desCartoes(l) : filtroVazio('desafios')) + '</div>';
  filtroLigar(app, function () { renderDesafios(app, ''); });
}
/* Um cartão por desafio, com as versões fácil e difícil juntas. A lista abre-se por um botão da página Jogos (decisão do Nuno, 26/12/2026). */
function desItens() {
  var pares = DESAFIOS.reduce(function (l, d) { return l.concat(d.par || []); }, []);
  return DESAFIOS.filter(function (d) { return pares.indexOf(d.id) < 0; }).map(function (d) { return { d: d, anos: [d.ano], temas: temasLigados('desafio', d.id) }; });
}
function desCartoes(itens) {
  return '<div class="grelha">' + itens.map(function (y) {
    var d = y.d, l = [d].concat((d.par || []).map(getDesafio));
    var bts = function (n, fim, cls) { return '<div class="des-ac"><span>' + n + '</span>' + l.map(function (x, i) { return '<a class="btn ' + (cls && !i ? 'p' : 'o') + ' s" href="#desafios/' + x.id + fim + '" aria-label="' + n + ': ' + esc(desNivel(x)) + '">' + x.nivel + '</a>'; }).join('') + '</div>'; };
    return '<article class="cartao arr-cartao"><span class="unid">' + d.ano + '.º ano</span><h3><span aria-hidden="true">' + d.ic + '</span> ' + esc(d.grupo || d.t) + '</h3><p>' + esc(d.d) + '</p>' + bts('Projetar', '/problema', 1) + bts('Folha', '/folha') + bts('Guia', '/guia') + '</article>';
  }).join('') + '</div>';
}

/* ---------- O desafio projetado ---------- */
function desAbrir(app, d, ecra) {
  DES.d = d; DES.est = desLer(d); DES.aviso = '';
  DES.ecra = DES_ECRAS.some(function (e) { return e[0] === ecra; }) ? ecra : 'problema';
  DES.g = -1; DES.rasc = null;
  app.innerHTML = '<div class="wrap sec"><p><a class="btn o" href="#desafios">← Desafios</a></p></div>';
  var el = document.createElement('div'); el.id = 'des'; el.className = 'arr des';
  document.body.appendChild(el); document.body.classList.add('arr-aberto');
  desDesenhar();
}
function desFechar() {
  var el = $('#des'); if (!el) return;
  clearInterval(DES.rel); DES.rel = null; DES.fim = DES.resta = 0;
  if (document.fullscreenElement && !emAula()) document.exitFullscreen().catch(function () {});
  el.remove(); document.body.classList.remove('arr-aberto'); DES.d = null;
}
function desIr(e) { DES.ecra = e; DES.aviso = ''; DES.g = -1; DES.rasc = null; history.replaceState(null, '', '#desafios/' + DES.d.id + '/' + e); desDesenhar(); $('.des-corpo').scrollTop = 0; }
/* O primeiro grupo que ainda não decidiu (ou -1, se já decidiram todos). */
function desProximo() { for (var i = 0; i < DES.est.n; i++) if (!DES.est.dec[i]) return i; return -1; }

function desDesenhar(foco) {
  var el = $('#des'), d = DES.d, i = DES_ECRAS.map(function (e) { return e[0]; }).indexOf(DES.ecra);
  var corpo = { problema: desProblema, dados: desDados, decisoes: d.tipo === 'mar' ? marPesca : desDecisoes, resultados: d.tipo === 'mar' ? marResultados : desResultados }[DES.ecra]();
  el.innerHTML = '<div class="pb"><span class="tt">' + esc(d.t) + '</span><span class="arr-niveis">' + DES_ECRAS.map(function (e, k) {
    return '<button class="btn s' + (k === i ? ' on' : '') + '" data-ecra="' + e[0] + '"' + (k === i ? ' aria-current="step"' : '') + '>' + (k + 1) + '. ' + (k === 2 && d.tipo === 'mar' ? 'Pesca' : e[1]) + '</button>';
  }).join('') + '</span><button class="btn s" id="desRel"></button><button class="btn s" id="desEcra">' + (document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro') + '</button>' +
    (emAula() && !CAD.voltar ? '' : '<button class="btn s p" id="desSair">' + (CAD.voltar ? 'Voltar ao caderno' : 'Sair') + '</button>') + '</div>' +
    '<div class="des-corpo ' + DES.ecra + '">' + corpo + '</div>';
  $$('[data-ecra]', el).forEach(function (b) { b.onclick = function () { desIr(b.dataset.ecra); }; });
  $('#desEcra').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) aulaEcra(el).requestFullscreen().catch(function () {}); };
  if ($('#desSair')) $('#desSair').onclick = function () { location.hash = CAD.voltar ? '#caderno/' + CAD.voltar : '#desafios'; };
  $('#desRel').onclick = desRelogio; desHora();
  ({ problema: desLigarProblema, dados: desLigarDados, decisoes: d.tipo === 'mar' ? marLigar : desLigarDecisoes, resultados: desLigarResultados })[DES.ecra](el);
  if (foco) { var f = $(foco, el); if (f && !f.disabled) f.focus({ preventScroll: true }); }
}

/* ---------- Relógio do debate: carregar no botão da barra para, continua ou começa ---------- */
function desRelogio() {
  if (DES.fim) { DES.resta = Math.max(0, DES.fim - Date.now()); DES.fim = 0; if (!DES.resta) DES.resta = 0; }
  else DES.fim = Date.now() + (DES.resta || 10 * 60000);
  desHora();
}
function desDebate(min) { DES.resta = 0; DES.fim = Date.now() + min * 60000; desHora(); }
function desHora() {
  var b = $('#desRel'); if (!b) return;
  clearInterval(DES.rel); DES.rel = DES.fim ? setInterval(desHora, 500) : null;
  var ms = DES.fim ? DES.fim - Date.now() : DES.resta, s = Math.ceil(ms / 1000), acabou = DES.fim && ms <= 0;
  if (acabou) { clearInterval(DES.rel); DES.rel = null; }
  b.classList.toggle('acabou', !!acabou); b.classList.toggle('on', !!DES.fim && !acabou);
  b.textContent = acabou ? '⏱ Acabou o tempo' : DES.fim || DES.resta ? '⏱ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + (DES.fim ? '' : ' (parado)') : '⏱ Debate';
  b.title = DES.fim && !acabou ? 'Parar o relógio' : 'Começar o relógio do debate';
}

/* ---------- 1. Problema ---------- */
var DES_ENTREGA = 'Escrevam a decisão <b>na folha</b> e entreguem-na, sem a mostrar aos outros grupos.';
function desProblema() {
  var d = DES.d, e = DES.est, t = function (x) { return desTxt(x, d, e.max); };
  var mais = function (k, n, v) { return '<div class="des-aj"><span>' + n + '</span><button class="btn s" data-menos="' + k + '" aria-label="Menos: ' + n + '">−</button><b>' + v + '</b><button class="btn s" data-mais="' + k + '" aria-label="Mais: ' + n + '">+</button></div>'; };
  return '<div class="des-prob"><div class="des-hist"><span class="des-ic" aria-hidden="true">' + d.ic + '</span><div>' + d.historia.map(function (x) { return '<p>' + t(x) + '</p>'; }).join('') + '</div></div>' +
    '<p class="des-pede">' + t(d.pede) + '</p>' +
    '<div class="des-duas"><section><h2>Regras</h2><ul>' + d.regras.map(function (x) { return '<li>' + t(x) + '</li>'; }).join('') + (d.tipo === 'mar' ? '' : '<li>' + DES_ENTREGA + '</li>') + '</ul></section>' +
    '<section class="des-ganha"><h2>Quem ganha?</h2><p>' + t(DES_CRIT[e.crit].f) + '</p>' + desCriterios() + '</section></div></div>' +
    '<div class="des-pe">' + mais('n', 'Grupos', e.n) + (d.max ? mais('max', d.un === 'kg' ? 'Peso' : 'Dinheiro', e.max + ' ' + d.un) : '') + '<button class="btn p" data-ecra="dados">Ver os dados →</button></div>';
}
function desCriterios() {
  if (DES.d.criterios.length < 2) return '';
  return '<div class="des-crit" role="group" aria-label="Quem ganha">' + DES.d.criterios.map(function (k) { return '<button class="chip' + (k === DES.est.crit ? ' on' : '') + '" data-crit="' + k + '" aria-pressed="' + (k === DES.est.crit) + '">' + DES_CRIT[k].n + '</button>'; }).join('') + '</div>';
}
function desLigarCriterios(el) { $$('[data-crit]', el).forEach(function (b) { b.onclick = function () { DES.est.crit = b.dataset.crit; desGuardar(); desDesenhar('[data-crit="' + b.dataset.crit + '"]'); }; }); }
function desLigarProblema(el) {
  desLigarCriterios(el);
  var muda = function (k, s, foco) {
    var e = DES.est, d = DES.d;
    if (k === 'n') { e.n = Math.max(2, Math.min(8, e.n + s)); e.mar = []; e.ok = 0; } else e.max = Math.max(d.passo, e.max + s * d.passo);
    desGuardar(); desDesenhar(foco);
  };
  $$('[data-menos]', el).forEach(function (b) { b.onclick = function () { muda(b.dataset.menos, -1, '[data-menos="' + b.dataset.menos + '"]'); }; });
  $$('[data-mais]', el).forEach(function (b) { b.onclick = function () { muda(b.dataset.mais, 1, '[data-mais="' + b.dataset.mais + '"]'); }; });
}

/* ---------- 2. Dados ---------- */
function desDados() {
  var d = DES.d, max = DES.est.max, ori = d.tipo === 'orientacao';
  if (d.tipo === 'mar') return marDados(d);
  return d.tipo === 'passeio' || d.contas || d.largo ? (d.tipo === 'passeio' ? pasDados(d) : desDadosContas(d)) + desPeDados(d, max) : '<div class="des-dados ' + (d.tipo === 'percurso' || d.fig || ori ? 'com-fig' : '') + '">' +
    (ori ? '<div class="des-fig">' + oriMapa(d, []) + '</div>' : d.tipo === 'percurso' ? '<div class="des-mapa">' + desMapa(d, []) + '</div>' : d.fig ? '<div class="des-fig" role="img" aria-label="' + esc(d.figAlt) + '">' + desFig(d, []) + '</div>' : '') +
    '<div class="des-tab">' + (ori ? oriPistas(d) : d.tipo === 'percurso' ? desHorario(d) : desOpcoes(d)) + '<p class="des-fonte">' + esc(d.fonte) + '</p></div></div>' + desPeDados(d, max);
}
function desPeDados(d, max) {
  return '<div class="des-pe"><p>' + desTxt(d.pede, d, max) + '</p><span class="des-min">Debate: ' + [5, 10, 15].map(function (m) { return '<button class="btn s" data-min="' + m + '">' + m + ' min</button>'; }).join('') + '</span><button class="btn p" data-ecra="decisoes">Recolher as folhas →</button></div>';
}
function desLigarDados(el) { $$('[data-min]', el).forEach(function (b) { b.onclick = function () { desDebate(+b.dataset.min); }; }); }
function desHorario(d) {
  return '<div class="des-hor">' + Object.keys(d.sitios).map(function (s) {
    var l = d.ligacoes.filter(function (x) { return x[1] === s; });
    return l.length ? '<table><caption>De ' + esc(d.sitios[s].n) + '</caption><tbody>' + l.map(function (x) {
      return '<tr><td>' + desLetra(desCodLig(d, x)) + esc(d.sitios[x[2]].n) + '</td><td><span aria-hidden="true">' + DES_MEIOS[x[3]].ic + '</span> ' + esc(x[4]) + '</td><td>' + desTempo(x[5]) + '</td><td>' + x[6] + ' €</td></tr>';
    }).join('') + '</tbody></table>' : '';
  }).join('') + '</div>';
}
/* Com contas, os dados são muitos: o mapa e a tabela em cima, as outras escolhas lado a lado por baixo. */
function desDadosContas(d) {
  return '<div class="dp-dados dc"><div class="dp-cima"><div class="des-fig" role="img" aria-label="' + esc(d.figAlt) + '">' + desFig(d, []) + '</div><div class="scroll">' + desOpcoes(d, d.partes.filter(function (p) { return p.colunas; })) + desDias(d) + '</div></div><div class="dc-ops' + (d.largo ? ' uma' : '') + '">' + d.partes.filter(function (p) { return !p.colunas && !p.razao; }).map(function (p) { return '<section>' + desOpcoes(d, [p]) + '</section>'; }).join('') + '</div><p class="des-fonte">' + esc(d.fonte) + '</p></div>';
}
function desOpcoes(d, partes) {
  return (partes || d.partes).map(function (p) {
    if (p.razao || p.repete) return '';
    if (p.colunas) return '<table class="des-t"><thead><tr><th>' + esc(p.nd || p.n) + '</th>' + p.colunas.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + p.ops.map(function (o, i) { return '<tr><th scope="row">' + (p.letra ? desLetra(desCod(d, p, i)) + ' ' : '') + (d.agua ? '<span aria-hidden="true">' + o.ic + '</span> ' : '') + esc(o.n) + '</th>' + o.v.map(function (v) { return '<td>' + esc(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
    return '<h2>' + esc(p.n) + '</h2><div class="des-ops' + (p.curta ? ' curtas c4' : p.tres ? ' tres' : '') + '">' + p.ops.map(function (o, i) { return '<div class="des-op">' + desOp(o, d, desCod(d, p, i)) + '</div>'; }).join('') + '</div>';
  }).join('');
}
function desLetra(c) { return '<i class="des-let">' + c + '</i>'; }
function desOp(o, d, cod) { return (cod ? desLetra(cod) : '') + (o.ic ? '<span class="ic" aria-hidden="true">' + o.ic + '</span>' : '') + '<span class="tx"><b>' + esc(o.n) + '</b>' + (o.d ? '<small>' + esc(o.d) + '</small>' : '') + (o.sim ? '<small class="sim">' + esc(o.sim) + '</small><small class="nao">' + esc(o.nao) + '</small>' : '') + '</span>' + (typeof o.c === 'number' ? '<strong>' + (typeof o.t === 'number' && o.t ? desTempo(o.t) + '<br>' : '') + o.c + ' ' + d.un + '</strong>' : ''); }

/* Mapa de Portugal com a rede; o Algarve, onde os lugares estão muito juntos, tem um quadro ampliado.
   A escala é sempre igual nos dois sentidos. */
function desMapa(d, dec, folha) {
  if (d.mapa) return desEuropa(d, dec);
  var M = window.GEO_PT.portugal, L = 580, Q = { x: 356, y: 548, w: 214, h: 210, k: 9.4, cx: 183, cy: 714 }, s = d.sitios;
  var pos = function (id) { return window.geoProjBase('portugal', s[id].g[0], s[id].g[1]); };
  var amp = function (p) { return [Q.x + Q.w / 2 + (p[0] - Q.cx) * Q.k, Q.y + Q.h / 2 + (p[1] - Q.cy) * Q.k]; };
  var onde = function (id) { return s[id].zoom ? amp(pos(id)) : pos(id); };
  var pares = {}, linhas = '';
  /* Cada par de lugares tem um arco; ligações diferentes entre os mesmos dois não se desenham duas vezes. */
  var arco = function (a, b, cls, cor) {
    var p = onde(a), q = onde(b), dx = q[0] - p[0], dy = q[1] - p[1], f = a === 'braga' ? -.1 : .04;
    if (a === 'braga' && b === 'porto') f = 0;
    if (s[b].zoom) f = s[a].zoom ? 0 : -.12;
    return '<path class="' + cls + '"' + (cor ? ' stroke="' + cor + '"' : '') + ' d="M' + p + 'Q' + (p[0] + dx / 2 - dy * f) + ',' + (p[1] + dy / 2 + dx * f) + ' ' + q + '"/>';
  };
  d.ligacoes.forEach(function (x) { var k = x[1] + x[2]; if (!pares[k]) { pares[k] = 1; linhas += arco(x[1], x[2], 'dm-l'); } });
  var c = desConta(d, dec), passou = [d.de].concat(c.lig.map(function (x) { return x[2]; }));
  linhas += c.lig.map(function (x) { return arco(x[1], x[2], 'dm-v', DES_MEIOS[x[3]].cor); }).join('');
  var terra = M.regioes.map(function (r) { return '<path d="' + r.d + '"/>'; }).join('');
  return '<svg class="dm' + (folha ? ' pb-folha' : '') + '" viewBox="0 0 ' + L + ' ' + M.H + '" role="img" aria-label="Mapa de Portugal com os lugares e as ligações"><defs><clipPath id="dmQ"><rect x="' + Q.x + '" y="' + Q.y + '" width="' + Q.w + '" height="' + Q.h + '" rx="8"/></clipPath></defs>' +
    '<rect class="dm-mar" width="' + L + '" height="' + M.H + '"/><g class="dm-esp">' + M.viz.map(function (v) { return '<path d="' + v.d + '"/>'; }).join('') + '</g><g class="dm-terra">' + terra + '</g>' +
    '<rect class="dm-lupa" x="' + (Q.cx - Q.w / 2 / Q.k) + '" y="' + (Q.cy - Q.h / 2 / Q.k) + '" width="' + Q.w / Q.k + '" height="' + Q.h / Q.k + '"/>' +
    '<g clip-path="url(#dmQ)"><rect class="dm-mar" x="' + Q.x + '" y="' + Q.y + '" width="' + Q.w + '" height="' + Q.h + '"/><g class="dm-terra semlinha" transform="translate(' + (Q.x + Q.w / 2) + ' ' + (Q.y + Q.h / 2) + ') scale(' + Q.k + ') translate(' + -Q.cx + ' ' + -Q.cy + ')">' + terra + '</g></g>' +
    '<rect class="dm-q" x="' + Q.x + '" y="' + Q.y + '" width="' + Q.w + '" height="' + Q.h + '" rx="8"/><text class="dm-p" x="' + (Q.x + 9) + '" y="' + (Q.y + 20) + '">Algarve, ampliado</text>' + linhas +
    Object.keys(s).map(function (id) {
      var p = onde(id), r = s[id].r, cls = id === c.em && !folha && DES.ecra === 'decisoes' ? ' aqui' : passou.indexOf(id) >= 0 && dec.length ? ' foi' : '';
      return '<circle class="dm-c' + cls + '" cx="' + p[0] + '" cy="' + p[1] + '" r="8"/><text x="' + (p[0] + r[0]) + '" y="' + (p[1] + r[1]) + '"' + (r[2] ? ' text-anchor="' + r[2] + '"' : '') + (s[id].zoom ? ' class="dm-z"' : '') + '>' + esc(s[id].n) + '</text>';
    }).join('') + '</svg>';
}

/* ---------- 3. Folhas: o professor copia o código de cada uma ---------- */
function desFolhas() {
  var d = DES.d, e = DES.est, l = '', i, todas = desProximo() < 0;
  for (i = 0; i < e.n; i++) l += '<li class="' + (e.dec[i] ? 'ok' : '') + '"><b>Grupo ' + (i + 1) + '</b>' + (e.dec[i] ? '<span class="des-ok">✓ Folha registada</span><button class="btn s" data-corrige="' + i + '">Corrigir</button>' :
    '<input class="des-cod" data-cod="' + i + '" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Código da folha do Grupo ' + (i + 1) + '"><button class="btn s p" data-guarda="' + i + '">Registar</button><button class="btn s" data-rato="' + i + '">Com o rato</button>') + '<em role="status">' + (DES.aviso && DES.avisoG === i ? esc(DES.aviso) : '') + '</em></li>';
  return '<div class="des-folhas"><h2>' + (todas ? 'As folhas estão todas registadas' : 'Entreguem as folhas') + '</h2><ol>' + l + '</ol></div>' +
    '<div class="des-pe"><p class="des-dica">' + (todas ? '' : 'Professor: escreve ' + (d.tipo === 'orientacao' ? 'as direções e os passos de cada folha (por exemplo, N2 E1)' : d.tipo === 'passeio' ? 'as duas primeiras colunas do quadro, linha a linha (por exemplo, 1A2B3)' : d.tipo === 'percurso' ? 'as letras do percurso, por ordem' : 'o que está nos quadrados de cada folha') + ' e carrega em Enter. No ecrã só aparecem pontos. «Com o rato» deixa a escolha à vista.') + '</p><button class="btn p" data-ecra="resultados">Resultados →</button></div>';
}
function desRegista(g, dec) { var e = DES.est; e.dec[g] = dec; e.passo = 0; e.votos = {}; e.visto = 0; DES.aviso = ''; DES.rasc = null; DES.g = -1; desGuardar(); }
function desLigarFolhas(el) {
  var guarda = function (g) {
    var r = desLerCodigo(DES.d, $('[data-cod="' + g + '"]', el).value);
    if (r.dec) desRegista(g, r.dec); else { DES.aviso = r.erro; DES.avisoG = g; }
    desDesenhar(r.dec ? '.des-cod,.des-pe .btn.p' : '[data-cod="' + g + '"]');
  };
  $$('[data-cod]', el).forEach(function (x) { x.onkeydown = function (ev) { if (ev.key === 'Enter') guarda(+x.dataset.cod); }; });
  $$('[data-guarda]', el).forEach(function (b) { b.onclick = function () { guarda(+b.dataset.guarda); }; });
  $$('[data-corrige]', el).forEach(function (b) { b.onclick = function () { var g = +b.dataset.corrige; delete DES.est.dec[g]; DES.est.visto = 0; DES.est.passo = 0; DES.est.votos = {}; DES.aviso = ''; desGuardar(); desDesenhar('[data-cod="' + g + '"]'); }; });
  $$('[data-rato]', el).forEach(function (b) { b.onclick = function () { DES.g = +b.dataset.rato; DES.rasc = []; DES.aviso = ''; desDesenhar(); }; });
}
/* A mesma folha, marcada com o rato: útil com o projetor desligado, ou para mostrar como se faz. */
function desDecisoes() {
  if (DES.g < 0) return desFolhas();
  var d = DES.d, e = DES.est, g = DES.g, bts = '<div class="des-gs"><button class="btn o s" id="desLista">← Folhas</button><b>Grupo ' + (g + 1) + '</b></div>';
  if (!DES.rasc) DES.rasc = [];
  var r = DES.rasc, falta = r.length ? desRegra(d, r, e.max) : '', c = desConta(d, r), passa = d.max && c.eur > e.max, corpo;
  if (d.tipo === 'percurso') {
    var l = d.ligacoes.filter(function (x) { return x[1] === c.em; }), s = d.sitios;
    corpo = '<div class="des-per"><div class="des-mapa">' + desMapa(d, r) + '</div><section><h2>' + (l.length ? 'Estão em ' + esc(s[c.em].n) + '. Como seguem?' : 'Chegaram a ' + esc(s[c.em].n) + '!') + '</h2><div class="des-lig">' + l.map(function (x) {
      return '<button class="des-op" data-lig="' + x[0] + '" style="--c:' + DES_MEIOS[x[3]].cor + '"><span class="ic" aria-hidden="true">' + DES_MEIOS[x[3]].ic + '</span><span class="tx"><b>Para ' + esc(s[x[2]].n) + '</b><small>' + esc(x[4]) + '</small></span><strong>' + desTempo(x[5]) + '<br>' + x[6] + ' €</strong></button>';
    }).join('') + '</div>' + (l.length ? '' : '<p>Confirmem o tempo e o dinheiro. Se estiver tudo bem, carreguem em <b>Registar decisão</b>.</p>') + '</section><section class="des-iti"><h2>Percurso do Grupo ' + (g + 1) + '</h2><ol>' + (c.lig.map(function (x, i) {
      return (i ? '<li class="esp">Espera de ' + desTempo(d.espera) + '</li>' : '') + '<li><span aria-hidden="true">' + DES_MEIOS[x[3]].ic + '</span> <span>' + esc(s[x[1]].n) + ' → <b>' + esc(s[x[2]].n) + '</b><small>' + esc(x[4]) + ', ' + desTempo(x[5]) + ', ' + x[6] + ' €</small></span></li>';
    }).join('') || '<li class="esp">Ainda não saíram de ' + esc(s[d.de].n) + '.</li>') + '</ol>' + (r.length ? '<button class="btn o s" id="desVolta">← Tirar a última</button>' : '') + '</section></div>';
  } else if (d.tipo === 'orientacao') corpo = oriDecidir(d, r, c, g);
  else if (d.tipo === 'passeio') corpo = pasDecidir(d, r, c);
  else corpo = d.partes.filter(function (p) { return p.razao; }).map(desParte).join('') + '<div class="des-esc' + (d.fig ? ' com-fig' : '') + '">' + (d.fig ? '<div class="des-fig" role="img" aria-label="' + esc(d.figAlt) + '">' + desFig(d, r) + '</div>' : '') + '<div>' + d.partes.filter(function (p) { return !p.razao; }).map(desParte).join('') + '</div></div>';
  function desParte(p) {
    return '<div' + (p.razao ? ' class="des-raz"' : '') + '><h2>' + esc(p.n) + '</h2><div class="des-ops' + (p.colunas ? ' curtas' : p.curta ? ' curtas c4' : '') + '">' + p.ops.map(function (o, i) { var on = r.indexOf(o.id) >= 0; return '<button class="des-op' + (on ? ' on' : '') + '" data-op="' + o.id + '" aria-pressed="' + on + '">' + desOp(o, d, p.colunas && !p.letra ? '' : desCod(d, p, i)) + '</button>'; }).join('') + '</div></div>';
  }
  return bts + corpo + '<div class="des-pe"><p class="' + (DES.aviso || falta && d.tipo === 'escolha' ? 'errado' : '') + '" role="status">' + esc(DES.aviso || (falta && d.tipo === 'escolha' ? falta : 'Marca o que está na folha do Grupo ' + (g + 1) + '.')) + '</p>' +
    (d.tipo === 'percurso' ? '<span class="des-tot"><small>Tempo</small> ' + desTempo(c.min) + '</span>' : '') + (d.max ? '<span class="des-tot' + (passa ? ' mau' : '') + '"><small>' + (d.un === 'kg' ? 'Levam' : 'Gastam') + '</small> ' + c.eur + ' de ' + e.max + ' ' + d.un + '</span>' : '') +
    '<button class="btn p" id="desReg">Registar decisão</button></div>';
}
function desLigarDecisoes(el) {
  var d = DES.d;
  if (DES.g < 0) return desLigarFolhas(el);
  $('#desLista').onclick = function () { DES.g = -1; DES.rasc = null; DES.aviso = ''; desDesenhar(); };
  $$('[data-lig]', el).forEach(function (b) { b.onclick = function () { DES.rasc.push(b.dataset.lig); DES.aviso = ''; desDesenhar('.des-lig .des-op,#desReg'); }; });
  $$('[data-rumo]', el).forEach(function (b) { b.onclick = function () { DES.aviso = oriPasso(d, DES.rasc, b.dataset.rumo); desDesenhar('[data-rumo="' + b.dataset.rumo + '"]'); }; });
  $$('[data-pas]', el).forEach(function (b) { b.onclick = function () { DES.rasc.push(b.dataset.pas); DES.aviso = ''; desDesenhar('[data-pas],#desReg'); }; });
  if ($('#desVolta')) $('#desVolta').onclick = function () { DES.rasc.pop(); DES.aviso = ''; desDesenhar('#desVolta'); };
  $$('[data-op]', el).forEach(function (b) {
    b.onclick = function () {
      DES.aviso = '';
      var id = b.dataset.op, r = DES.rasc, p = d.partes.filter(function (x) { return x.ops.some(function (o) { return o.id === id; }); })[0], y = $('.des-corpo').scrollTop;
      if (r.indexOf(id) >= 0) r.splice(r.indexOf(id), 1);
      else {
        /* Quando só se pode escolher uma, a nova toma o lugar da outra. */
        if (p.max === 1) r = DES.rasc = r.filter(function (x) { return !p.ops.some(function (o) { return o.id === x; }); });
        if (r.filter(function (x) { return p.ops.some(function (o) { return o.id === x; }); }).length >= p.max) DES.aviso = 'Já escolheram ' + p.max + '. Tirem um para poderem pôr outro.';
        else r.push(id);
      }
      desDesenhar('[data-op="' + id + '"]'); $('.des-corpo').scrollTop = y;
    };
  });
  if ($('#desReg')) $('#desReg').onclick = function () {
    DES.aviso = desErro(d, DES.rasc);
    if (!DES.aviso) desRegista(DES.g, DES.rasc);
    desDesenhar();
  };
}

/* ---------- 4. Resultados ---------- */
function desResultados() {
  var d = DES.d, e = DES.est, fs = desFeitos(), fim = desAcabou(), voto = e.crit === 'voto';
  if (!fs.length) return '<div class="des-reg"><h2>Ainda não há folhas registadas</h2><div class="acoes"><button class="btn p" data-ecra="decisoes">Recolher as folhas →</button></div></div>';
  if (!e.visto) return '<div class="des-reg"><p class="gr" aria-hidden="true">' + d.ic + '</p><h2>' + (fs.length === e.n ? 'As folhas estão todas entregues' : 'Há ' + fs.length + (fs.length > 1 ? ' folhas registadas' : ' folha registada') + ' de ' + e.n) + '</h2><div class="acoes">' + (fs.length < e.n ? '<button class="btn o" data-ecra="decisoes">Recolher as que faltam</button>' : '') + '<button class="btn p" id="desMostra">Mostrar as soluções →</button></div></div>';
  var l = fim ? desOrdem() : fs, melhor = desValor(l[0]), ha = fim && melhor > (voto ? 0 : -1e9), ganha = ha ? l.filter(function (g) { return desValor(g) === melhor; }) : [];
  var cab, cel, res = function (c, g) { return d.tipo === 'percurso' ? [d.sitios[d.de].n].concat(c.lig.map(function (x) { return DES_MEIOS[x[3]].ic + ' ' + d.sitios[x[2]].n; })).join(' → ') : c.ops.map(function (o) { return (o.ic ? o.ic + ' ' : '') + o.n; }).join(', '); };
  if (d.tipo === 'percurso') { cab = ['Tempo', 'Dinheiro'].concat(e.crit === 'equilibrio' ? ['Pontos'] : []); cel = function (c) { return [desTempo(c.min), c.eur + ' €'].concat(e.crit === 'equilibrio' ? [fmtN(c.pontos)] : []); }; }
  else if (d.tipo === 'orientacao') { cab = ['Passos', 'Água gasta']; cel = function (c) { return [c.passos, c.gasta + (c.gasta === 1 ? ' garrafa' : ' garrafas')]; }; res = function (c) { return c.pocos.map(function (p) { return '💧 Poço ' + p; }).concat(c.chegou ? '🏠 Aldeia' : '…').join(' → '); }; }
  else if (d.tipo === 'passeio') { cab = ['Tempo', 'Dinheiro', 'Estrelas']; cel = function (c) { return [desTempo(c.min), c.eur + ' €', c.estrelas + ' ★']; }; res = function (c) { return pasTexto(d, c); }; }
  else if (d.missoes) {
    cab = fim ? ['Missões', 'Distância'] : []; cel = function (c) { return fim ? [c.certas + ' de ' + d.partes.length, fmtN(c.km) + ' km'] : []; };
    res = function (c) { return c.ops.map(function (o) { return (fim ? (o.certo ? '✓ ' : '✗ ') : '') + o.n; }).join(' → '); };
  }
  else if (d.sobra) { cab = ['Dinheiro', d.sobra.n]; cel = function (c) { return [c.eur + ' ' + d.un, desTempo(Math.max(0, c.sobra))]; }; res = function (c) { return c.ops.map(function (o) { return o.ic + ' ' + o.n; }).join(' → '); }; }
  else if (d.contas) { cab = ['Viagens por dia', 'Gastam por mês', 'Sobram']; cel = function (c) { return [desTempo(c.min), c.eur + ' ' + d.un, Math.max(0, e.max - c.eur) + ' ' + d.un]; }; }
  else if (desTemTempo(d)) { cab = ['Tempo', 'Dinheiro']; cel = function (c) { return [desTempo(c.min), c.eur + ' ' + d.un]; }; }
  else if (d.agua) { cab = ['Gastam', 'Água'].concat(fim ? ['Lucro normal', 'Lucro no ano seco'] : []); cel = function (c) { return [c.eur + ' ' + d.un, c.agua + ' 💧'].concat(fim ? c.lucro.map(function (x) { return (x < 0 ? '−' : '') + Math.abs(x) + ' ' + d.un; }) : []); }; }
  else if (!d.anos && !d.indicadores) { cab = []; cel = function () { return []; }; }
  else if (d.anos) { cab = [d.medida || 'Famílias']; cel = function (c, g) { var x = desConta(d, e.dec[g], e.passo), p = c.perdas[e.passo - 1] || 0; return ['<span class="des-fam"><i style="width:' + x.ficam / d.inicio * 100 + '%"></i></span><b>' + x.ficam + '</b>' + (fim ? '' : '<em>' + (p ? '−' + p : '') + '</em>')]; }; }
  else { cab = ['Gastou'].concat(fim ? d.indicadores.map(function (i) { return i[1]; }).concat(e.crit === 'voto' ? [] : ['Total']) : []); cel = function (c) { return [c.eur + ' ' + d.un].concat(fim ? c.ind.map(function (v, k) { var s = v - d.indicadores[k][2]; return '<b class="des-i ' + (s > 0 ? 'sobe' : s < 0 ? 'desce' : '') + '">' + v + (s > 0 ? ' ▲' : s < 0 ? ' ▼' : '') + '</b>'; }).concat(e.crit === 'voto' ? [] : [c.pontos]) : []); }; }
  var a = d.anos && e.passo ? d.anos[e.passo - 1] : null, falta = e.n - fs.length;
  return (a ? '<div class="des-ano" role="status"><span aria-hidden="true">' + a.ic + '</span><div><h2>' + esc(a.t) + '</h2><p>' + esc(a.d) + '</p></div></div>' : '') +
    (ganha.length ? '<div class="des-venc" role="status">🏆 ' + (ganha.length > 1 ? 'Empate: ' : 'Ganha o ') + desNomes(ganha) + '</div>' : '') +
    ((desRazao(d) || d.missoes || d.tipo === 'passeio' || d.mapa) && fs.length > 1 ? '<p class="des-aviso">Soluções diferentes: <b>' + fs.map(function (g) { return d.mapa ? e.dec[g].join() : desConta(d, e.dec[g]).ops.map(function (o) { return d.agua ? o.n : o.id || o.n; }).sort().join(); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).length + '</b> em ' + fs.length + ' grupos.</p>' : '') +
    (falta ? '<p class="des-aviso">' + (falta === 1 ? 'Falta a folha de 1 grupo.' : 'Faltam as folhas de ' + falta + ' grupos.') + '</p>' : '') +
    '<div class="scroll"><table class="des-t des-res"><thead><tr>' + (ha ? '<th>Lugar</th>' : '') + '<th>Grupo</th>' + (desRazao(d) ? '<th>' + esc(desRazao(d).n) + '</th>' : '') + '<th>Decisão</th>' + cab.map(function (c) { return '<th class="n">' + esc(c) + '</th>'; }).join('') + (voto && fim ? '<th class="n">Votos</th>' : '') + '</tr></thead><tbody>' + l.map(function (g) {
      var c = desConta(d, e.dec[g]), v = desValor(g);
      return '<tr' + (ganha.indexOf(g) >= 0 ? ' class="g1"' : '') + '>' + (ha ? '<td class="lug">' + (l.filter(function (x) { return desValor(x) > v; }).length + 1) + '.º</td>' : '') + '<th scope="row">Grupo ' + (g + 1) + '</th>' + (c.razao ? '<td class="dec">' + c.razao.ic + ' ' + esc(c.razao.n) + '</td>' : '') + '<td class="dec">' + esc(res(c, g)) + (desFalhou(g) ? '<small class="des-falha">' + esc(desFalhou(g)) + '</small>' : '') + '</td>' + cel(c, g).map(function (x) { return '<td class="n">' + x + '</td>'; }).join('') +
        (voto && fim ? desFalhou(g) ? '<td class="n">Não conta</td>' : '<td class="n des-v"><button class="btn s" data-v="' + g + '" data-s="-1" aria-label="Tirar um voto ao Grupo ' + (g + 1) + '">−</button><b>' + (e.votos[g] || 0) + '</b><button class="btn s" data-v="' + g + '" data-s="1" aria-label="Dar um voto ao Grupo ' + (g + 1) + '">+</button></td>' : '') + '</tr>';
    }).join('') + '</tbody></table></div>' +
    (fim && fs.length > 1 ? (d.mapa ? '<div class="des-lado">' + desPercursos(d, fs) + desGrafico(d, fs) + '</div>' : desGrafico(d, fs)) : '') +
    (d.missoes && fim ? '<div class="des-resp"><h2>As respostas</h2><ul>' + d.partes.map(function (p) { return '<li><b>Missão ' + p.n.charAt(0) + '.</b> ' + esc(p.porque) + '</li>'; }).join('') + '</ul></div>' : '') +
    (d.indicadores && fim ? '<p class="des-nota">Todos começaram com ' + d.indicadores[0][2] + ' em cada coluna. O máximo é 10.</p>' : '') +
    (d.tipo === 'orientacao' ? oriResultado(d, e.dec[l[0]], 'O caminho do Grupo ' + (l[0] + 1)) : '') +
    (fim ? '<div class="des-duas"><section><h2>Quem ganha?</h2><p>' + desTxt(DES_CRIT[e.crit].f, d, e.max) + '</p>' + desCriterios() + '</section><section><h2>Para debater</h2><ul>' + d.debate.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section></div>' : '') +
    '<div class="des-pe"><button class="btn o" id="desLimpa">Começar de novo</button><p></p>' + (desPassos(d) && e.passo ? '<button class="btn" id="desAtras">← ' + (d.anos ? 'Voltar atrás' : 'Esconder') + '</button>' : '') + (fim ? '' : '<button class="btn p" id="desSeg">' + (d.missoes ? 'Ver quem acertou →' : !e.passo ? 'E depois? →' : e.passo === d.anos.length ? 'Ver quem ganha →' : 'O que aconteceu a seguir? →') + '</button>') + '</div>';
}
/* O tempo e o dinheiro de cada grupo no mesmo gráfico: vê-se quem pagou para ganhar tempo. Os traços são os limites. */
function desGrafico(d, fs) {
  var lim = d.sobra ? d.sobra.total - d.sobra.min : d.limite;
  if (!d.sobra && d.tipo !== 'passeio' && d.tipo !== 'percurso' && !d.contas) return '';
  var W = 900, H = 330, x0 = 92, y0 = 268, max = DES.est.max, cs = fs.map(function (g) { return desConta(d, DES.est.dec[g]); });
  var mt = Math.ceil(Math.max.apply(null, cs.map(function (c) { return c.min; }).concat(lim || 0)) * 1.08 / 60), me = Math.max.apply(null, cs.map(function (c) { return c.eur; }).concat(max)) * 1.12;
  var X = function (m) { return x0 + m / (mt * 60) * (W - x0 - 30); }, Y = function (e) { return y0 - e / me * (y0 - 24); }, passo = [5, 10, 20, 50, 100, 200, 500].filter(function (p) { return me / p < 8; })[0], horas = mt > 12 ? 6 : 1, g = '', i, iguais = {};
  for (i = 0; i <= mt; i += horas) g += '<path class="g" d="M' + X(i * 60) + ',' + y0 + 'v7"/><text x="' + X(i * 60) + '" y="' + (y0 + 28) + '" text-anchor="middle">' + i + ' h</text>';
  for (i = 0; i <= me; i += passo) g += '<path class="g" d="M' + x0 + ',' + Y(i) + 'H' + (W - 30) + '"/><text x="' + (x0 - 12) + '" y="' + (Y(i) + 6) + '" text-anchor="end">' + i + ' €</text>';
  if (lim) g += '<path class="l" d="M' + X(lim) + ',24V' + y0 + '"/>';
  g += '<path class="l" d="M' + x0 + ',' + Y(max) + 'H' + (W - 30) + '"/>';
  /* Grupos quase no mesmo ponto ficam lado a lado, para se lerem todos os números. */
  fs.forEach(function (n, k) {
    var x = X(cs[k].min), y = Y(cs[k].eur), p = Object.keys(iguais).filter(function (q) { q = q.split(','); return Math.abs(q[0] - x) < 26 && Math.abs(q[1] - y) < 26; })[0] || x + ',' + y;
    (iguais[p] = iguais[p] || []).push(n);
  });
  return '<figure class="des-graf"><figcaption>' + (d.sobra ? 'Tempo em viagem e dinheiro' : d.contas ? 'Viagens por dia e dinheiro por mês' : 'Tempo e dinheiro') + ' de cada grupo</figcaption><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gráfico com o tempo e o dinheiro de cada grupo. Os valores estão na tabela.">' + g + Object.keys(iguais).map(function (p) {
    return iguais[p].map(function (n, k) { return '<g transform="translate(' + p + ') translate(' + (k * 30 - (iguais[p].length - 1) * 15) + ' 0)" class="' + (desFalhou(n) ? 'mau' : '') + '"><circle r="17"/><text y="7" text-anchor="middle">' + (n + 1) + '</text></g>'; }).join('');
  }).join('') + '<text x="' + (W - 30) + '" y="' + (H - 8) + '" text-anchor="end">Mais tempo →</text><text x="' + x0 + '" y="' + (H - 8) + '">↑ Mais dinheiro. A tracejado: os limites.</text></svg></figure>';
}
/* Todos os percursos no mesmo mapa, lado a lado, com um traço por transporte (igual ao que os alunos desenham na folha). */
var DES_COR = ['#D8432A', '#2D5DA8', '#1f7a43', '#8b3fa0', '#a86400', '#0b7a86', '#c2307a', '#4a4a4a'], DES_TRACO = { comboio: '', autocarro: '16 10', carro: '2 11', taxi: '2 11' };
function desPercursos(d, fs) {
  if (!d.mapa) return '';
  var K = 11, O = window.geoProj(d.mapa.o, d.mapa.n), P = function (id) { var g = d.sitios[id].g, p = window.geoProj(g[0], g[1]); return [(p[0] - O[0]) * K, (p[1] - O[1]) * K]; };
  var linhas = fs.map(function (g, k) {
    return desConta(d, DES.est.dec[g]).lig.map(function (x) {
      var a = P(x[1]), b = P(x[2]), dx = b[0] - a[0], dy = b[1] - a[1], c = Math.sqrt(dx * dx + dy * dy) || 1, f = (k - (fs.length - 1) / 2) * 9, ox = -dy / c * f, oy = dx / c * f;
      return '<path d="M' + (a[0] + ox) + ',' + (a[1] + oy) + 'l' + dx + ',' + dy + '" fill="none" stroke="' + DES_COR[g] + '" stroke-width="6" stroke-linecap="' + (x[3] === 'carro' || x[3] === 'taxi' ? 'round' : 'butt') + '" stroke-dasharray="' + (DES_TRACO[x[3]] || '') + '"/>';
    }).join('');
  }).join('');
  return '<figure class="des-graf des-perc"><figcaption>Os percursos</figcaption>' + desEuropa(d, [], linhas) + '<p class="df-leg">' + fs.map(function (g) { return '<span><i class="ln" style="background:' + DES_COR[g] + '"></i>Grupo ' + (g + 1) + '</span>'; }).join('') + '</p>' + desTracos() + (d.paises ? '<p>Atravessam <b>' + esc(d.paises) + '</b>.</p>' : '') + '</figure>';
}
function desTracos() {
  return '<p class="df-leg">' + ['comboio', 'autocarro', 'carro'].map(function (m) { return '<span><svg viewBox="0 0 60 10" class="df-tr"><path d="M3,5H57" stroke="#000" stroke-width="5" stroke-linecap="' + (m === 'carro' ? 'round' : 'butt') + '" stroke-dasharray="' + DES_TRACO[m] + '"/></svg>' + DES_MEIOS[m].n + (m === 'carro' ? ' ou táxi' : '') + '</span>'; }).join('') + '</p>';
}
function desLigarResultados(el) {
  var e = DES.est;
  desLigarCriterios(el);
  $$('[data-v]', el).forEach(function (b) { b.onclick = function () { var g = b.dataset.v, y = $('.des-corpo').scrollTop; e.votos[g] = Math.max(0, (e.votos[g] || 0) + +b.dataset.s); desGuardar(); desDesenhar('[data-v="' + g + '"][data-s="' + b.dataset.s + '"]'); $('.des-corpo').scrollTop = y; }; });
  if ($('#desMostra')) $('#desMostra').onclick = function () { e.visto = 1; desGuardar(); desDesenhar(); };
  if ($('#desSeg')) $('#desSeg').onclick = function () { e.passo++; desGuardar(); desDesenhar('#desSeg'); $('.des-corpo').scrollTop = 0; };
  if ($('#desAtras')) $('#desAtras').onclick = function () { e.passo--; desGuardar(); desDesenhar('#desAtras'); };
  /* Pede um segundo clique: a janela de confirmação não se vê em ecrã inteiro. */
  if ($('#desLimpa')) $('#desLimpa').onclick = function () {
    if (!this.dataset.certo) { var b = this; b.dataset.certo = 1; b.textContent = 'Apagar as decisões?'; b.classList.add('d'); setTimeout(function () { if (b.isConnected) { delete b.dataset.certo; b.textContent = 'Começar de novo'; b.classList.remove('d'); } }, 4000); return; }
    var n = Object.assign(desNovo(DES.d), { n: e.n, crit: e.crit, max: e.max }); DES.est = n; desGuardar(); desIr('problema');
  };
}
document.addEventListener('keydown', function (e) {
  if (!$('#des') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === 'f' || e.key === 'F') $('#desEcra').click();
});
document.addEventListener('fullscreenchange', function () { if ($('#desEcra')) $('#desEcra').textContent = document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro'; });

/* ---------- A folha para cada grupo (A4) ---------- */
/* A tabela do percurso, uma linha por troço (pedido do Nuno, 24/12/2026). Vai toda em branco. */
function desTrocos(d) {
  return '<table class="df-plano df-trocos"><caption>A nossa decisão: uma linha por troço</caption><thead><tr><th>Letra</th><th>De</th><th>Para</th><th>Transporte</th><th>Tempo</th><th>Custo</th></tr></thead><tbody>' +
    new Array(8).join('<tr><td class="q"></td><td></td><td></td><td></td><td></td><td></td></tr>') + '<tr><td colspan="4" class="df-tt">Esperas: ' + desTempo(d.espera) + ' por cada mudança</td><td></td><td class="x">—</td></tr><tr class="tt"><td colspan="4" class="df-tt">Total</td><td></td><td></td></tr></tbody></table>';
}
/* A altitude de cada dia da subida, com a temperatura por calcular. */
function desDias(d) {
  return d.dias ? '<table class="df-plano df-dias"><caption>Calculem a temperatura de cada dia</caption><tbody><tr><th>Dia</th>' + d.dias.map(function (x, i) { return '<td>' + (i + 1) + '. ' + esc(x) + '</td>'; }).join('') + '</tr><tr><th>Altitude</th>' + d.dias.map(function (x, i) { return '<td>' + (i + 2) * 1000 + ' m</td>'; }).join('') + '</tr><tr class="tt"><th>Temperatura</th>' + d.dias.map(function (x, i) { return '<td>' + (i ? '' : '22 °C') + '</td>'; }).join('') + '</tr></tbody></table>' : '';
}
/* Os quadrados onde o grupo escreve o código da decisão: [texto, quantos quadrados]. */
function desCaixas(l) {
  return '<div class="df-dec"><b>A nossa decisão</b>' + l.map(function (x) { return '<span>' + esc(x[0]) + new Array(x[1] + 1).join('<i></i>') + '</span>'; }).join('') + '</div>';
}
/* O quadro para somar, quando a decisão tem várias partes com preço ou tempo. */
function desSomas(d, max) {
  if (d.agua) return '<table class="df-plano df-agua"><caption>As contas (em mil euros)</caption><thead><tr><th>Campo</th><th>Cultura</th><th>Água</th><th>Gasto</th><th>Ganho</th></tr></thead><tbody>' + [1, 2, 3, 4].map(function (n) { return '<tr><th>' + n + '</th><td></td><td></td><td></td><td></td></tr>'; }).join('') + '<tr class="tt"><th colspan="2">Total</th><td></td><td></td><td></td></tr></tbody></table><p>Lucro: ganho ______ − gasto ______ = ______ mil €</p>';
  if (d.contas) return '<div class="df-cts"><table class="df-plano"><caption>As contas</caption><tbody>' + d.contas.linhas.map(function (l) { return '<tr><th>' + esc(l) + '</th><td></td></tr>'; }).join('') + '<tr class="tt"><th>Total por mês</th><td></td></tr></tbody></table><div>' + d.contas.frases.map(function (f) { return '<p>' + desTxt(f, d, max) + '</p>'; }).join('') + '</div></div>';
  return '<table class="df-plano df-somas"><caption>As contas</caption><thead><tr><th></th><th>Dinheiro</th><th>Tempo em viagem</th></tr></thead><tbody>' + d.partes.filter(function (p) { return !p.razao; }).map(function (p) {
    return '<tr><th>' + esc(p.caixa) + '</th><td></td><td' + (p.ops[0].t ? '></td>' : ' class="x">—</td>') + '</tr>';
  }).join('') + '<tr class="tt"><th>Total</th><td></td><td></td></tr></tbody></table><p>A Maria tem ' + d.sobra.total + ' minutos. Tirem o tempo em viagem: ' + d.sobra.total + ' − ______ = ______ minutos com a avó.</p>';
}
function renderDesFolha(app, d) {
  var e = desLer(d), t = function (x) { return desTxt(x, d, e.max); }, per = d.tipo === 'percurso';
  /* Os mapas de Lisboa são altos: ficam ao lado das regras, para a folha caber numa página. */
  var fig = d.fig ? '<div class="df-fig">' + desFig(d, []) + '</div>' : '', lado = fig.indexOf('df-lx') > 0;
  var linhas = function (n) { return new Array(n + 1).join('<div class="df-linha"></div>'); };
  var plano = function (n) { return '<table class="df-plano"><caption>' + n + '</caption><thead><tr><th>Letra</th><th>De</th><th>Para</th><th>Tempo</th><th>Preço</th></tr></thead><tbody>' + new Array(5).join('<tr><td></td><td></td><td></td><td></td><td></td></tr>') + '<tr><td colspan="3" class="df-tt">Total (soma ' + desTempo(d.espera) + ' por cada mudança)</td><td></td><td></td></tr></tbody></table>'; };
  app.innerHTML = '<div class="wrap sec imp-pag"><div class="imp-barra nao-imprimir"><a class="btn o s" href="#desafios">← Desafios</a><button class="btn p" id="dfImp">Imprimir</button></div>' +
    '<p class="imp-dica nao-imprimir">Uma folha A4 por grupo. Tem tudo o que é preciso: o problema, as regras, os dados e o espaço para a decisão. O grupo entrega-ta no fim. A regra para ganhar é a que escolheste no ecrã «Problema».</p>' +
    '<div class="folha v df ' + d.tipo + (d.folga ? ' folga' : '') + '"><div class="folha-topo"><h2>Desafio em grupo: ' + esc(d.t) + '</h2><div class="folha-id"><span>Grupo: <i class="l2"></i></span><span>Ano/Turma: <i class="l2"></i></span><span>Data: <i class="l3"></i></span><span class="df-nomes">Nomes: <i></i></span></div></div>' +
    '<p>' + d.historia.map(t).join(' ') + '</p><p class="df-pede">' + t(d.pede) + '</p>' + (lado ? '<div class="df-lado">' : '') + '<ul>' + d.regras.concat(DES_CRIT[e.crit].f).map(function (x) { return '<li>' + t(x) + '</li>'; }).join('') + (d.tipo === 'mar' ? '' : '<li>' + DES_ENTREGA + '</li>') + '</ul>' + (lado ? fig + '</div>' : '') +
    (per && d.mapa ? desHorario(d) + desTrocos(d) + '</div><div class="folha v df verso"><p class="df-pede">' + esc(d.t) + ': o mapa</p><p>Desenhem no mapa o vosso percurso, com um traço diferente para cada transporte. Escrevam no mapa o nome dos países por onde ele passa.</p>' + desTracos() + '<div class="des-mapa">' + desMapa(d, [], true) + '</div>' + d.folha.map(function (f) { return '<p><b>' + esc(f[0]) + '</b></p>' + linhas(f[1]); }).join('') : per ? '<div class="df-duas"><div>' + desHorario(d) + '</div><div class="df-mapa">' + desMapa(d, [], true) + '</div></div>' + plano('O nosso percurso') + desCaixas([['As letras do percurso, por ordem', 4]]) + (d.folha || [['Porque escolheram este percurso?', 2]]).map(function (f) { return '<p><b>' + esc(f[0]) + '</b></p>' + linhas(f[1]); }).join('') : d.tipo === 'orientacao' ? oriFolha(d) : d.tipo === 'mar' ? marFolha(d, e.n, linhas) : d.tipo === 'passeio' ? pasFolha(d) + d.folha.map(function (f) { return '<p><b>' + esc(f[0]) + '</b></p>' + linhas(f[1]); }).join('') :
      (lado ? '' : fig) + desOpcoes(d) + (desRazao(d) ? '<p class="df-raz"><b>' + esc(desRazao(d).n) + '</b>' + desRazao(d).ops.map(function (o, i) { return '<span>' + desLetra(i + 1) + esc(o.n) + '</span>'; }).join('') + '</p>' : '') + desCaixas(d.partes.map(function (p, i) { return [d.missoes ? 'Missão ' + (i + 1) : (p.caixa || p.n) + (desNumero(d, p) ? ' (número)' : p.max > 1 ? ' (letras)' : ' (letra)'), Math.min(p.max, 8)]; })) + desDias(d) + (d.contas ? '</div><div class="folha v df verso"><p class="df-pede">' + esc(d.t) + ': as contas e a defesa</p>' : '') + (d.ordem ? desSomas(d, e.max) : '') + (d.folha ? d.folha.map(function (f) { return '<p><b>' + esc(f[0]) + '</b></p>' + linhas(f[1]); }).join('') : '<p><b>' + t(d.pede) + '</b></p>' + linhas(2) + '<p><b>' + (d.max ? 'Porquê?' : 'Porquê? E o que pode correr mal?') + '</b></p>' + linhas(d.max ? 4 : 3) + (d.max ? '<p><b>O que ficou de fora? Porquê?</b></p>' + linhas(4) : ''))) +
    '<div class="folha-rodape"><p>Fonte: ' + esc(d.fonte) + '</p></div></div></div>';
  var pg = $('#pgImp'); if (!pg) { pg = document.createElement('style'); pg.id = 'pgImp'; document.head.appendChild(pg); }
  pg.textContent = '@page{size:A4 portrait;margin:10mm}';
  $('#dfImp').onclick = function () { window.print(); };
}
