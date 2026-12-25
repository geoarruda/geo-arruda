/* =====================================================================
   NÚCLEO: utilidades, armazenamento de dados e acesso ao banco
   ===================================================================== */
var TIPOS = {
  escolha: { n: 'Escolha múltipla', t: 30 },
  vf:      { n: 'Verdadeiro ou falso', t: 20 },
  rapida:  { n: 'Resposta rápida', t: 15 },
  mapa:    { n: 'Mapa', t: 40 },
  grafico: { n: 'Gráfico ou tabela', t: 60 },
  erro:    { n: 'Caça ao erro', t: 45 }
};
var DIF = { 1: 'Fácil', 2: 'Média', 3: 'Difícil' };
var CORES_EQ = ['#D8432A', '#178383', '#C98A10', '#2D5DA8', '#7A4FB5', '#3A7D2C'];
var NOMES_EQ = ['Tejo', 'Ponte', 'Docas', 'Belém', 'Monsanto', 'Alcântara'];
var CORES_OP = ['var(--ponte)', 'var(--rio)', 'var(--ocre)', 'var(--azul)', '#7A4FB5', '#3A7D2C'];
var FORMAS = ['polygon(50% 0,100% 100%,0 100%)', 'circle(50%)', 'inset(0)', 'polygon(50% 0,100% 50%,50% 100%,0 50%)', 'polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)', 'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)'];

function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function uid(p) { return (p || 'q') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function baralhar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function copia(o) { return JSON.parse(JSON.stringify(o)); }
function espera(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function comPrazo(p, ms) { return Promise.race([p, espera(ms).then(function () { throw new Error('prazo'); })]); }
function hojeISO() { var d = new Date(); var z = function (n) { return String(n).padStart(2, '0'); }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + 'T' + z(d.getHours()) + ':' + z(d.getMinutes()); }
function fmtData(s) { if (!s) return ''; var p = s.split('T'); var d = p[0].split('-'); return d[2] + '/' + d[1] + '/' + d[0] + (p[1] ? ' ' + p[1] : ''); }
function num(v) { if (typeof v === 'number') return v; var n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return isNaN(n) ? 0 : n; }
function fmtN(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }

function toast(msg) {
  var t = $('#toast'); t.textContent = msg; t.classList.add('v');
  clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('v'); }, 2600);
}
function abrirModal(html, aoMontar) {
  var m = $('#modal'); $('#modalcx').innerHTML = html; m.hidden = false;
  if (aoMontar) aoMontar($('#modalcx'));
  var f = $('#modalcx').querySelector('input,select,textarea,button'); if (f) f.focus();
}
function fecharModal() { $('#modal').hidden = true; $('#modalcx').innerHTML = ''; }
/* Substitui o confirm() do navegador (bloqueado em alguns contextos) */
function confirmar(msg, ok, perigo) {
  return new Promise(function (res) {
    abrirModal('<h2>' + esc(msg) + '</h2><div class="barra-acoes"><button class="btn ' + (perigo ? 'p' : 't') + '" id="mSim">' + esc(ok || 'Confirmar') + '</button><button class="btn o" id="mNao">Cancelar</button></div>', function (c) {
      $('#mSim', c).onclick = function () { fecharModal(); res(true); };
      $('#mNao', c).onclick = function () { fecharModal(); res(false); };
    });
  });
}
async function hashPin(pin) {
  var s = 'geoarruda:' + pin;
  try { var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }
  catch (e) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return 'h' + (h >>> 0).toString(16); }
}

/* ---------------------------------------------------------------------
   ARMAZENAMENTO — três modos:
   - "firebase": site no GitHub Pages. Os dados ficam na nuvem (Firestore).
     Perguntas, quizzes e turmas são públicos para leitura (treino e
     projeção sem conta). Alterar dados e ver resultados exige entrar com
     uma conta Google autorizada.
   - "nuvem": o site aberto dentro do Claude (artefacto). Dados na conta Claude.
   - "local": sem Firebase configurado. Dados só neste navegador.
   Em "firebase", se a ligação falhar, usa-se a última cópia guardada neste
   computador ("cache"), só para leitura, para a aula não parar.
   --------------------------------------------------------------------- */
var COLS = ['perguntas', 'quizzes', 'resultados', 'config'];
var CHAVE_LOCAL = 'geoarruda.v1', CHAVE_CACHE = 'geoarruda.cache', CHAVE_PEND = 'geoarruda.pendentes', CHAVE_PREFS = 'geoarruda.preferencias';
var Dados = { modo: 'local', db: null, fb: null, user: null, prof: false, acesso: [], col: { perguntas: {}, quizzes: {}, resultados: {}, config: {} }, site: { perguntas: {}, quizzes: {} } };

function lsGet(k) { try { var s = localStorage.getItem(k); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
function carregarScript(src) { return new Promise(function (ok, falha) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { falha(new Error('script ' + src)); }; document.head.appendChild(s); }); }
function emailDono() { return ((window.GEO_CONFIG || {}).dono || '').trim().toLowerCase(); }

async function iniciarDados() {
  if (window.claude && typeof window.claude.use === 'function') { if (await iniciarArtefacto()) return; carregarLocal(); return; }
  if (window.GEO_CONFIG && window.GEO_CONFIG.firebase && window.GEO_CONFIG.firebase.projectId) { await iniciarFirebase(); return; }
  try {
    if (/^https?:/.test(location.protocol)) {
      var r = await comPrazo(fetch('dados.json', { cache: 'no-store' }), 4000);
      if (r.ok) { var j = await r.json(); (j.perguntas || []).forEach(function (p) { Dados.site.perguntas[p.id] = p; }); (j.quizzes || []).forEach(function (q) { Dados.site.quizzes[q.id] = q; }); }
    }
  } catch (e) { /* sem ficheiro de base: normal */ }
  carregarLocal();
}

async function iniciarArtefacto() {
  var db = null;
  try { db = await Promise.race([window.claude.use('db'), espera(9000).then(function () { return null; })]); } catch (e) { db = null; }
  if (!db) return false;
  try {
    var tmp = {};
    for (var i = 0; i < COLS.length; i++) {
      var c = COLS[i]; tmp[c] = {};
      var snap = await comPrazo(db.collection(c).get(), 10000);
      snap.docs.forEach(function (d) { var v = Object.assign({}, d.data()); v.id = v.id || d.id; tmp[c][v.id] = v; });
    }
    Dados.col = tmp; Dados.db = db; Dados.modo = 'nuvem';
    return true;
  } catch (e) { console.warn('db indisponível', e); return false; }
}

async function iniciarFirebase() {
  try {
    if (!window.firebase) {
      await carregarScript('js/firebase/firebase-app-compat.js');
      await Promise.all([carregarScript('js/firebase/firebase-auth-compat.js'), carregarScript('js/firebase/firebase-firestore-compat.js')]);
    }
    if (!firebase.apps.length) firebase.initializeApp(window.GEO_CONFIG.firebase);
    var fs = firebase.firestore(), auth = firebase.auth();
    Dados.fb = { fs: fs, auth: auth };
    var publicos = ['perguntas', 'quizzes'];
    for (var i = 0; i < publicos.length; i++) {
      var c = publicos[i], snap = await comPrazo(fs.collection(c).get(), 15000);
      Dados.col[c] = {}; snap.docs.forEach(function (d) { var v = Object.assign({}, d.data()); v.id = v.id || d.id; Dados.col[c][v.id] = v; });
    }
    var g = await comPrazo(fs.doc('config/geral').get(), 10000);
    Dados.col.config = {}; if (g.exists) Dados.col.config.geral = Object.assign({ id: 'geral' }, g.data());
    Dados.modo = 'firebase';
    guardarCache();
    var u = await comPrazo(new Promise(function (res) { var stop = auth.onAuthStateChanged(function (x) { stop(); res(x); }); }), 8000).catch(function () { return null; });
    if (u) await entrouProf(u);
    auth.onAuthStateChanged(function (x) { if (!x && Dados.user) { Dados.user = null; Dados.prof = false; Dados.col.resultados = {}; if (window.render) render(); } });
  } catch (e) {
    console.warn('Firebase indisponível', e);
    var c2 = lsGet(CHAVE_CACHE);
    if (c2) { Dados.col.perguntas = c2.perguntas || {}; Dados.col.quizzes = c2.quizzes || {}; Dados.col.config = c2.config || {}; }
    Dados.modo = 'cache';
  }
}
function guardarCache() { lsSet(CHAVE_CACHE, { quando: hojeISO(), perguntas: Dados.col.perguntas, quizzes: Dados.col.quizzes, config: { geral: Dados.col.config.geral } }); }

/* Depois de entrar com Google: confirma se a conta tem acesso e carrega o que é privado */
async function entrouProf(u) {
  Dados.user = u; Dados.prof = false;
  var fs = Dados.fb.fs;
  try {
    var a = await comPrazo(fs.doc('config/acesso').get(), 10000);
    Dados.acesso = a.exists ? (a.data().emails || []) : [];
    var r = await comPrazo(fs.collection('resultados').get(), 15000);
    Dados.col.resultados = {}; r.docs.forEach(function (d) { var v = Object.assign({}, d.data()); v.id = v.id || d.id; Dados.col.resultados[v.id] = v; });
    var p = await comPrazo(fs.doc('config/privado').get(), 10000);
    if (p.exists) Dados.col.config.privado = Object.assign({ id: 'privado' }, p.data());
    Dados.prof = true;
    var pend = lsGet(CHAVE_PEND) || [];
    if (pend.length) { pend.forEach(function (x) { guardar('resultados', x); }); lsSet(CHAVE_PEND, []); toast(pend.length + ' resultado(s) guardado(s) neste computador foram enviados para a nuvem.'); }
  } catch (e) { console.warn('sem acesso', e); Dados.prof = false; }
}
async function entrarGoogle() {
  try {
    var prov = new firebase.auth.GoogleAuthProvider(); prov.setCustomParameters({ prompt: 'select_account' });
    var res = await Dados.fb.auth.signInWithPopup(prov);
    await entrouProf(res.user);
  } catch (e) {
    console.warn(e);
    if (e && e.code === 'auth/popup-closed-by-user') return;
    toast(e && e.code === 'auth/unauthorized-domain' ? 'Este endereço ainda não está autorizado no Firebase.' : 'Não foi possível entrar. Tenta outra vez.');
  }
}
async function sairConta() { try { await Dados.fb.auth.signOut(); } catch (e) {} Dados.user = null; Dados.prof = false; Dados.col.resultados = {}; delete Dados.col.config.privado; }
function podeEscrever() { return Dados.modo === 'local' || Dados.modo === 'nuvem' || (Dados.modo === 'firebase' && Dados.prof); }

function carregarLocal() {
  Dados.modo = 'local';
  try { var s = localStorage.getItem(CHAVE_LOCAL); if (s) { var j = JSON.parse(s); COLS.forEach(function (c) { Dados.col[c] = j[c] || {}; }); } }
  catch (e) { Dados.semLocal = true; }
}
function gravarLocal() {
  try { localStorage.setItem(CHAVE_LOCAL, JSON.stringify(Dados.col)); }
  catch (e) { toast('Não foi possível guardar neste navegador. Exporta os dados.'); }
}
/* campos: grava só esses campos do documento, para não apagar o que outro computador lá pôs entretanto.
   Dados.gravacao diz, no fim, se a última gravação chegou à nuvem. */
function guardar(col, obj, campos) {
  obj = copia(obj);
  if (Dados.modo === 'firebase' || Dados.modo === 'cache') {
    if (!(Dados.modo === 'firebase' && Dados.prof)) {
      if (col === 'resultados') { var pend = lsGet(CHAVE_PEND) || []; pend = pend.filter(function (x) { return x.id !== obj.id; }); pend.push(obj); lsSet(CHAVE_PEND, pend); return 'pendente'; }
      toast('Para alterar dados, entra na Área do professor.'); return false;
    }
    Dados.col[col][obj.id] = obj;
    var d = Dados.fb.fs.collection(col).doc(obj.id);
    Dados.gravacao = (campos ? d.set(obj, { mergeFields: campos }) : d.set(obj)).then(function () { if (col !== 'resultados') guardarCache(); return true; }).catch(function (e) { console.error(e); toast('Erro ao guardar na nuvem. Verifica a internet e tenta de novo.'); return false; });
    return true;
  }
  Dados.col[col][obj.id] = obj;
  if (Dados.modo === 'nuvem') {
    Dados.gravacao = Dados.db.doc(col + '/' + obj.id).set(obj).then(function () { return true; }).catch(function (e) { console.error(e); toast('Erro ao guardar na nuvem. Tenta de novo.'); return false; });
  } else gravarLocal();
  return true;
}
function apagarDoc(col, id) {
  if (Dados.modo === 'firebase' || Dados.modo === 'cache') {
    if (!(Dados.modo === 'firebase' && Dados.prof)) { toast('Para apagar, entra na Área do professor.'); return; }
    delete Dados.col[col][id];
    Dados.fb.fs.collection(col).doc(id).delete().then(function () { if (col !== 'resultados') guardarCache(); }).catch(function (e) { console.error(e); toast('Erro ao apagar na nuvem.'); });
    return;
  }
  delete Dados.col[col][id];
  if (Dados.modo === 'nuvem') Dados.db.doc(col + '/' + id).delete().catch(function (e) { console.error(e); toast('Erro ao apagar na nuvem.'); });
  else gravarLocal();
}
function cfgPriv() { return Dados.col.config.privado || {}; }
function guardarCfgPriv(mud) { var c = Object.assign({ id: 'privado' }, Dados.col.config.privado || {}, mud); guardar('config', c); }
async function guardarAcesso(emails) {
  emails = emails.map(function (e) { return e.trim().toLowerCase(); }).filter(Boolean);
  await Dados.fb.fs.doc('config/acesso').set({ emails: emails });
  Dados.acesso = emails;
}

/* ---------- Acesso combinado: base do site + alterações do professor ---------- */
function camadas(nome) {
  var m = {};
  (window.BANCO[nome] || []).forEach(function (x) { m[x.id] = x; });
  Object.keys(Dados.site[nome] || {}).forEach(function (id) { var x = Dados.site[nome][id]; if (x.apagada) delete m[id]; else m[id] = x; });
  Object.keys(Dados.col[nome]).forEach(function (id) { var x = Dados.col[nome][id]; if (x.apagada) delete m[id]; else m[id] = x; });
  return m;
}
function perguntasMap() { return camadas('perguntas'); }
function todasPerguntas() { var m = perguntasMap(); return Object.keys(m).map(function (k) { return m[k]; }); }
function getPergunta(id) { return perguntasMap()[id]; }
function todosQuizzes() { var m = camadas('quizzes'); return Object.keys(m).map(function (k) { return m[k]; }); }
function getQuiz(id) { return camadas('quizzes')[id]; }
function guardarPergunta(p) { p = copia(p); delete p.base; p.editada = hojeISO(); guardar('perguntas', p); }
function apagarPergunta(id) { var eraBase = (window.BANCO.perguntas.some(function (p) { return p.id === id; }) || Dados.site.perguntas[id]); if (eraBase) guardar('perguntas', { id: id, apagada: true }); else apagarDoc('perguntas', id); }
function guardarQuiz(q) { q = copia(q); delete q.base; q.editado = hojeISO(); guardar('quizzes', q); }
function apagarQuiz(id) { var eraBase = (window.BANCO.quizzes.some(function (q) { return q.id === id; }) || Dados.site.quizzes[id]); if (eraBase) guardar('quizzes', { id: id, apagada: true }); else apagarDoc('quizzes', id); }
function todosResultados() { return Object.keys(Dados.col.resultados).map(function (k) { return Dados.col.resultados[k]; }).sort(function (a, b) { return a.data < b.data ? 1 : -1; }); }

function cfg() {
  var c = Dados.col.config.geral || {};
  return { turmas: c.turmas || ['7.º A', '7.º B', '8.º A', '8.º B'], extra: c.extra || {}, pin: c.pin || null };
}
function guardarCfg(mud) { var c = Object.assign({ id: 'geral' }, Dados.col.config.geral || {}, mud); guardar('config', c, Object.keys(mud)); }
function curriculo() {
  var x = cfg().extra;
  return window.CURRICULO.map(function (u) { return { id: u.id, ano: u.ano, nome: u.nome, conteudos: u.conteudos.concat(x[u.id] || []) }; });
}
var ANOS = [7, 8, 9];
function anoUnidade(id) { var u = window.CURRICULO.filter(function (u) { return u.id === id; })[0]; return u ? u.ano : null; }
function anosDoQuiz(q) { var s = {}; unidadesDoQuiz(q).forEach(function (u) { var a = anoUnidade(u); if (a) s[a] = 1; }); return Object.keys(s).map(Number).sort(); }
function nomeUnidade(id) { var u = window.CURRICULO.filter(function (u) { return u.id === id; })[0]; return u ? u.nome : id; }
function perguntasDoQuiz(q) { var m = perguntasMap(); return (q.perguntas || []).map(function (id) { return m[id] || cultSessao(id); }).filter(Boolean); }
function unidadesDoQuiz(q) { var s = {}; perguntasDoQuiz(q).forEach(function (p) { s[p.unidade] = 1; }); return Object.keys(s); }
function tiposDoQuiz(q) { var s = {}; perguntasDoQuiz(q).forEach(function (p) { s[p.tipo] = 1; }); return Object.keys(s); }
