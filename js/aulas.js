/* =====================================================================
   AULAS: preparar uma aula em casa e projetá-la na sala, passo a passo.
     #aulas            as aulas guardadas e o formulário para preparar uma
     #aula/<id>/<n>    abre a aula no passo n (1, 2, 3…)
   Aula:  { id, titulo, turma, passos: [{ t, v, n }], editada }
     t 'cad'   v = id da parte do Caderno
     t 'quiz'  v = id do quiz
     t 'desafio'  v = id do desafio em grupo
     t 'debate'   v = id da frase de «De que lado estás?»
     t 'jogo'  v = id do jogo (ou 'apontamento/<parte>'), n = nível
   Uma aula só guarda a lista: os conteúdos são os das outras páginas. Se um quiz
   for apagado, o passo deixa de aparecer. Para haver outro tipo de passo, basta
   uma entrada em AULA_TIPOS.
   Ficam em config/geral (campo "aulas"), que qualquer computador pode ler sem conta:
   nunca pôr nomes de alunos. Uma aula apagada fica marcada com "apagada".
   Durante a aula há uma barra em baixo (#aulaBarra). O ecrã inteiro é o da página
   toda, para não se perder entre passos (ver aulaEcra).
   ===================================================================== */
var AULA = { id: '', i: 0, feitos: {} };
var AULED = { aula: null, tipo: 'cad', antes: '' };
var AULA_CHAVE = 'geoarruda.aula';

/* n: nome; ver(passo) devolve { t: título, h: endereço } ou null se já não existir */
var AULA_TIPOS = {
  cad: { n: 'Caderno', um: 'Caderno', ic: 'caderno', ver: function (p) { var x = aulaParte(p.v); return x && { t: x.p.t, h: '#caderno/' + p.v }; } },
  quiz: { n: 'Quizzes', um: 'Quiz', ic: 'quizzes', ver: function (p) { var q = getQuiz(p.v); return q && perguntasDoQuiz(q).length ? { t: q.titulo, h: '' } : null; } },
  jogo: { n: 'Jogos', um: 'Jogo', ic: 'jogos', ver: function (p) {
    var m = /^apontamento\/(.+)$/.exec(p.v), x = m && aulaParte(m[1]), j = m ? x && apoJogo(x) : arrJogo(p.v);
    if (DUELOS[p.v]) return { t: DUELOS[p.v].t, h: '#arrastar/' + p.v };
    /* 'galo:<id>': um jogo de equipas já preparado (js/duelo.js) */
    var pr = duePrep(p.v.split(':')[1]);
    if (pr) return { t: DUELOS[pr.jogo].t + ' (' + pr.turma + ')', h: '#arrastar/' + pr.jogo + '/pronto/' + pr.id };
    if (!j) return null;
    var nv = j.niveis[p.n - 1] || j.niveis[0];
    return { t: (m ? 'Completa: ' : '') + j.t + (j.niveis.length > 1 ? ' (' + nv.n + ')' : ''), h: '#arrastar/' + p.v + '/' + (p.n || 1) };
  } },
  debate: { n: 'Debates', um: 'Debate', ic: 'desafios', ver: function (p) { var f = getLado(p.v); return f ? { t: f.f, h: '#arrastar/lado/' + f.id } : null; } },
  desafio: { n: 'Desafios', um: 'Desafio', ic: 'desafios', ver: function (p) { var d = getDesafio(p.v); return d ? { t: desNivel(d), h: '#desafios/' + d.id + '/problema' } : null; } }
};
function aulaParte(id) { return cadPartes().filter(function (x) { return x.p.id === id; })[0]; }
function aulaVer(p) { return AULA_TIPOS[p.t] ? AULA_TIPOS[p.t].ver(p) : null; }

/* ---------- Dados ---------- */
function aulasMapa() { return (Dados.col.config.geral || {}).aulas || {}; }
function todasAulas() {
  var m = aulasMapa();
  return Object.keys(m).map(function (k) { return m[k]; }).filter(function (a) { return !a.apagada; }).sort(function (a, b) { return a.editada < b.editada ? 1 : -1; });
}
function getAula(id) { var a = aulasMapa()[id]; return a && !a.apagada ? a : null; }
/* Só os passos que ainda existem. */
function aulaPassos(a) { return a.passos.filter(aulaVer); }
/* Grava só esta aula, sem tocar nas outras nem nas turmas. Devolve uma promessa: chegou mesmo à nuvem? */
function guardarAula(a) {
  var m = Object.assign({}, aulasMapa()); m[a.id] = a;
  var ok = guardar('config', Object.assign({ id: 'geral' }, Dados.col.config.geral || {}, { aulas: m }), ['aulas.' + a.id]);
  if (!ok) return Promise.resolve(false);
  return comPrazo(Promise.resolve(Dados.gravacao), 10000).then(function (x) { return x !== false; }, function () { return false; });
}

/* ---------- Página "Aulas" ---------- */
function renderAulas(app) {
  if (AULED.aula) { if (podeEscrever()) return renderAulaEditor(app); }
  var l = todasAulas(), pode = podeEscrever();
  profMoldura(app, 'aulas').innerHTML = '<div class="mapas-topo"><h2>Aulas preparadas</h2>' + (pode ? '<button class="btn p" id="auNova">+ Preparar aula</button>' : '') + '</div>' +
    '<p class="imp-intro">Escolhe antes os apontamentos, os quizzes, os jogos e os desafios em grupo, e põe-nos por ordem. Na sala, abre a aula e carrega em <b>Passo seguinte</b>.</p>' +
    (pode ? '' : Dados.modo === 'cache' ? '<p class="aviso">Sem ligação, podes abrir as aulas deste computador, mas não podes alterá-las.</p>' :
      '<div class="aula-entrar"><p>Para abrir uma aula não é preciso conta. Para preparar ou alterar, entra com a tua conta Google.</p>' + (Dados.user ? '<a class="btn o" href="#professor">Área do professor</a>' : '<button class="btn t" id="auEntrar">Entrar com Google</button>') + '</div>') +
    (l.length ? '<div class="grelha">' + l.map(function (a) {
      var ps = aulaPassos(a);
      return '<article class="cartao">' + (a.turma ? '<span class="unid">' + esc(a.turma) + '</span>' : '') + '<h3>' + esc(a.titulo) + '</h3><ol class="aula-mini">' + ps.map(function (p) { return '<li><b>' + AULA_TIPOS[p.t].um + ':</b> ' + esc(aulaVer(p).t) + '</li>'; }).join('') + '</ol>' +
        '<div class="acoes">' + (ps.length ? '<a class="btn p s" href="#aula/' + a.id + '/1">Abrir</a>' : '') + (pode ? '<button class="btn o s" data-aued="' + a.id + '">Editar</button><button class="btn o s" data-audup="' + a.id + '">Duplicar</button><button class="btn d s" data-audel="' + a.id + '">Apagar</button>' : '') + '</div></article>';
    }).join('') + '</div>' : '<div class="vazio">Ainda não há aulas preparadas.</div>');
  var editar = function (a) { AULED.aula = a; AULED.antes = JSON.stringify(a); renderAulas(app); window.scrollTo(0, 0); };
  if ($('#auNova')) $('#auNova').onclick = function () { editar({ id: uid('a'), titulo: '', turma: '', passos: [] }); };
  if ($('#auEntrar')) $('#auEntrar').onclick = async function () { await entrarGoogle(); render(); };
  $$('[data-aued]', app).forEach(function (b) { b.onclick = function () { editar(copia(getAula(b.dataset.aued))); }; });
  $$('[data-audup]', app).forEach(function (b) { b.onclick = function () { var a = copia(getAula(b.dataset.audup)); a.id = uid('a'); a.titulo += ' (cópia)'; editar(a); AULED.antes = ''; }; });
  $$('[data-audel]', app).forEach(function (b) {
    b.onclick = async function () {
      var a = getAula(b.dataset.audel);
      if (!(await confirmar('Apagar a aula «' + a.titulo + '»? Os quizzes, os jogos e o Caderno não mudam.', 'Apagar', true))) return;
      guardarAula({ id: a.id, apagada: true }); toast('Aula apagada.'); render();
    };
  });
}

function aulaMudou() { return !!AULED.aula && JSON.stringify(AULED.aula) !== AULED.antes; }
function renderAulaEditor(app) {
  var a = AULED.aula;
  profMoldura(app, 'aulas').innerHTML = '<div class="mapas-topo"><h2>' + (getAula(a.id) ? 'Editar aula' : 'Preparar aula') + '</h2></div><div class="aula-ed">' +
    '<section class="aula-esq"><label class="campo"><span>Nome da aula</span><input type="text" id="auT" maxlength="80" placeholder="Ex.: Funções da cidade" value="' + esc(a.titulo) + '"><small>Fica à vista no site: não escrevas nomes de alunos.</small></label>' +
    '<label class="campo"><span>Turma</span><select id="auTu"><option value="">Qualquer turma</option>' + cfg().turmas.concat(a.turma && cfg().turmas.indexOf(a.turma) < 0 ? [a.turma] : []).map(function (t) { return '<option' + (t === a.turma ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select></label>' +
    '<h2>Passos da aula</h2><div id="auPassos"></div><div class="barra-acoes"><button class="btn p" id="auG">Guardar aula</button><button class="btn o" id="auC">Cancelar</button></div></section>' +
    '<section class="aula-dir"><h2>Acrescentar passos</h2><div class="filtros">' + Object.keys(AULA_TIPOS).map(function (k) { return '<button class="chip" data-aut="' + k + '">' + AULA_TIPOS[k].n + '</button>'; }).join('') + '</div><div id="auOferta"></div></section></div>';
  $('#auT').oninput = function () { a.titulo = this.value; };
  $('#auTu').onchange = function () { a.turma = this.value; };
  $$('[data-aut]', app).forEach(function (b) { b.onclick = function () { AULED.tipo = b.dataset.aut; aulaOferta(); }; });
  $('#auC').onclick = async function () {
    if (aulaMudou() && !(await confirmar('Sair sem guardar as alterações?', 'Sair sem guardar', true))) return;
    AULED.aula = null; renderAulas(app); window.scrollTo(0, 0);
  };
  $('#auG').onclick = async function () {
    a.titulo = a.titulo.trim();
    if (!a.titulo) { toast('Escreve o nome da aula.'); $('#auT').focus(); return; }
    if (!a.passos.length) { toast('Junta pelo menos um passo.'); return; }
    var b = this; b.disabled = true; b.textContent = 'A guardar…';
    var nova = copia(a); nova.editada = hojeISO();
    if (await guardarAula(nova)) { AULED.aula = null; toast('Aula guardada. Podes abri-la em qualquer computador.'); if (/^#aulas$/.test(location.hash)) { render(); window.scrollTo(0, 0); } return; }
    b.disabled = false; b.textContent = 'Guardar aula';
    toast('A aula ainda não ficou guardada na nuvem. Vê a internet e tenta outra vez.');
  };
  aulaListaPassos(); aulaOferta();
}

function aulaListaPassos(foco) {
  var ps = AULED.aula.passos, el = $('#auPassos');
  el.innerHTML = ps.length ? '<ol class="aula-passos">' + ps.map(function (p, i) {
    var x = aulaVer(p), t = x ? x.t : 'Já não existe no site', b = function (k, s, n, off) { return '<button class="btn o s" data-p' + k + '="' + i + '" aria-label="' + n + ': ' + esc(t) + '" title="' + n + '"' + (off ? ' disabled' : '') + '>' + s + '</button>'; };
    return '<li' + (x ? '' : ' class="falta"') + '><span class="num">' + (i + 1) + '</span><span class="tx"><small>' + (AULA_TIPOS[p.t] || {}).um + '</small>' + esc(t) + '</span>' + b('s', '↑', 'Subir', !i) + b('d', '↓', 'Descer', i === ps.length - 1) + b('x', '✕', 'Tirar') + '</li>';
  }).join('') + '</ol>' : '<div class="vazio">Ainda não há passos. Escolhe-os na lista «Acrescentar passos».</div>';
  var troca = function (i, d) { var p = ps.splice(i, 1)[0]; ps.splice(i + d, 0, p); aulaListaPassos([d < 0 ? 's' : 'd', i + d]); };
  $$('[data-ps]', el).forEach(function (b) { b.onclick = function () { troca(+b.dataset.ps, -1); }; });
  $$('[data-pd]', el).forEach(function (b) { b.onclick = function () { troca(+b.dataset.pd, 1); }; });
  $$('[data-px]', el).forEach(function (b) { b.onclick = function () { ps.splice(+b.dataset.px, 1); aulaListaPassos(); aulaOferta(); }; });
  if (foco) { var f = $('[data-p' + foco[0] + '="' + foco[1] + '"]', el); if (f && f.disabled) f = $('[data-p' + (foco[0] === 's' ? 'd' : 's') + '="' + foco[1] + '"]', el); if (f) f.focus(); }
}

/* O que se pode juntar: [{ anos, temas, g: grupo, t: título, d: descrição, b: [[passo, texto do botão]] }] */
function aulaItens(tipo) {
  if (tipo === 'cad') return apoItens().map(function (i) { return { anos: i.anos, temas: i.temas, g: i.x.t.ano + '.º ano · ' + i.x.s.nome, t: i.x.p.t, b: [[{ t: 'cad', v: i.x.p.id }, 'Juntar']] }; });
  if (tipo === 'quiz') return todosQuizzes().filter(function (q) { return perguntasDoQuiz(q).length; }).map(quizInfo).sort(function (a, b) { return (a.anos[0] || 99) - (b.anos[0] || 99); }).map(function (x) {
    return { anos: x.anos, temas: x.temas, g: x.anos[0] ? x.anos[0] + '.º ano' : 'Outros', t: x.q.titulo, d: perguntasDoQuiz(x.q).length + ' perguntas', b: [[{ t: 'quiz', v: x.q.id }, 'Juntar']] };
  });
  if (tipo === 'debate') return ladoItens().map(function (x) { return { anos: x.anos, temas: x.temas, g: x.anos[0] + '.º ano · ' + temaDe(x.f.tema).n, t: x.f.f, b: [[{ t: 'debate', v: x.f.id }, 'Juntar']] }; });
  if (tipo === 'desafio') return DESAFIOS.map(function (d) { return { anos: [d.ano], temas: temasLigados('desafio', d.id), g: d.ano + '.º ano', t: desNivel(d), d: d.d, b: [[{ t: 'desafio', v: d.id }, 'Juntar']] }; }).sort(function (a, b) { return a.anos[0] - b.anos[0]; });
  var niveis = function (id, j) { return j.niveis.map(function (n, i) { return [{ t: 'jogo', v: id, n: i + 1 }, j.niveis.length > 1 ? n.n : 'Juntar']; }); };
  return ARRASTAR.map(function (j) { return { anos: [j.ano], temas: temasLigados('jogo', j.id), g: j.ano + '.º ano', t: j.t, d: j.d, b: niveis(j.id, j) }; }).sort(function (a, b) { return a.anos[0] - b.anos[0]; })
    .concat(apoItens().map(function (i) { return { anos: i.anos, temas: i.temas, g: 'Completa o apontamento · ' + i.x.t.ano + '.º ano', t: i.x.p.t, b: niveis('apontamento/' + i.x.p.id, apoJogo(i.x)) }; }))
    .concat(dueItens().map(function (x) { return { anos: x.anos, temas: x.temas, g: DUELOS[x.id].todos ? 'Todos os grupos' : 'Equipa contra equipa', t: DUELOS[x.id].t, d: DUELOS[x.id].d, b: [[{ t: 'jogo', v: x.id }, 'Escolher na aula']].concat(duePreps(x.id).map(function (p) { return [{ t: 'jogo', v: x.id + ':' + p.id }, 'Pronto: ' + p.turma]; })) }; }));
}
function aulaOferta() {
  var el = $('#auOferta'), itens = aulaItens(AULED.tipo), l = itens.filter(function (x) { return filtroPassa(x.anos, x.temas); }), g = '', passos = [];
  $$('[data-aut]').forEach(function (b) { var on = b.dataset.aut === AULED.tipo; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  var tem = function (p) { return AULED.aula.passos.some(function (y) { return y.t === p.t && y.v === p.v && y.n === p.n; }); };
  el.innerHTML = filtroHtml(itens) + (l.length ? '<div class="aula-oferta">' + l.map(function (x) {
    var cab = x.g !== g ? '<h3>' + esc(g = x.g) + '</h3>' : '';
    return cab + '<div class="aula-item"><span class="tx">' + esc(x.t) + (x.d ? '<small>' + esc(x.d) + '</small>' : '') + '</span><span class="bs">' + x.b.map(function (b) {
      passos.push(b[0]); var ja = tem(b[0]);
      return '<button class="btn s' + (ja ? ' ja' : '') + '" data-junta="' + (passos.length - 1) + '" aria-label="Juntar ' + esc(x.t) + (b[1] === 'Juntar' ? '' : ', ' + esc(b[1])) + '">' + (ja ? '✓ ' : '+ ') + esc(b[1]) + '</button>';
    }).join('') + '</span></div>';
  }).join('') + '</div>' : filtroVazio(AULA_TIPOS[AULED.tipo].n.toLowerCase()));
  filtroLigar(el, aulaOferta);
  $$('[data-junta]', el).forEach(function (b) {
    b.onclick = function () {
      AULED.aula.passos.push(copia(passos[+b.dataset.junta])); aulaListaPassos();
      b.classList.add('ja'); b.textContent = b.textContent.replace(/^\+/, '✓');
      toast('Passo ' + AULED.aula.passos.length + ' acrescentado.');
    };
  });
}
window.addEventListener('beforeunload', function (e) { if (aulaMudou()) { e.preventDefault(); e.returnValue = ''; } });

/* ---------- Na sala: a aula aberta ---------- */
function emAula() { return !!AULA.id; }
function aulaLembrar() { try { if (AULA.id) sessionStorage.setItem(AULA_CHAVE, JSON.stringify(AULA)); else sessionStorage.removeItem(AULA_CHAVE); } catch (e) { /* sem armazenamento */ } }
/* Depois de recarregar a página, a aula continua no mesmo passo. */
function aulaRetomar() { try { var x = JSON.parse(sessionStorage.getItem(AULA_CHAVE)); if (x && getAula(x.id)) AULA = x; } catch (e) { /* sem armazenamento */ } }
function aulaFechar() {
  if (!AULA.id) return;
  AULA = { id: '', i: 0, feitos: {} }; aulaLembrar();
  if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
}
/* Chamada em cada mudança de página: as páginas de entrada fecham a aula, as outras mostram a barra. */
function aulaBarra(r) {
  if (['inicio', 'aulas', 'professor', 'ajuda', 'links'].indexOf(r) >= 0) aulaFechar();
  var a = AULA.id && getAula(AULA.id), el = $('#aulaBarra');
  document.body.classList.toggle('em-aula', !!a);
  if (!a) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('nav'); el.id = 'aulaBarra'; el.className = 'nao-imprimir'; el.setAttribute('aria-label', 'Passos da aula'); document.body.appendChild(el); }
  var ps = aulaPassos(a), i = AULA.i, fim = i >= ps.length - 1;
  el.innerHTML = '<button class="btn s" id="abSair">Sair da aula</button><ol>' + ps.map(function (p, k) {
    var t = AULA_TIPOS[p.t].um + ': ' + aulaVer(p).t;
    return '<li><button data-ab="' + k + '" title="' + esc(t) + '" aria-label="Passo ' + (k + 1) + ', ' + esc(t) + '"' + (k === i ? ' class="on" aria-current="step"' : '') + '>' + (k + 1) + '</button></li>';
  }).join('') + '</ol><span class="onde"><b>' + AULA_TIPOS[ps[i].t].um + '</b> ' + esc(aulaVer(ps[i]).t) + '</span>' +
    '<button class="btn s" id="abAnt"' + (i ? '' : ' disabled') + ' aria-label="Passo anterior" title="Passo anterior">←</button><button class="btn s p" id="abSeg">' + (fim ? 'Acabar aula' : 'Passo seguinte →') + '</button>';
  $$('[data-ab]', el).forEach(function (b) { b.onclick = function () { aulaIr(+b.dataset.ab); }; });
  $('#abAnt').onclick = function () { aulaIr(AULA.i - 1); };
  $('#abSeg').onclick = function () { if (fim) aulaSair(); else aulaIr(AULA.i + 1); };
  $('#abSair').onclick = aulaSair;
}
/* Um quiz a meio pergunta primeiro se é para sair. */
async function aulaDeixar() { if (S) await sairSessao(); return !S; }
async function aulaIr(i) { if (await aulaDeixar()) location.replace('#aula/' + AULA.id + '/' + (i + 1)); }
async function aulaSair() { if (await aulaDeixar()) location.hash = '#aulas'; }

/* #aula/<id>/<n>: os apontamentos e os jogos abrem na sua página; o quiz tem aqui um ecrã com o botão para começar. */
function renderAula(app, parte) {
  var x = parte.split('/'), a = getAula(x[0]), ps = a ? aulaPassos(a) : [];
  if (!ps.length) {
    aulaFechar(); aulaBarra('aulas');
    app.innerHTML = '<div class="wrap sec"><h1>Esta aula não está disponível</h1><p>Pode ter sido apagada, ou este computador está sem ligação.</p><p><a class="btn p" href="#aulas">Ver as aulas preparadas</a></p></div>'; return;
  }
  if (AULA.id !== a.id) AULA = { id: a.id, i: 0, feitos: {} };
  AULA.i = Math.min(ps.length, Math.max(1, +x[1] || 1)) - 1; aulaLembrar();
  CAD.voltar = ''; CAD.completar = '';
  aulaBarra('aula');
  var p = ps[AULA.i], v = aulaVer(p);
  if (v.h) { location.replace(v.h); return; }
  var q = getQuiz(p.v), feito = AULA.feitos[p.v];
  app.innerHTML = '<div class="aula-quiz"><p>' + esc(a.titulo) + (a.turma ? ' · ' + esc(a.turma) : '') + '</p><h1>' + esc(q.titulo) + '</h1><p>' + (feito ? 'Quiz feito.' : perguntasDoQuiz(q).length + ' perguntas') + '</p><button class="btn ' + (feito ? 'o' : 'p') + '" id="auQuiz">' + (feito ? 'Fazer outra vez' : 'Começar o quiz') + '</button></div>';
  $('#auQuiz').onclick = function () { prepararSessao(a.turma ? Object.assign({}, q, { turmas: [a.turma] }) : q); };
}
/* Quando um quiz chega ao fim (chamada em js/sessao.js). */
function aulaQuizFeito(id) { if (emAula()) { AULA.feitos[id] = 1; aulaLembrar(); } }
/* Ecrã inteiro: durante a aula é a página toda; fora dela, só o elemento. */
function aulaEcra(el) { return emAula() ? document.documentElement : el; }
