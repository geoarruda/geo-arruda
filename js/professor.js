/* =====================================================================
   ÁREA DO PROFESSOR: perguntas, quizzes, resultados, definições
   ===================================================================== */
var PROF = { ok: false, tab: 'quizzes', f: { u: '', c: '', t: '', d: '', x: '' }, edit: null, quiz: null, rf: '', anosAbertos: {} };

function modoContas() { return Dados.modo === 'firebase' || Dados.modo === 'cache'; }
/* Cabeçalho e separadores, iguais em toda a área. Também servem a página «Favoritos» (#favoritos),
   que se abre sem conta: aí os outros separadores levam ao ecrã de entrada. */
var PROF_TABS = [['favoritos', 'Favoritos'], ['quizzes', 'Quizzes'], ['avaliacao', 'Instrumentos de avaliação'], ['docs', 'Documentos'], ['definicoes', 'Definições']];
/* Dentro de «Quizzes» há três partes, com botões no topo. */
var PROF_QUIZ = [['quizzes', 'Quizzes'], ['perguntas', 'Perguntas'], ['resultados', 'Resultados']];
function profEmQuiz(t) { return PROF_QUIZ.some(function (x) { return x[0] === t; }); }
function profIr(t) { PROF.tab = t; PROF.edit = null; PROF.quiz = null; }
function profDentro() { return modoContas() ? !!Dados.prof : !!PROF.ok; }
function profMoldura(app, aberto) {
  var dentro = profDentro();
  if (profEmQuiz(aberto)) aberto = 'quizzes';
  app.innerHTML = '<div class="wrap sec"><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><h1 style="font-size:34px;margin:0;margin-right:auto">Área do professor</h1>' + (!dentro ? '' : modoContas() ? '<span style="color:var(--ink2);font-size:14px">' + esc(Dados.user && Dados.user.email || '') + '</span><button class="btn o s" id="bLock">Terminar sessão</button>' : '<button class="btn o s" id="bLock">Bloquear</button>') + '</div>' +
    '<div class="tabs" role="tablist">' + PROF_TABS.map(function (t) { return '<button role="tab" data-t="' + t[0] + '" class="' + (aberto === t[0] ? 'on' : '') + '" aria-selected="' + (aberto === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div><div id="pc"></div></div>';
  $$('.tabs button', app).forEach(function (b) {
    b.onclick = function () {
      var t = b.dataset.t, para = t === 'favoritos' ? '#favoritos' : '#professor';
      if (t !== 'favoritos') profIr(t);
      if (location.hash === para) render(); else location.hash = para;
    };
  });
  if (dentro) {
    $('#bLock').onclick = async function () { if (modoContas()) { await sairConta(); toast('Sessão terminada.'); } PROF.ok = false; render(); };
    var lembrar = ultimaCopiaHa();
    if (lembrar !== null && lembrar > 30) { var av = document.createElement('div'); av.className = 'aviso'; av.innerHTML = '<b>Cópia de segurança:</b> ' + (lembrar === Infinity ? 'ainda não fizeste nenhuma.' : 'a última foi há ' + lembrar + ' dias.') + ' Vai a <b>Definições → Cópias de segurança → Exportar tudo</b> e guarda o ficheiro no teu OneDrive.'; $('.tabs', app).before(av); }
  }
  return $('#pc');
}
function renderProfessor(app) {
  if (!profDentro()) return modoContas() ? ecraLogin(app) : ecraPin(app);
  var pc = profMoldura(app, PROF.tab);
  if (profEmQuiz(PROF.tab)) {
    pc.innerHTML = '<div class="partes" role="group" aria-label="Partes dos quizzes">' + PROF_QUIZ.map(function (t) { var on = t[0] === PROF.tab; return '<button data-parte="' + t[0] + '" class="' + (on ? 'on' : '') + '" aria-pressed="' + on + '">' + t[1] + '</button>'; }).join('') + '</div><div></div>';
    $$('[data-parte]', pc).forEach(function (b) { b.onclick = function () { profIr(b.dataset.parte); render(); }; });
    pc = pc.lastElementChild;
  }
  if (PROF.tab === 'perguntas') PROF.edit ? editorPergunta(pc) : listaPerguntas(pc);
  else if (PROF.tab === 'quizzes') PROF.quiz ? editorQuiz(pc) : listaQuizzes(pc);
  else if (PROF.tab === 'resultados') vistaResultados(pc);
  else if (PROF.tab === 'avaliacao') vistaAvaliacao(pc);
  else if (PROF.tab === 'docs') vistaDocumentos(pc);
  else vistaDefinicoes(pc);
}

function ultimaCopiaHa() {
  if (!modoContas() && Dados.modo !== 'nuvem') return null;
  var u = cfgPriv().ultimaCopia; if (!u) return Infinity;
  var d = new Date(u.slice(0, 10) + 'T12:00'); return Math.floor((Date.now() - d.getTime()) / 86400000);
}
/* Abrir os favoritos não pede conta nem código: por isso estão também à porta da Área do professor. */
function profFavoritos() { return '<div class="aula-entrar" style="margin-top:28px"><p><b>Favoritos.</b> Para os abrir não é preciso entrar.</p><a class="btn t" href="#favoritos">Ver os favoritos</a></div>'; }
function ecraLogin(app) {
  var h = '<div class="wrap sec" style="max-width:560px"><h1 style="font-size:34px">Área do professor</h1>';
  if (Dados.modo === 'cache') h += '<div class="aviso">Não há ligação à base de dados neste momento. Podes projetar e treinar com a última cópia guardada neste computador, mas não podes alterar nada. Verifica a internet e recarrega a página.</div>';
  else if (Dados.user && !Dados.prof) h += '<div class="aviso">A conta <b>' + esc(Dados.user.email) + '</b> não tem acesso à Área do professor. Pede ao professor responsável para a autorizar, ou entra com outra conta.</div><div class="barra-acoes"><button class="btn o" id="bOutra">Entrar com outra conta</button></div>';
  else h += '<p style="color:var(--ink2)">Entra com a tua conta Google para criar perguntas, organizar quizzes e ver resultados. Só as contas autorizadas têm acesso.</p><div class="barra-acoes"><button class="btn p" id="bGoogle">Entrar com Google</button></div><p class="teclas">No computador da sala, termina a sessão no fim da aula (botão no topo da Área do professor).</p>';
  app.innerHTML = h + profFavoritos() + '</div>';
  var g = $('#bGoogle'); if (g) g.onclick = async function () { g.disabled = true; g.textContent = 'A entrar…'; await entrarGoogle(); render(); };
  var o = $('#bOutra'); if (o) o.onclick = async function () { await sairConta(); await entrarGoogle(); render(); };
}
function ecraPin(app) {
  var temPin = !!cfg().pin;
  app.innerHTML = '<div class="wrap sec" style="max-width:520px"><h1 style="font-size:34px">Área do professor</h1>' +
    '<p style="color:var(--ink2)">' + (temPin ? 'Escreve o teu código para entrar.' : 'Primeira vez aqui. Cria um código (4 a 8 algarismos) para que os alunos não entrem nesta área quando o computador estiver projetado.') + '</p>' +
    '<form id="fPin"><label class="campo"><span>' + (temPin ? 'Código' : 'Novo código') + '</span><input type="password" id="pin" inputmode="numeric" autocomplete="off" maxlength="8" required></label>' +
    (temPin ? '' : '<label class="campo"><span>Repete o código</span><input type="password" id="pin2" inputmode="numeric" autocomplete="off" maxlength="8" required></label>') +
    '<div class="barra-acoes"><button class="btn p">' + (temPin ? 'Entrar' : 'Criar código e entrar') + '</button>' + (temPin ? '<button type="button" class="btn o s" id="esq">Esqueci-me do código</button>' : '') + '</div><p id="pinMsg" class="feed e" style="font-size:16px"></p></form>' + profFavoritos() + '</div>';
  $('#fPin').onsubmit = async function (e) {
    e.preventDefault(); var p = $('#pin').value.trim();
    if (!/^\d{4,8}$/.test(p)) { $('#pinMsg').textContent = 'Usa só algarismos (4 a 8).'; return; }
    if (!temPin) { if (p !== $('#pin2').value.trim()) { $('#pinMsg').textContent = 'Os códigos não coincidem.'; return; } guardarCfg({ pin: await hashPin(p) }); PROF.ok = true; toast('Código criado.'); render(); return; }
    if (await hashPin(p) === cfg().pin) { PROF.ok = true; render(); } else { $('#pinMsg').textContent = 'Código errado.'; $('#pin').value = ''; }
  };
  var esq = $('#esq'); if (esq) esq.onclick = function () {
    abrirModal('<h2>Criar um código novo</h2><p>As tuas perguntas e resultados não se perdem. Escreve <b>apagar código</b> para confirmar.</p><input type="text" id="cf"><div class="barra-acoes"><button class="btn p" id="cfOk">Confirmar</button><button class="btn o" id="cfNo">Cancelar</button></div>', function (c) {
      $('#cfNo', c).onclick = fecharModal;
      $('#cfOk', c).onclick = function () { if ($('#cf', c).value.trim().toLowerCase() === 'apagar código') { guardarCfg({ pin: null }); fecharModal(); render(); } else toast('Texto diferente. Nada foi alterado.'); };
    });
  };
}

/* -------------------- PERGUNTAS -------------------- */
function opcoesUnidades(sel, todas) { var cur = curriculo(); return (todas ? '<option value="">Todas as unidades</option>' : '') + ANOS.map(function (a) { return '<optgroup label="' + a + '.º ano">' + cur.filter(function (u) { return u.ano === a; }).map(function (u) { return '<option value="' + u.id + '"' + (u.id === sel ? ' selected' : '') + '>' + esc(u.nome) + '</option>'; }).join('') + '</optgroup>'; }).join(''); }
function opcoesConteudos(u, sel, todos) {
  var us = curriculo().filter(function (x) { return !u || x.id === u; });
  return (todos ? '<option value="">Todos os conteúdos</option>' : '') + us.map(function (x) { return x.conteudos.map(function (c) { return '<option' + (c === sel ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join(''); }).join('');
}
function filtrarPerguntas(f) {
  var x = (f.x || '').toLowerCase();
  return todasPerguntas().filter(function (p) {
    return (!f.u || p.unidade === f.u) && (!f.c || p.conteudo === f.c) && (!f.t || p.tipo === f.t) && (!f.d || String(p.dificuldade) === f.d) && (!x || (p.enunciado + ' ' + (p.conteudo || '')).toLowerCase().indexOf(x) >= 0);
  });
}
function barraFiltros(f, id) {
  return '<div class="filtros" id="' + id + '"><select data-f="u" style="width:auto">' + opcoesUnidades(f.u, true) + '</select>' +
    '<select data-f="c" style="width:auto">' + opcoesConteudos(f.u, f.c, true) + '</select>' +
    '<select data-f="t" style="width:auto"><option value="">Todos os tipos</option>' + Object.keys(TIPOS).map(function (t) { return '<option value="' + t + '"' + (f.t === t ? ' selected' : '') + '>' + TIPOS[t].n + '</option>'; }).join('') + '</select>' +
    '<select data-f="d" style="width:auto"><option value="">Qualquer dificuldade</option>' + [1, 2, 3].map(function (d) { return '<option value="' + d + '"' + (f.d === String(d) ? ' selected' : '') + '>' + DIF[d] + '</option>'; }).join('') + '</select>' +
    '<input type="text" data-f="x" placeholder="Procurar…" value="' + esc(f.x) + '" style="width:auto;flex:1 1 160px"></div>';
}
function ligarFiltros(el, f, aoMudar) {
  $$('[data-f]', el).forEach(function (s) {
    s[s.tagName === 'INPUT' ? 'oninput' : 'onchange'] = function () { f[s.dataset.f] = s.value; if (s.dataset.f === 'u') f.c = ''; aoMudar(s.dataset.f); };
  });
}
function listaPerguntas(pc) {
  var f = PROF.f, lista = filtrarPerguntas(f);
  pc.innerHTML = '<div class="barra-acoes"><button class="btn p" id="nova">+ Nova pergunta</button><span style="color:var(--ink2)">' + lista.length + ' perguntas</span></div>' + barraFiltros(f, 'fp') +
    '<div id="tp"></div>';
  ligarFiltros($('#fp'), f, function (k) { if (k === 'u' || k === 'x') { listaPerguntas(pc); if (k === 'x') { var i = $('#fp [data-f=x]'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); } } else listaPerguntas(pc); });
  $('#nova').onclick = function () { PROF.edit = novaPergunta('escolha'); render(); };
  if (!lista.length) { $('#tp').innerHTML = '<div class="vazio">Nenhuma pergunta com estes filtros.</div>'; return; }
  $('#tp').innerHTML = '<table class="t stack"><thead><tr><th>Pergunta</th><th>Tipo</th><th>Conteúdo</th><th>Dif.</th><th></th></tr></thead><tbody>' + lista.map(function (p) {
    return '<tr><td>' + esc(p.enunciado) + (p.base && !p.editada ? '' : ' <span class="etq">tua</span>') + '</td><td>' + TIPOS[p.tipo].n + '</td><td>' + esc(p.conteudo) + '</td><td>' + (DIF[p.dificuldade] || '') + '</td><td style="white-space:nowrap"><button class="btn s o" data-a="ver" data-id="' + p.id + '">Testar</button> <button class="btn s o" data-a="ed" data-id="' + p.id + '">Editar</button> <button class="btn s o" data-a="dup" data-id="' + p.id + '">Duplicar</button> <button class="btn s d" data-a="del" data-id="' + p.id + '">Apagar</button></td></tr>';
  }).join('') + '</tbody></table>';
  $$('#tp [data-a]').forEach(function (b) {
    b.onclick = async function () {
      var p = getPergunta(b.dataset.id);
      if (b.dataset.a === 'ver') iniciarTreino({ id: 'teste', titulo: 'Teste: 1 pergunta' }, [p], false);
      if (b.dataset.a === 'ed') { PROF.edit = copia(p); render(); }
      if (b.dataset.a === 'dup') { var n = copia(p); n.id = uid('q'); n.enunciado = n.enunciado + ' (cópia)'; delete n.base; PROF.edit = n; render(); }
      if (b.dataset.a === 'del') { if (await confirmar('Apagar esta pergunta? Sai também dos quizzes onde estiver.', 'Apagar', true)) { apagarPergunta(p.id); toast('Pergunta apagada.'); render(); } }
    };
  });
}
function novaPergunta(tipo, base) {
  var b = base || {}, u = b.unidade || 'pop';
  var p = { id: b.id || uid('q'), tipo: tipo, unidade: u, conteudo: b.conteudo || curriculo().filter(function (x) { return x.id === u; })[0].conteudos[0], dificuldade: b.dificuldade || 1, enunciado: b.enunciado || '', explicacao: b.explicacao || '', novo: !b.id };
  if (tipo === 'escolha' || tipo === 'grafico') { p.opcoes = ['', '', '', '']; p.correta = 0; }
  if (tipo === 'vf') p.resposta = true;
  if (tipo === 'rapida') p.respostaTexto = '';
  if (tipo === 'mapa') p.mapa = { modo: 'pais', alvos: [] };
  if (tipo === 'grafico') p.grafico = { tipo: 'barras', titulo: '', unidade: '', fonte: '', cab: ['Categoria', 'Valor'], linhas: [['A', 10], ['B', 20], ['C', 15]] };
  if (tipo === 'erro') { p.enunciado = p.enunciado || 'Encontra o erro e corrige-o.'; p.erro = { frase: '', errado: '', correcao: '', alternativas: ['', ''] }; }
  return p;
}
function dadosParaTexto(g) { return [g.cab.join('; ')].concat(g.linhas.map(function (l) { return l.map(function (v, i) { return i && typeof v === 'number' ? fmtN(v) : v; }).join('; '); })).join('\n'); }
function textoParaDados(t, g) {
  var ls = t.split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return l.split(/\s*[;\t]\s*/); });
  if (!ls.length) return;
  g.cab = ls[0]; g.linhas = ls.slice(1).map(function (l) { return l.map(function (v, i) { return i && g.tipo !== 'tabela' ? num(v) : (i && /^-?[\d\s.,]+$/.test(v) ? num(v) : v); }); });
}

function editorPergunta(pc) {
  var E = PROF.edit, stPrev = novoEstado(E, false);
  var cur = curriculo();
  var h = '<div class="barra-acoes"><button class="btn o s" id="voltar">← Voltar à lista</button><h2 style="margin:0;font-size:24px">' + (E.novo ? 'Nova pergunta' : 'Editar pergunta') + '</h2></div><div class="editor"><form id="fe" novalidate>';
  h += '<div class="linha2"><label class="campo"><span>Tipo</span><select id="eTipo">' + Object.keys(TIPOS).map(function (t) { return '<option value="' + t + '"' + (E.tipo === t ? ' selected' : '') + '>' + TIPOS[t].n + '</option>'; }).join('') + '</select></label>' +
    '<label class="campo"><span>Dificuldade</span><select id="eDif">' + [1, 2, 3].map(function (d) { return '<option value="' + d + '"' + (E.dificuldade == d ? ' selected' : '') + '>' + DIF[d] + '</option>'; }).join('') + '</select></label></div>';
  h += '<div class="linha2"><label class="campo"><span>Unidade</span><select id="eUni">' + opcoesUnidades(E.unidade) + '</select></label><label class="campo"><span>Conteúdo</span><select id="eCon">' + opcoesConteudos(E.unidade, E.conteudo) + '</select></label></div>';
  h += '<label class="campo"><span>' + (E.tipo === 'vf' ? 'Afirmação' : 'Pergunta') + '</span><textarea id="eEnun" rows="2">' + esc(E.enunciado) + '</textarea></label>';
  h += '<div id="eImg"></div>';
  h += '<div id="eEsp"></div>';
  h += '<label class="campo"><span>Explicação (aparece depois da resposta)</span><textarea id="eExpl" rows="2">' + esc(E.explicacao || '') + '</textarea></label>';
  h += '<div class="linha2"><label class="campo"><span>Pontos</span><input type="number" id="ePts" min="1" max="100" value="' + (E.pontos || '') + '" placeholder="' + (E.dificuldade || 1) * 10 + ' (automático)"></label>' +
    '<label class="campo"><span>Tempo (segundos)</span><input type="number" id="eTempo" min="5" max="300" value="' + (E.tempo || '') + '" placeholder="' + TIPOS[E.tipo].t + ' (automático)"></label></div>';
  h += '<p id="eMsg" class="feed e" style="font-size:16px"></p><div class="barra-acoes"><button class="btn p" id="eGuardar">Guardar pergunta</button><button type="button" class="btn o" id="eCanc">Cancelar</button></div></form>';
  h += '<div class="prev"><div class="barra-acoes" style="margin-top:0"><b style="margin-right:auto">Pré-visualização</b><button type="button" class="btn s o" id="pRev">Mostrar resposta</button></div><div id="pv" style="display:flex;flex-direction:column;gap:14px"></div></div></div>';
  pc.innerHTML = h;

  function prev() { desenharQuestao($('#pv'), E, stPrev, { modo: 'previa', aoMudar: prev }); }
  var lig = function (id, f, ev) { $(id)[ev || 'oninput'] = function () { f(this.value); prev(); }; };
  $('#voltar').onclick = $('#eCanc').onclick = function () { PROF.edit = null; render(); };
  $('#pRev').onclick = function () { stPrev.revelada = !stPrev.revelada; this.textContent = stPrev.revelada ? 'Esconder resposta' : 'Mostrar resposta'; prev(); };
  $('#eTipo').onchange = function () { var n = novaPergunta(this.value, E); n.novo = E.novo; PROF.edit = n; render(); };
  lig('#eDif', function (v) { E.dificuldade = +v; }, 'onchange');
  $('#eUni').onchange = function () { E.unidade = this.value; $('#eCon').innerHTML = opcoesConteudos(E.unidade, ''); E.conteudo = $('#eCon').value; prev(); };
  lig('#eCon', function (v) { E.conteudo = v; }, 'onchange');
  lig('#eEnun', function (v) { E.enunciado = v; });
  lig('#eExpl', function (v) { E.explicacao = v; });
  lig('#ePts', function (v) { E.pontos = v ? +v : undefined; });
  lig('#eTempo', function (v) { E.tempo = v ? +v : undefined; });
  camposEspecificos($('#eEsp'), E, prev, function () { stPrev = novoEstado(E, false); prev(); });
  campoImagem($('#eImg'), E, prev);
  prev();

  $('#fe').onsubmit = function (e) {
    e.preventDefault();
    var erro = validarPergunta(E); if (erro) { $('#eMsg').textContent = erro; return; }
    var p = copia(E); delete p.novo; guardarPergunta(p); PROF.edit = null; toast('Pergunta guardada.'); render();
  };
}
/* Imagem da pergunta: uma ilustração do site ou uma fotografia tua (endereço https) */
function campoImagem(el, E, prev) {
  if (['escolha', 'vf', 'rapida', 'erro'].indexOf(E.tipo) < 0) { el.innerHTML = ''; delete E.imagem; return; }
  var I = window.ILUSTRACOES || {}, im = E.imagem || null, val = !im ? '' : im.id ? im.id : '_url';
  var h = '<label class="campo"><span>Imagem (opcional)</span><select id="iSel"><option value="">Sem imagem</option>' +
    Object.keys(I).map(function (k) { return '<option value="' + k + '"' + (val === k ? ' selected' : '') + '>' + esc(I[k].tema + ': ' + I[k].nome) + '</option>'; }).join('') +
    '<option value="_url"' + (val === '_url' ? ' selected' : '') + '>Uma fotografia minha (endereço da imagem)</option></select></label>';
  if (val === '_url') h += '<div class="linha2"><label class="campo"><span>Endereço da imagem (começa por https://)</span><input type="text" id="iUrl" value="' + esc(im.url || '') + '" placeholder="https://…"></label>' +
    '<label class="campo"><span>Fonte (quem tirou a foto)</span><input type="text" id="iFonte" value="' + esc(im.fonte || '') + '" placeholder="ex.: foto do professor, Wikimedia Commons"></label></div>' +
    '<label class="campo"><span>Descrição curta (para quem não vê a imagem)</span><input type="text" id="iAlt" value="' + esc(im.alt || '') + '"></label>' +
    '<p class="teclas" style="margin-top:-6px">Não uses fotografias de alunos nem imagens copiadas de manuais.</p>';
  el.innerHTML = h;
  $('#iSel', el).onchange = function () { var v = this.value; if (!v) delete E.imagem; else if (v === '_url') E.imagem = { url: '', alt: '', fonte: '' }; else E.imagem = { id: v }; campoImagem(el, E, prev); prev(); };
  ['Url', 'Fonte', 'Alt'].forEach(function (k) { var i = $('#i' + k, el); if (i) i.oninput = function () { E.imagem[k.toLowerCase()] = this.value.trim(); prev(); }; });
}
function camposEspecificos(el, E, prev, reset) {
  var h = '';
  if (E.tipo === 'grafico') {
    var g = E.grafico;
    h += '<fieldset style="border:2px solid var(--linha);border-radius:12px;padding:12px;margin:0 0 14px"><legend class="lbl">Gráfico ou tabela</legend><div class="linha2"><label class="campo"><span>Tipo</span><select id="gTipo">' + [['barras', 'Barras'], ['linha', 'Linha'], ['piramide', 'Pirâmide etária'], ['tabela', 'Tabela']].map(function (t) { return '<option value="' + t[0] + '"' + (g.tipo === t[0] ? ' selected' : '') + '>' + t[1] + '</option>'; }).join('') + '</select></label>' +
      '<label class="campo"><span>Título</span><input type="text" id="gTit" value="' + esc(g.titulo) + '"></label></div><div class="linha2"><label class="campo"><span>Unidade</span><input type="text" id="gUni" value="' + esc(g.unidade) + '" placeholder="ex.: %, milhões"></label><label class="campo"><span>Fonte</span><input type="text" id="gFon" value="' + esc(g.fonte) + '" placeholder="ex.: INE, PORDATA"></label></div>' +
      '<label class="campo"><span>Dados</span><textarea id="gDad" rows="6" style="font-family:ui-monospace,monospace">' + esc(dadosParaTexto(g)) + '</textarea><small id="gAj"></small></label></fieldset>';
  }
  if (E.tipo === 'escolha' || E.tipo === 'grafico') {
    h += '<div class="campo"><span>Opções (marca a certa)</span><div id="ops">' + E.opcoes.map(function (o, i) { return '<div class="opc-ed"><input type="radio" name="cor" value="' + i + '"' + (E.correta === i ? ' checked' : '') + ' aria-label="Opção ' + (i + 1) + ' é a certa"><input type="text" data-o="' + i + '" value="' + esc(o) + '" placeholder="Opção ' + (i + 1) + '">' + (E.opcoes.length > 2 ? '<button type="button" class="btn s o" data-rm="' + i + '" aria-label="Remover opção">✕</button>' : '') + '</div>'; }).join('') + '</div>' +
      (E.opcoes.length < 6 ? '<button type="button" class="btn s o" id="addOp" style="align-self:start">+ Opção</button>' : '') + '<small>A ordem é baralhada na aula (se escolheres essa opção).</small></div>';
  }
  if (E.tipo === 'vf') h += '<label class="campo"><span>A afirmação é…</span><select id="vfR"><option value="1"' + (E.resposta ? ' selected' : '') + '>Verdadeira</option><option value="0"' + (!E.resposta ? ' selected' : '') + '>Falsa</option></select></label>';
  if (E.tipo === 'rapida') h += '<label class="campo"><span>Resposta</span><input type="text" id="rR" value="' + esc(E.respostaTexto) + '"><small>Os alunos respondem oralmente ou por escrito; tu marcas quem acertou.</small></label>';
  if (E.tipo === 'erro') {
    var e = E.erro;
    h += '<label class="campo"><span>Frase com um erro</span><textarea id="erF" rows="2">' + esc(e.frase) + '</textarea></label>' +
      '<div class="linha2"><label class="campo"><span>Parte errada (copiada da frase)</span><input type="text" id="erE" value="' + esc(e.errado) + '"></label><label class="campo"><span>Correção</span><input type="text" id="erC" value="' + esc(e.correcao) + '"></label></div>' +
      '<label class="campo"><span>Outras opções de correção (erradas), uma por linha</span><textarea id="erA" rows="2">' + esc((e.alternativas || []).join('\n')) + '</textarea></label><p id="erMsg" class="teclas"></p>';
  }
  if (E.tipo === 'mapa') {
    var m = E.mapa;
    h += '<div class="linha2"><label class="campo"><span>Que mapa?</span><select id="mBase">' + [['mundo', 'Mapa-mundo'], ['portugal', 'Portugal (distritos)'], ['aml', 'Área Metropolitana de Lisboa (concelhos)']].map(function (b) { return '<option value="' + b[0] + '"' + ((m.base || 'mundo') === b[0] ? ' selected' : '') + '>' + b[1] + '</option>'; }).join('') + '</select></label>';
    h += '<label class="campo"><span>O que se procura no mapa?</span><select id="mModo"><option value="pais"' + (m.modo === 'pais' ? ' selected' : '') + '>Um país, distrito ou concelho (ou vários aceites)</option><option value="cidade"' + (m.modo === 'cidade' ? ' selected' : '') + '>Um lugar ou cidade (clicar num ponto)</option></select></label></div>';
    if (m.modo === 'pais') h += '<p class="lbl" style="margin:0 0 6px">Clica no mapa para escolher a(s) resposta(s) certa(s):</p><div id="mEd" class="mapa"></div><p id="mSel" style="margin:8px 0 14px"></p>';
    else h += '<div class="linha2"><label class="campo"><span>Nome do lugar</span><input type="text" id="mNome" value="' + esc(m.ponto ? m.ponto.nome : '') + '"></label><label class="campo"><span>Margem de erro: <b id="mTolV">' + (m.tol || 25) + '</b></span><input type="range" id="mTol" min="5" max="60" value="' + (m.tol || 25) + '"></label></div><p class="lbl" style="margin:0 0 6px">Clica no mapa onde fica o lugar (aproxima com +):</p><div id="mEd" class="mapa"></div><p style="margin:8px 0 14px;color:var(--ink2);font-size:14px">O círculo verde mostra a área aceite como certa.</p>';
  }
  el.innerHTML = h;
  var $e = function (s) { return $(s, el); };
  if (E.tipo === 'grafico') {
    var g2 = E.grafico, aj = function () { $e('#gAj').textContent = g2.tipo === 'piramide' ? 'Uma linha por grupo de idade: Idade; Homens; Mulheres (1.ª linha = cabeçalho).' : 'Uma linha por categoria, valores separados por ponto e vírgula (1.ª linha = cabeçalho). Podes ter 2 ou 3 séries.'; };
    aj();
    $e('#gTipo').onchange = function () { g2.tipo = this.value; if (g2.tipo === 'piramide' && g2.cab.length < 3) { $e('#gDad').value = 'Idade; Homens; Mulheres\n0-14; 10; 9,5\n15-64; 32; 33\n65+; 7; 8,5'; textoParaDados($e('#gDad').value, g2); } aj(); prev(); };
    $e('#gTit').oninput = function () { g2.titulo = this.value; prev(); };
    $e('#gUni').oninput = function () { g2.unidade = this.value; prev(); };
    $e('#gFon').oninput = function () { g2.fonte = this.value; prev(); };
    $e('#gDad').oninput = function () { textoParaDados(this.value, g2); prev(); };
  }
  if (E.opcoes) {
    $$('[data-o]', el).forEach(function (i) { i.oninput = function () { E.opcoes[+i.dataset.o] = i.value; prev(); }; });
    $$('input[name=cor]', el).forEach(function (r) { r.onchange = function () { E.correta = +r.value; prev(); }; });
    $$('[data-rm]', el).forEach(function (b) { b.onclick = function () { var k = +b.dataset.rm; E.opcoes.splice(k, 1); if (E.correta >= E.opcoes.length || E.correta === k) E.correta = 0; else if (E.correta > k) E.correta--; camposEspecificos(el, E, prev, reset); reset(); }; });
    var ad = $e('#addOp'); if (ad) ad.onclick = function () { E.opcoes.push(''); camposEspecificos(el, E, prev, reset); reset(); };
  }
  if (E.tipo === 'vf') $e('#vfR').onchange = function () { E.resposta = this.value === '1'; prev(); };
  if (E.tipo === 'rapida') $e('#rR').oninput = function () { E.respostaTexto = this.value; prev(); };
  if (E.tipo === 'erro') {
    var chk = function () { var e2 = E.erro; $e('#erMsg').textContent = e2.errado && e2.frase.indexOf(e2.errado) < 0 ? 'Atenção: a parte errada tem de aparecer exatamente igual na frase.' : ''; };
    $e('#erF').oninput = function () { E.erro.frase = this.value; chk(); prev(); };
    $e('#erE').oninput = function () { E.erro.errado = this.value; chk(); prev(); };
    $e('#erC').oninput = function () { E.erro.correcao = this.value; reset(); };
    $e('#erA').oninput = function () { E.erro.alternativas = this.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean); reset(); };
    chk();
  }
  if (E.tipo === 'mapa') {
    var m2 = E.mapa;
    var novoMapa = function (modo, base) { var n = modo === 'pais' ? { modo: 'pais', alvos: [] } : { modo: 'cidade', ponto: null, tol: base && base !== 'mundo' ? 20 : 25 }; if (base && base !== 'mundo') n.base = base; return n; };
    $e('#mModo').onchange = function () { E.mapa = novoMapa(this.value, m2.base); camposEspecificos(el, E, prev, reset); reset(); };
    $e('#mBase').onchange = function () { E.mapa = novoMapa(m2.modo, this.value); camposEspecificos(el, E, prev, reset); reset(); };
    var mp = criarMapa($e('#mEd'), { base: m2.base, mostrarNomes: true, onClique: function (c) {
      if (m2.modo === 'pais') { if (!c.pais) return; var k = m2.alvos.indexOf(c.pais); if (k >= 0) m2.alvos.splice(k, 1); else m2.alvos.push(c.pais); desenhar(); }
      else { m2.ponto = { x: c.x, y: c.y, nome: $e('#mNome').value || 'Lugar' }; desenhar(); }
      reset();
    } });
    var desenhar = function () {
      if (m2.modo === 'pais') { mp.marcar({ alvo: m2.alvos }); $e('#mSel').innerHTML = m2.alvos.length ? 'Aceites: <b>' + m2.alvos.map(function (c) { return esc(nomePais(c, m2.base)); }).join(', ') + '</b> (clica outra vez para tirar)' : 'Ainda não escolheste nenhuma resposta.'; }
      else mp.setPins(m2.ponto ? [{ x: m2.ponto.x, y: m2.ponto.y, cor: '#1E8F4E', nome: m2.ponto.nome, raio: m2.tol || 25 }] : []);
    };
    if (m2.modo === 'cidade') {
      $e('#mNome').oninput = function () { if (m2.ponto) m2.ponto.nome = this.value; desenhar(); prev(); };
      $e('#mTol').oninput = function () { m2.tol = +this.value; $e('#mTolV').textContent = this.value; desenhar(); prev(); };
    }
    desenhar();
  }
}
function validarPergunta(p) {
  if (!p.enunciado.trim()) return 'Escreve a pergunta.';
  if (p.opcoes) { var cheias = p.opcoes.filter(function (o) { return o.trim(); }); if (cheias.length !== p.opcoes.length) return 'Preenche todas as opções (ou remove as vazias).'; if (cheias.length < 2) return 'São precisas pelo menos 2 opções.'; }
  if (p.tipo === 'rapida' && !p.respostaTexto.trim()) return 'Escreve a resposta.';
  if (p.imagem && !p.imagem.id && !urlImagemSegura(p.imagem.url)) return 'O endereço da imagem tem de começar por https://';
  if (p.tipo === 'mapa') { if (p.mapa.modo === 'pais' && !p.mapa.alvos.length) return 'Escolhe pelo menos uma resposta no mapa.'; if (p.mapa.modo === 'cidade' && !p.mapa.ponto) return 'Clica no mapa para marcar o lugar.'; }
  if (p.tipo === 'erro') { var e = p.erro; if (!e.frase.trim() || !e.errado.trim() || !e.correcao.trim()) return 'Preenche a frase, a parte errada e a correção.'; if (e.frase.indexOf(e.errado) < 0) return 'A parte errada tem de aparecer exatamente igual na frase.'; if (!e.alternativas.length) return 'Escreve pelo menos uma correção alternativa (errada).'; }
  if (p.tipo === 'grafico' && (!p.grafico.linhas.length || p.grafico.cab.length < 2)) return 'O gráfico precisa de cabeçalho e de pelo menos uma linha de dados.';
  return '';
}

/* -------------------- QUIZZES -------------------- */
function listaQuizzes(pc) {
  var qs = todosQuizzes();
  pc.innerHTML = '<div class="barra-acoes"><button class="btn p" id="novoQ">+ Novo quiz</button><span style="color:var(--ink2)">' + qs.length + ' quizzes</span></div><div class="grelha">' + qs.map(function (q) {
    var n = perguntasDoQuiz(q).length;
    return '<article class="cartao"><span class="unid">' + anosDoQuiz(q).map(function (a) { return a + '.º ano'; }).join(', ') + ' · ' + unidadesDoQuiz(q).map(nomeUnidade).join(' · ') + '</span><h3>' + esc(q.titulo) + '</h3><p>' + esc(q.descricao || '') + '</p><div class="meta"><span class="etq">' + n + ' perguntas</span>' + (q.turmas || []).map(function (t) { return '<span class="etq">' + esc(t) + '</span>'; }).join('') + (q.relampago ? '<span class="etq">relâmpago</span>' : '') + '</div>' +
      '<div class="acoes"><button class="btn s p" data-a="proj" data-id="' + q.id + '">Projetar</button><button class="btn s o" data-a="ed" data-id="' + q.id + '">Editar</button><button class="btn s o" data-a="dup" data-id="' + q.id + '">Duplicar</button><button class="btn s d" data-a="del" data-id="' + q.id + '">Apagar</button></div></article>';
  }).join('') + '</div>';
  $('#novoQ').onclick = function () { PROF.quiz = { id: uid('z'), titulo: '', descricao: '', turmas: cfg().turmas.slice(), perguntas: [], novo: true }; PROF.qf = { u: '', c: '', t: '', d: '', x: '' }; render(); };
  $$('[data-a]', pc).forEach(function (b) {
    b.onclick = async function () {
      var q = getQuiz(b.dataset.id);
      if (b.dataset.a === 'proj') prepararSessao(q.id);
      if (b.dataset.a === 'ed') { PROF.quiz = copia(q); PROF.qf = { u: '', c: '', t: '', d: '', x: '' }; render(); }
      if (b.dataset.a === 'dup') { var n = copia(q); n.id = uid('z'); n.titulo += ' (cópia)'; delete n.base; guardarQuiz(n); toast('Quiz duplicado.'); render(); }
      if (b.dataset.a === 'del' && await confirmar('Apagar o quiz "' + q.titulo + '"? As perguntas continuam no banco.', 'Apagar', true)) { apagarQuiz(q.id); render(); }
    };
  });
}
function editorQuiz(pc) {
  var Q = PROF.quiz, f = PROF.qf, m = perguntasMap();
  Q.perguntas = Q.perguntas.filter(function (id) { return m[id]; });
  var turmas = cfg().turmas;
  var h = '<div class="barra-acoes"><button class="btn o s" id="voltar">← Voltar</button><h2 style="margin:0;font-size:24px">' + (Q.novo ? 'Novo quiz' : 'Editar quiz') + '</h2></div>';
  h += '<div class="editor"><div><label class="campo"><span>Título</span><input type="text" id="qT" value="' + esc(Q.titulo) + '"></label><label class="campo"><span>Descrição (para ti)</span><input type="text" id="qD" value="' + esc(Q.descricao || '') + '"></label>' +
    '<div class="campo"><span>Para que turmas?</span><div class="filtros" style="margin:0">' + turmas.map(function (t) { return '<label class="chip' + ((Q.turmas || []).indexOf(t) >= 0 ? ' on' : '') + '"><input type="checkbox" data-tu="' + esc(t) + '"' + ((Q.turmas || []).indexOf(t) >= 0 ? ' checked' : '') + ' style="position:absolute;opacity:0">' + esc(t) + '</label>'; }).join('') + '</div></div>' +
    '<label style="display:block;margin-bottom:14px"><input type="checkbox" id="qR"' + (Q.relampago ? ' checked' : '') + '> Desafio relâmpago (sugere 20 s por pergunta e cronómetro automático)</label>' +
    '<h3>Perguntas do quiz (' + Q.perguntas.length + ')</h3><div id="qSel">' + (Q.perguntas.length ? '<table class="t"><tbody>' + Q.perguntas.map(function (id, i) { var p = m[id]; return '<tr><td style="width:2em;color:var(--ink2)">' + (i + 1) + '</td><td>' + esc(p.enunciado) + '<br><small style="color:var(--ink2)">' + TIPOS[p.tipo].n + ' · ' + esc(p.conteudo) + '</small></td><td style="white-space:nowrap"><button class="btn s o" data-up="' + i + '" aria-label="Subir"' + (i ? '' : ' disabled') + '>↑</button> <button class="btn s o" data-dn="' + i + '" aria-label="Descer"' + (i < Q.perguntas.length - 1 ? '' : ' disabled') + '>↓</button> <button class="btn s d" data-rm="' + i + '" aria-label="Tirar">✕</button></td></tr>'; }).join('') + '</tbody></table>' : '<div class="vazio">Adiciona perguntas da lista ao lado ou gera-as automaticamente.</div>') + '</div>' +
    '<p id="qMsg" class="feed e" style="font-size:16px"></p><div class="barra-acoes"><button class="btn p" id="qG">Guardar quiz</button><button class="btn o" id="qC">Cancelar</button></div></div>';
  h += '<div class="prev"><h3 style="margin-top:0">Gerar automaticamente</h3><div class="linha2"><label class="campo"><span>Quantas?</span><select id="gN">' + [5, 8, 10, 12, 15, 20].map(function (n) { return '<option' + (n === 10 ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label><div class="campo"><span>&nbsp;</span><button type="button" class="btn r" id="gGo">Gerar com os filtros</button></div></div>' +
    '<h3>Escolher do banco</h3>' + barraFiltros(f, 'fq') + '<div id="qBanco" style="max-height:480px;overflow:auto"></div></div></div>';
  pc.innerHTML = h;
  var sync = function () { Q.titulo = $('#qT').value; Q.descricao = $('#qD').value; Q.relampago = $('#qR').checked; };
  $('#voltar').onclick = $('#qC').onclick = function () { PROF.quiz = null; render(); };
  $$('[data-tu]').forEach(function (c) { c.onchange = function () { sync(); var t = c.dataset.tu; Q.turmas = (Q.turmas || []).filter(function (x) { return x !== t; }); if (c.checked) Q.turmas.push(t); c.parentNode.classList.toggle('on', c.checked); }; });
  $$('[data-up]').forEach(function (b) { b.onclick = function () { sync(); var i = +b.dataset.up; Q.perguntas.splice(i - 1, 0, Q.perguntas.splice(i, 1)[0]); render(); }; });
  $$('[data-dn]').forEach(function (b) { b.onclick = function () { sync(); var i = +b.dataset.dn; Q.perguntas.splice(i + 1, 0, Q.perguntas.splice(i, 1)[0]); render(); }; });
  $$('#qSel [data-rm]').forEach(function (b) { b.onclick = function () { sync(); Q.perguntas.splice(+b.dataset.rm, 1); render(); }; });
  function banco() {
    var l = filtrarPerguntas(f);
    $('#qBanco').innerHTML = l.length ? '<table class="t"><tbody>' + l.map(function (p) { var dentro = Q.perguntas.indexOf(p.id) >= 0; return '<tr><td>' + esc(p.enunciado) + '<br><small style="color:var(--ink2)">' + TIPOS[p.tipo].n + ' · ' + DIF[p.dificuldade] + '</small></td><td><button class="btn s ' + (dentro ? 'o' : 'r') + '" data-add="' + p.id + '"' + (dentro ? ' disabled' : '') + '>' + (dentro ? 'Incluída' : '+ Adicionar') + '</button></td></tr>'; }).join('') + '</tbody></table>' : '<div class="vazio">Nada com estes filtros.</div>';
    $$('[data-add]').forEach(function (b) { b.onclick = function () { sync(); Q.perguntas.push(b.dataset.add); render(); }; });
  }
  ligarFiltros($('#fq'), f, function (k) { if (k === 'u') { sync(); render(); } else banco(); });
  banco();
  $('#gGo').onclick = function () {
    sync(); var l = baralhar(filtrarPerguntas(f).filter(function (p) { return Q.perguntas.indexOf(p.id) < 0; })).slice(0, +$('#gN').value);
    if (!l.length) { toast('Não há perguntas novas com estes filtros.'); return; }
    Q.perguntas = Q.perguntas.concat(l.map(function (p) { return p.id; })); toast(l.length + ' perguntas adicionadas.'); render();
  };
  $('#qG').onclick = function () {
    sync();
    if (!Q.titulo.trim()) { $('#qMsg').textContent = 'Dá um título ao quiz.'; return; }
    if (!Q.perguntas.length) { $('#qMsg').textContent = 'Adiciona pelo menos uma pergunta.'; return; }
    var q = copia(Q); delete q.novo; guardarQuiz(q); PROF.quiz = null; toast('Quiz guardado.'); render();
  };
}

/* -------------------- RESULTADOS -------------------- */
function taxa(p) { return p.v == null ? null : p.v / (p.de || 1); }
function vistaResultados(pc) {
  var turmas = cfg().turmas, rf = PROF.rf;
  var rs = todosResultados().filter(function (r) { return !rf || r.turma === rf; });
  var h = '<div class="filtros"><button class="chip' + (!rf ? ' on' : '') + '" data-rf="">Todas as turmas</button>' + turmas.map(function (t) { return '<button class="chip' + (rf === t ? ' on' : '') + '" data-rf="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '<span style="margin-left:auto"></span><button class="btn s o" id="csv">Exportar (CSV)</button></div>';
  if (!rs.length) { pc.innerHTML = h + '<div class="vazio">Ainda não há resultados. Projeta um quiz e marca quem acertou: os resultados aparecem aqui.</div>'; ligarRes(pc, rs); return; }
  var tot = 0, ok = 0, porQ = {};
  rs.forEach(function (r) { r.perguntas.forEach(function (p) { var t = taxa(p); if (t == null) return; tot++; ok += t; var a = porQ[p.id] = porQ[p.id] || { txt: p.txt, c: p.conteudo, s: 0, n: 0 }; a.s += t; a.n++; }); });
  var dificeis = Object.keys(porQ).map(function (k) { return porQ[k]; }).filter(function (a) { return a.n; }).sort(function (a, b) { return a.s / a.n - b.s / b.n; }).slice(0, 8);
  var porC = {}; Object.keys(porQ).forEach(function (k) { var a = porQ[k], c = porC[a.c] = porC[a.c] || { s: 0, n: 0 }; c.s += a.s; c.n += a.n; });
  h += '<div class="kpis"><div class="kpi"><b>' + rs.length + '</b><span>sessões registadas</span></div><div class="kpi"><b>' + (tot ? Math.round(ok / tot * 100) : 0) + '%</b><span>de respostas certas (média)</span></div><div class="kpi"><b>' + Object.keys(porQ).length + '</b><span>perguntas diferentes usadas</span></div></div>';
  h += '<div class="editor"><div><h3>Sessões</h3><table class="t stack"><thead><tr><th>Data</th><th>Turma</th><th>Quiz</th><th>Resultado</th><th></th></tr></thead><tbody>' + rs.map(function (r) {
    var res = r.modo === 'equipas' && r.equipas ? (function () { var o = r.equipas.slice().sort(function (a, b) { return b.pontos - a.pontos; }); return 'Venceu ' + esc(o[0].nome) + ' (' + o[0].pontos + ')'; })() : (function () { var v = r.perguntas.filter(function (p) { return p.v != null; }); return v.filter(function (p) { return p.v; }).length + '/' + v.length + ' certas'; })();
    return '<tr><td>' + fmtData(r.data) + '</td><td>' + esc(r.turma || '—') + '</td><td>' + esc(r.titulo) + (r.completo ? '' : ' <span class="etq">incompleto</span>') + '</td><td>' + res + '</td><td style="white-space:nowrap"><button class="btn s o" data-ver="' + r.id + '">Ver</button> <button class="btn s d" data-del="' + r.id + '">Apagar</button></td></tr>';
  }).join('') + '</tbody></table></div><div><h3>Conteúdos com mais dificuldades</h3>' +
    Object.keys(porC).map(function (k) { return [k, porC[k].s / porC[k].n]; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return '<div style="display:grid;grid-template-columns:minmax(0,1fr) 120px 44px;gap:10px;align-items:center;margin-bottom:8px;font-size:15px"><span>' + esc(x[0]) + '</span><div class="barh"><i style="width:' + Math.round(x[1] * 100) + '%;background:' + (x[1] < 0.5 ? 'var(--ponte)' : 'var(--rio)') + '"></i></div><b>' + Math.round(x[1] * 100) + '%</b></div>'; }).join('') +
    '<h3 style="margin-top:20px">Perguntas mais falhadas</h3><ol style="padding-left:20px;margin:0">' + dificeis.map(function (a) { return '<li style="margin-bottom:6px">' + esc(a.txt) + ' <b>' + Math.round(a.s / a.n * 100) + '%</b></li>'; }).join('') + '</ol></div></div>';
  pc.innerHTML = h; ligarRes(pc, rs);
}
function ligarRes(pc, rs) {
  $$('[data-rf]', pc).forEach(function (b) { b.onclick = function () { PROF.rf = b.dataset.rf; render(); }; });
  $$('[data-del]', pc).forEach(function (b) { b.onclick = async function () { if (await confirmar('Apagar este resultado?', 'Apagar', true)) { apagarDoc('resultados', b.dataset.del); render(); } }; });
  $$('[data-ver]', pc).forEach(function (b) { b.onclick = function () { verResultado(Dados.col.resultados[b.dataset.ver]); }; });
  $('#csv').onclick = function () {
    var linhas = [['Data', 'Turma', 'Quiz', 'Modo', 'Pergunta', 'Conteúdo', 'Acertos', 'De', 'Equipas e pontos']];
    rs.forEach(function (r) { var eqs = (r.equipas || []).map(function (e) { return e.nome + ': ' + e.pontos; }).join(' | '); r.perguntas.forEach(function (p) { linhas.push([fmtData(r.data), r.turma, r.titulo, r.modo, p.txt, p.conteudo, p.v == null ? '' : p.v, p.de, eqs]); }); });
    var csv = linhas.map(function (l) { return l.map(function (v) { v = String(v == null ? '' : v); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';'); }).join('\n');
    exportar('resultados-geo-arruda.csv', '\ufeff' + csv, 'text/csv', 'Abre no Excel. Os campos estão separados por ponto e vírgula.');
  };
}
function verResultado(r) {
  var h = '<h2>' + esc(r.titulo) + '</h2><p style="margin-top:0;color:var(--ink2)">' + esc(r.turma || 'Sem turma') + ' · ' + fmtData(r.data) + '</p>';
  if (r.equipas) h += '<div class="pont" style="margin-bottom:14px">' + r.equipas.slice().sort(function (a, b) { return b.pontos - a.pontos; }).map(function (e, i) { return '<span class="etq" style="font-size:16px;border-left:6px solid ' + e.cor + '">' + (i + 1) + '.º ' + esc(e.nome) + ' · ' + e.pontos + '</span>'; }).join('') + '</div>';
  h += '<table class="t"><thead><tr><th>Pergunta</th><th>Acerto</th></tr></thead><tbody>' + r.perguntas.map(function (p) { var t = taxa(p); return '<tr><td>' + esc(p.txt) + '</td><td style="width:150px">' + (t == null ? '<span style="color:var(--ink2)">não marcada</span>' : '<div class="barh"><i style="width:' + Math.round(t * 100) + '%"></i></div>' + (r.modo === 'equipas' ? p.v + ' de ' + p.de + ' equipas' : (p.v ? 'Sim' : 'Não'))) + '</td></tr>'; }).join('') + '</tbody></table><div class="barra-acoes"><button class="btn t" id="fx">Fechar</button></div>';
  abrirModal(h, function (c) { $('#fx', c).onclick = fecharModal; });
}

/* -------------------- DEFINIÇÕES --------------------
   Quatro blocos: Acessos, Turmas, Conteúdos e Cópias de segurança. */
function vistaDefinicoes(pc) {
  var bloco = function (id, titulo, frase) { return '<section class="def-bloco" aria-labelledby="' + id + 'T"><h2 id="' + id + 'T">' + titulo + '</h2><p class="def-frase">' + frase + '</p><div id="' + id + '"></div></section>'; };
  pc.innerHTML =
    bloco('defAcessos', 'Acessos', modoContas() ? 'As pessoas que podem entrar nesta Área do professor.' : 'O código que abre esta Área do professor.') +
    bloco('defTurmas', 'Turmas', 'A lista que aparece quando crias um quiz, quando o projetas e quando vês os resultados. Normalmente só mexes aqui no início do ano.') +
    bloco('defConteudos', 'Conteúdos', 'As matérias que servem para arrumar as perguntas, segundo as Aprendizagens Essenciais. Só precisas disto se quiseres acrescentar uma matéria tua.') +
    bloco('defCopias', 'Cópias de segurança', 'Para guardares num ficheiro tudo o que criaste e o recuperares se for preciso.');
  blocoAcessos($('#defAcessos'));
  blocoTurmas($('#defTurmas'));
  blocoConteudos($('#defConteudos'));
  blocoCopias($('#defCopias'));
}

function blocoTurmas(pc) {
  var c = cfg();
  pc.innerHTML = '<div class="def-estreito"><table class="t"><tbody>' + c.turmas.map(function (t, i) { return '<tr><td><input type="text" data-tn="' + i + '" value="' + esc(t) + '" aria-label="Nome da turma"></td><td style="width:1%"><button class="btn s d" data-trm="' + i + '" aria-label="Remover a turma ' + esc(t) + '">Remover</button></td></tr>'; }).join('') + '</tbody></table>' +
    '<div class="barra-acoes"><input type="text" id="nt" placeholder="Nova turma, ex.: 7.º A" aria-label="Nova turma" style="width:auto;flex:1"><button class="btn r" id="addT">Adicionar</button></div><p class="teclas">Mudar o nome de uma turma não altera os resultados antigos.</p></div>';
  $$('[data-tn]').forEach(function (i) { i.onchange = function () { var t = c.turmas.slice(); var v = i.value.trim(); if (!v) return; t[+i.dataset.tn] = v; guardarCfg({ turmas: t }); toast('Turma atualizada.'); }; });
  $$('[data-trm]').forEach(function (b) { b.onclick = async function () { var t = c.turmas.slice(); if (t.length < 2) { toast('Tem de ficar pelo menos uma turma.'); return; } if (await confirmar('Remover a turma ' + t[+b.dataset.trm] + '?', 'Remover', true)) { t.splice(+b.dataset.trm, 1); guardarCfg({ turmas: t }); render(); } }; });
  $('#addT').onclick = function () { var v = $('#nt').value.trim(); if (!v) return; if (c.turmas.indexOf(v) >= 0) { toast('Essa turma já existe.'); return; } guardarCfg({ turmas: c.turmas.concat([v]) }); render(); };
}

function blocoConteudos(pc) {
  var c = cfg(), porAno = {};
  curriculo().forEach(function (u) { (porAno[u.ano] = porAno[u.ano] || []).push(u); });
  pc.innerHTML = Object.keys(porAno).map(function (ano) {
    return '<details class="mais def-ano" data-ano="' + ano + '"' + (PROF.anosAbertos[ano] ? ' open' : '') + '><summary>' + ano + '.º ano</summary><div class="def-unidades">' + porAno[ano].map(function (u) {
      var extra = c.extra[u.id] || [];
      return '<div class="cartao"><h3>' + esc(u.nome) + '</h3><div class="meta">' + u.conteudos.map(function (x) { var e = extra.indexOf(x) >= 0; return '<span class="etq">' + esc(x) + (e ? ' <button class="btn s d" style="min-height:24px;padding:0 6px" data-crm="' + u.id + '" data-cv="' + esc(x) + '" aria-label="Remover ' + esc(x) + '">✕</button>' : '') + '</span>'; }).join('') + '</div><div class="barra-acoes" style="margin:auto 0 0"><input type="text" data-nc="' + u.id + '" placeholder="Novo conteúdo" aria-label="Novo conteúdo em ' + esc(u.nome) + '" style="width:auto;flex:1;min-width:0"><button class="btn s r" data-ac="' + u.id + '">Adicionar</button></div></div>';
    }).join('') + '</div></details>';
  }).join('');
  $$('.def-ano', pc).forEach(function (d) { d.ontoggle = function () { PROF.anosAbertos[d.dataset.ano] = d.open; }; });
  $$('[data-ac]').forEach(function (b) { b.onclick = function () { var u = b.dataset.ac, v = $('[data-nc="' + u + '"]').value.trim(); if (!v) return; var x = copia(c.extra); x[u] = (x[u] || []).concat([v]); guardarCfg({ extra: x }); render(); }; });
  $$('[data-crm]').forEach(function (b) { b.onclick = function () { var u = b.dataset.crm, x = copia(c.extra); x[u] = (x[u] || []).filter(function (v) { return v !== b.dataset.cv; }); guardarCfg({ extra: x }); render(); }; });
}

function blocoAcessos(pc) {
  if (modoContas()) { pc.innerHTML = '<div class="def-estreito">' + listaAcessos() + '</div>'; ligarAcesso(); return; }
  pc.innerHTML = '<button class="btn o" id="mudaPin">Mudar o código</button>';
  $('#mudaPin').onclick = function () {
    abrirModal('<h2>Mudar o código</h2><form id="mp"><label class="campo"><span>Novo código (4 a 8 algarismos)</span><input type="password" id="np" inputmode="numeric" maxlength="8" autocomplete="off"></label><div class="barra-acoes"><button class="btn p">Guardar</button><button type="button" class="btn o" id="npc">Cancelar</button></div></form>', function (m) {
      $('#npc', m).onclick = fecharModal;
      $('#mp', m).onsubmit = async function (e) { e.preventDefault(); var p = $('#np', m).value.trim(); if (!/^\d{4,8}$/.test(p)) { toast('Usa 4 a 8 algarismos.'); return; } guardarCfg({ pin: await hashPin(p) }); fecharModal(); toast('Código alterado.'); };
    });
  };
}

function listaAcessos() {
  var dono = emailDono(), eu = (Dados.user && Dados.user.email || '').toLowerCase(), souDono = eu === dono;
  return '<table class="t"><tbody>' +
    '<tr><td>' + esc(dono || '(e-mail do responsável ainda não definido)') + '</td><td style="width:1%;white-space:nowrap;color:var(--ink2)">responsável</td></tr>' +
    Dados.acesso.filter(function (e) { return e !== dono; }).map(function (e) { return '<tr><td>' + esc(e) + '</td><td style="width:1%">' + (souDono ? '<button class="btn s d" data-arm="' + esc(e) + '">Remover</button>' : '') + '</td></tr>'; }).join('') + '</tbody></table>' +
    (souDono ? '<div class="barra-acoes"><input type="text" id="novoAcesso" placeholder="e-mail Google da pessoa" style="width:auto;flex:1" autocomplete="off"><button class="btn r" id="addAcesso">Dar acesso</button></div><p class="teclas">A pessoa entra no site com essa conta Google, em Professor → Entrar com Google.</p>' : '<p class="teclas">Só o responsável pode dar ou tirar acessos.</p>');
}
function ligarAcesso() {
  var add = $('#addAcesso');
  if (add) add.onclick = async function () {
    var v = $('#novoAcesso').value.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { toast('Escreve um e-mail válido.'); return; }
    if (Dados.acesso.indexOf(v) >= 0 || v === emailDono()) { toast('Essa pessoa já tem acesso.'); return; }
    try { await guardarAcesso(Dados.acesso.concat([v])); toast('Acesso dado a ' + v + '.'); render(); } catch (e) { toast('Não foi possível guardar. Só o responsável pode dar acessos.'); }
  };
  $$('[data-arm]').forEach(function (b) { b.onclick = async function () {
    if (!(await confirmar('Tirar o acesso a ' + b.dataset.arm + '?', 'Tirar acesso', true))) return;
    try { await guardarAcesso(Dados.acesso.filter(function (e) { return e !== b.dataset.arm; })); render(); } catch (e) { toast('Não foi possível guardar.'); }
  }; });
}

/* -------------------- CÓPIAS DE SEGURANÇA -------------------- */
function exportar(nome, texto, tipo, nota) {
  var ok = false;
  try { var b = new Blob([texto], { type: tipo }); var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nome; document.body.appendChild(a); a.click(); a.remove(); ok = true; } catch (e) {}
  abrirModal('<h2>Exportar</h2><p>' + (ok ? 'O ficheiro <b>' + esc(nome) + '</b> deve ter sido descarregado. ' : '') + 'Se não apareceu, copia o texto abaixo e cola-o num ficheiro com esse nome.' + (nota ? ' ' + esc(nota) : '') + '</p><textarea id="exT" rows="8" readonly style="font-family:ui-monospace,monospace;font-size:13px">' + esc(texto.length > 400000 ? texto.slice(0, 400000) : texto) + '</textarea><div class="barra-acoes"><button class="btn r" id="exC">Copiar texto</button><button class="btn o" id="exF">Fechar</button></div>', function (c) {
    $('#exF', c).onclick = fecharModal;
    $('#exC', c).onclick = function () { var t = $('#exT', c); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(texto) : Promise.reject()).then(function () { toast('Copiado.'); }, function () { try { document.execCommand('copy'); toast('Copiado.'); } catch (e) { toast('Seleciona o texto e usa Ctrl+C.'); } }); };
  });
}
function pacoteDados(semResultados) {
  var o = { app: 'geo-arruda', versao: 1, exportado: hojeISO() };
  COLS.forEach(function (c) { if (semResultados && c === 'resultados') return; o[c] = Object.keys(Dados.col[c]).map(function (k) { return Dados.col[c][k]; }); });
  if (semResultados) { o.config = []; }
  return o;
}
function importarPacote(j) {
  if (!j || j.app !== 'geo-arruda') throw new Error('Este ficheiro não parece ser uma cópia do Geo Farruda.');
  var n = 0;
  COLS.forEach(function (c) { (j[c] || []).forEach(function (x) {
    if (!x || !x.id) return;
    /* Uma cópia antiga não apaga os favoritos nem os jogos preparados depois dela. */
    if (c === 'config' && x.id === 'geral') x = Object.assign({}, Dados.col.config.geral, x, { favoritos: Object.assign({}, x.favoritos, favMapa()), jogos: Object.assign({}, duePrepMapa(), x.jogos) });
    guardar(c, x); n++;
  }); });
  return n;
}
function blocoCopias(pc) {
  var nuvem = Dados.modo === 'nuvem';
  var nP = Object.keys(Dados.col.perguntas).length, nQ = Object.keys(Dados.col.quizzes).length, nR = Object.keys(Dados.col.resultados).length;
  var fb = Dados.modo === 'firebase';
  var h = '<div class="aviso' + (nuvem || fb ? ' ok' : '') + '"><b>' + (fb ? 'Os teus dados estão guardados na nuvem (Firebase).' : nuvem ? 'Os teus dados estão guardados na tua conta Claude.' : 'Os teus dados estão guardados só neste navegador, neste computador.') + '</b> ' +
    (fb ? 'Aparecem em qualquer computador: basta abrir o site e entrar com a tua conta Google. Mesmo assim, exporta uma cópia uma vez por mês e guarda-a no OneDrive.' : nuvem ? 'Aparecem em qualquer computador onde abras esta página com a tua conta.' : 'Noutro computador não aparecem automaticamente: usa Exportar aqui e Importar no outro. Se limpares o histórico do navegador, perdem-se, por isso faz cópias de segurança.') + '</div>';
  h += '<div class="kpis"><div class="kpi"><b>' + nP + '</b><span>perguntas tuas ou alteradas</span></div><div class="kpi"><b>' + nQ + '</b><span>quizzes teus ou alterados</span></div><div class="kpi"><b>' + nR + '</b><span>resultados</span></div></div>';
  h += '<div class="grelha"><div class="cartao"><h3>Exportar</h3><p>Guarda tudo (perguntas, quizzes, resultados, turmas) num ficheiro .json.</p><div class="acoes"><button class="btn r" id="exp">Exportar tudo</button></div></div>' +
    '<div class="cartao"><h3>Importar</h3><p>Junta uma cópia exportada. O que já existe com o mesmo nome interno é substituído.</p><div class="acoes"><label class="btn o"><input type="file" id="imp" accept=".json,application/json" hidden>Escolher ficheiro</label><button class="btn o" id="impT">Colar texto</button></div></div>' +
    (fb ? '' : '<div class="cartao"><h3>Publicar o banco para todas as salas</h3><p>Exporta só perguntas e quizzes como <b>dados.json</b> e põe esse ficheiro na pasta do site (ao lado do index.html). Todos os computadores passam a vê-los. Explicado na Ajuda.</p><div class="acoes"><button class="btn o" id="pub">Exportar dados.json</button></div></div>') +
    '<div class="cartao"><h3>Recomeçar</h3><p>Apaga as tuas perguntas, quizzes e resultados ' + (fb ? 'da nuvem' : nuvem ? 'da tua conta' : 'deste navegador') + '. As perguntas de demonstração voltam ao original.</p><div class="acoes"><button class="btn d" id="rst">Apagar tudo</button></div></div></div>';
  pc.innerHTML = h;
  $('#exp').onclick = function () { guardarCfgPriv({ ultimaCopia: hojeISO() }); exportar('geo-arruda-copia-' + hojeISO().slice(0, 10) + '.json', JSON.stringify(pacoteDados(false), null, 1), 'application/json'); };
  if ($('#pub')) $('#pub').onclick = function () { var o = pacoteDados(true); var t = camadas; void t; exportar('dados.json', JSON.stringify({ app: 'geo-arruda', versao: 1, exportado: o.exportado, perguntas: o.perguntas, quizzes: o.quizzes }, null, 1), 'application/json', 'O nome tem de ser exatamente dados.json.'); };
  var aplicar = function (txt) { try { var n = importarPacote(JSON.parse(txt)); toast(n + ' elementos importados.'); render(); } catch (e) { abrirModal('<h2>Não foi possível importar</h2><p>' + esc(e.message) + '</p><div class="barra-acoes"><button class="btn t" id="ok">Fechar</button></div>', function (c) { $('#ok', c).onclick = fecharModal; }); } };
  $('#imp').onchange = function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { aplicar(r.result); }; r.readAsText(f); };
  $('#impT').onclick = function () { abrirModal('<h2>Colar cópia</h2><textarea id="tx" rows="10"></textarea><div class="barra-acoes"><button class="btn r" id="ok">Importar</button><button class="btn o" id="no">Cancelar</button></div>', function (c) { $('#no', c).onclick = fecharModal; $('#ok', c).onclick = function () { var t = $('#tx', c).value; fecharModal(); aplicar(t); }; }); };
  $('#rst').onclick = async function () {
    if (!(await confirmar('Apagar todas as tuas perguntas, quizzes e resultados? Exporta antes uma cópia se tiveres dúvidas.', 'Apagar tudo', true))) return;
    ['perguntas', 'quizzes', 'resultados'].forEach(function (c) { Object.keys(Dados.col[c]).forEach(function (id) { apagarDoc(c, id); }); });
    toast('Feito.'); render();
  };
}

/* -------------------- DOCUMENTOS (atalho para a pasta na nuvem) --------------------
   Os documentos NÃO ficam guardados neste site. Ficam numa pasta do OneDrive
   (conta da escola) ou do Google Drive, partilhada só com pessoas concretas.
   Aqui guarda-se apenas o endereço dessa pasta, para a abrir com um clique.   */
function vistaDocumentos(pc) {
  var d = cfgPriv().docs || (Dados.col.config.geral || {}).docs || {};
  var ok = /^https:\/\//.test(d.url || '');
  var bloco = function (titulo, h) { return '<section class="def-bloco"><h2>' + titulo + '</h2>' + h + '</section>'; };
  pc.innerHTML = bloco('Documento base da escola', '<div class="cartao doc-modelo"><img src="modelos/modelo-documento-escola.png" alt="Folha em branco com o cabeçalho e o rodapé da escola"><div><p>Folha A4 em branco, com o cabeçalho e o rodapé do agrupamento. Descarrega, escreve o título e guarda com outro nome.</p><div class="acoes"><a class="btn p" href="modelos/modelo-documento-escola.docx" download>Descarregar Word</a></div></div></div>') +
    bloco('Aplicações da escola', escolaHtml()) +
    bloco(ok ? esc(d.nome || 'Pasta de documentos') : 'Pasta de documentos',
      (ok ? '<p class="def-frase">Abre numa janela nova. Pede o início de sessão da tua conta, se ainda não estiveres ligado nesse computador.</p><p><a class="btn p" href="' + esc(d.url) + '" target="_blank" rel="noopener">Abrir os documentos</a></p>' :
        '<p class="def-frase">Ainda não há uma pasta ligada. Pode ser uma pasta do OneDrive ou do Google Drive.</p>') +
      '<details class="mais"><summary>' + (ok ? 'Mudar a pasta' : 'Ligar uma pasta') + '</summary><div class="editor"><div>' +
      '<label class="campo"><span>Nome a mostrar</span><input type="text" id="dN" value="' + esc(d.nome || 'Documentos de Geografia') + '"></label>' +
      '<label class="campo"><span>Endereço da pasta (começa por https://)</span><input type="text" id="dU" value="' + esc(d.url || '') + '" placeholder="https://…sharepoint.com/… ou https://drive.google.com/…"><small>O endereço sozinho não dá acesso a ninguém: só entra quem tu convidaste.</small></label>' +
      '<div class="barra-acoes"><button class="btn r" id="dG">Guardar</button>' + (ok ? '<button class="btn d" id="dA">Remover ligação</button>' : '') + '</div></div>' +
      '<div><h3 style="margin-top:0">Como preparar a pasta (uma vez)</h3><ol style="padding-left:20px;margin:0 0 12px">' +
      '<li>Entra no <b>OneDrive</b> com a tua conta da escola (ou no Google Drive).</li><li>Cria uma pasta, por exemplo <i>Geografia 26-27</i>, e dentro as subpastas que quiseres.</li>' +
      '<li>Clica na pasta com o botão direito → <b>Partilhar</b>. Escolhe <b>Pessoas específicas</b>, escreve os e-mails dos professores que vão usar a pasta e escolhe se podem editar ou só ver.</li>' +
      '<li>Copia o endereço da pasta (barra de endereço do navegador) e cola-o aqui.</li></ol>' +
      '<p style="margin:0;color:var(--ink2);font-size:15px">Os ficheiros ficam como os carregaste (PowerPoint, Word, Excel, PDF, imagens). Abrem no navegador sem instalar nada, descarregam-se, renomeiam-se e movem-se entre pastas. Ficheiros apagados vão para a reciclagem e cada ficheiro guarda versões anteriores.</p></div></div></details>');
  $('#dG').onclick = function () {
    var u = $('#dU').value.trim();
    if (u && !/^https:\/\//.test(u)) { toast('O endereço tem de começar por https://'); return; }
    guardarCfgPriv({ docs: { url: u, nome: $('#dN').value.trim() } }); toast('Guardado.'); render();
  };
  var a = $('#dA'); if (a) a.onclick = function () { guardarCfgPriv({ docs: {} }); render(); };
}
