/* =====================================================================
   SESSÃO: projeção na aula (turma ou equipas) e treino individual
   ===================================================================== */
var S = null;

function pontosDe(q) { return q.pontos || (q.dificuldade || 1) * 10; }

/* ---------- Janela de preparação antes de projetar ---------- */
function prepararSessao(quizId) {
  var qz = getQuiz(quizId); if (!qz) return;
  var ps = perguntasDoQuiz(qz);
  if (!ps.length) { toast('Este quiz não tem perguntas.'); return; }
  var turmas = cfg().turmas;
  var turmaPref = (qz.turmas || []).filter(function (t) { return turmas.indexOf(t) >= 0; })[0] || turmas[0];
  var nEq = 4;
  abrirModal(
    '<h2>Projetar: ' + esc(qz.titulo) + '</h2><p style="margin-top:0;color:var(--ink2)">' + ps.length + ' perguntas</p>' +
    '<div class="linha2"><label class="campo"><span>Turma</span><select id="sTurma">' + turmas.map(function (t) { return '<option' + (t === turmaPref ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '<option value="">Sem turma (demonstração)</option></select></label>' +
    '<label class="campo"><span>Quem joga?</span><select id="sModo"><option value="turma">A turma toda</option><option value="equipas" selected>Equipas</option></select></label></div>' +
    '<div id="sEq"><div class="linha2"><label class="campo"><span>N.º de equipas</span><select id="sN">' + [2, 3, 4, 5, 6].map(function (n) { return '<option' + (n === nEq ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
    '<label class="campo"><span>Como respondem?</span><select id="sME"><option value="todas">Todas respondem a cada pergunta</option><option value="turnos">Por turnos, uma equipa de cada vez</option></select></label></div><div id="sNomes" class="linha2"></div></div>' +
    '<div class="linha2"><label class="campo"><span>Tempo por pergunta</span><select id="sTempo"><option value="p">O definido em cada pergunta</option><option value="10">10 segundos</option><option value="20"' + (qz.relampago ? ' selected' : '') + '>20 segundos</option><option value="30">30 segundos</option><option value="60">60 segundos</option><option value="0">Sem cronómetro</option></select></label>' +
    '<div class="campo"><span>Opções</span>' +
    '<label><input type="checkbox" id="sAuto"' + (qz.relampago ? ' checked' : '') + '> Cronómetro arranca sozinho</label>' +
    '<label><input type="checkbox" id="sRev"' + (qz.relampago ? ' checked' : '') + '> Mostrar a resposta quando o tempo acaba</label>' +
    '<label><input type="checkbox" id="sBP"> Baralhar a ordem das perguntas</label>' +
    '<label><input type="checkbox" id="sBO" checked> Baralhar as opções de resposta</label></div></div>' +
    '<div class="barra-acoes"><button class="btn p" id="sGo">Começar</button><button class="btn o" id="sCancel">Cancelar</button></div>',
    function (c) {
      var nomes = NOMES_EQ.slice();
      function desenharNomes() {
        var n = +$('#sN', c).value;
        $('#sNomes', c).innerHTML = Array.from({ length: n }, function (_, i) { return '<label class="campo"><span style="color:' + CORES_EQ[i] + '">Equipa ' + (i + 1) + '</span><input type="text" id="sNome' + i + '" value="' + esc(nomes[i]) + '" maxlength="24"></label>'; }).join('');
        $$('#sNomes input', c).forEach(function (inp, i) { inp.oninput = function () { nomes[i] = inp.value; }; });
      }
      desenharNomes();
      $('#sN', c).onchange = desenharNomes;
      $('#sModo', c).onchange = function () { $('#sEq', c).hidden = $('#sModo', c).value !== 'equipas'; };
      $('#sCancel', c).onclick = fecharModal;
      $('#sGo', c).onclick = function () {
        var eq = null, v = function (id) { return $(id, c).value; }, k = function (id) { return $(id, c).checked; };
        if (v('#sModo') === 'equipas') { var n = +v('#sN'); eq = Array.from({ length: n }, function (_, i) { return { nome: (nomes[i] || '').trim() || ('Equipa ' + (i + 1)), cor: CORES_EQ[i] }; }); }
        var t = v('#sTempo');
        var conf = { quiz: qz, perguntas: k('#sBP') ? baralhar(ps) : ps, modo: 'projetar', turma: v('#sTurma'), equipas: eq, modoEq: v('#sME'),
          tempo: t === 'p' ? 'p' : +t, autoTempo: k('#sAuto'), autoRevelar: k('#sRev'), baralharOps: k('#sBO') };
        fecharModal();
        iniciarSessao(conf);
      };
    });
}

function iniciarTreino(qz, perguntas, comTempo) {
  iniciarSessao({ quiz: qz, perguntas: perguntas, modo: 'praticar', turma: '', equipas: null, tempo: comTempo ? 20 : 0, autoTempo: !!comTempo, autoRevelar: !!comTempo, baralharOps: true });
}

function iniciarSessao(c) {
  S = Object.assign({ i: 0, fim: false, resId: null }, c);
  S.est = S.perguntas.map(function (q) { return novoEstado(q, S.baralharOps); });
  S.prem = S.perguntas.map(function () { return null; });
  S.timer = { rest: 0, total: 0, on: false, h: null };
  var p = $('#palco'); p.hidden = false; p.className = S.modo; document.body.style.overflow = 'hidden';
  document.addEventListener('keydown', teclasPalco);
  irPara(0);
}

/* ---------- Navegação ---------- */
function irPara(i) {
  pararTempo();
  S.i = Math.max(0, Math.min(S.perguntas.length - 1, i)); S.fim = false;
  var q = S.perguntas[S.i], st = S.est[S.i];
  var t = S.tempo === 'p' ? tempoPergunta(q) : S.tempo;
  S.timer.total = t; S.timer.rest = st.revelada ? 0 : t;
  desenharPalco();
  if (t && S.autoTempo && !st.revelada) iniciarTempo();
  var f = $('#pqq'); if (f) f.scrollTop = 0;
}
function avancar() { if (S.fim) return; var st = S.est[S.i]; if (!st.revelada && S.modo === 'projetar') return revelar(); seguinte(); }
function seguinte() { if (S.i < S.perguntas.length - 1) irPara(S.i + 1); else terminar(); }
function anterior() { if (S.fim) { S.fim = false; irPara(S.perguntas.length - 1); return; } if (S.i > 0) irPara(S.i - 1); }
function revelar() {
  var q = S.perguntas[S.i], st = S.est[S.i]; if (st.revelada) return;
  st.revelada = true; pararTempo(); S.timer.rest = 0;
  preencherPremio(S.i);
  desenharPalco();
}
function preencherPremio(i) {
  if (S.prem[i] != null) return;
  var r = avaliar(S.perguntas[i], S.est[i]);
  if (S.modo === 'praticar') { S.prem[i] = r === true; return; }
  if (!S.equipas) { if (r !== null) S.prem[i] = r; return; }
  if (S.modoEq === 'turnos' && r !== null) S.prem[i] = r ? [i % S.equipas.length] : [];
}
function pontosEquipas() {
  var t = S.equipas.map(function () { return 0; });
  S.prem.forEach(function (p, i) { if (Array.isArray(p)) p.forEach(function (e) { t[e] += pontosDe(S.perguntas[i]); }); });
  return t;
}

/* ---------- Cronómetro ---------- */
function iniciarTempo() {
  if (!S.timer.total || S.est[S.i].revelada) return;
  if (S.timer.rest <= 0) S.timer.rest = S.timer.total;
  S.timer.on = true; clearInterval(S.timer.h);
  S.timer.h = setInterval(function () {
    S.timer.rest--; desenharRelogio();
    if (S.timer.rest <= 3 && S.timer.rest > 0) bip(660, 0.08);
    if (S.timer.rest <= 0) {
      pararTempo(); bip(330, 0.4);
      if (S.autoRevelar) { if (S.modo === 'praticar') { S.est[S.i].revelada = true; S.prem[S.i] = avaliar(S.perguntas[S.i], S.est[S.i]) === true; desenharPalco(); } else revelar(); }
    }
  }, 1000);
  desenharRelogio(); desenharRodape();
}
function pararTempo() { if (!S) return; S.timer.on = false; clearInterval(S.timer.h); }
function alternarTempo() { if (S.timer.on) { pararTempo(); desenharRelogio(); desenharRodape(); } else iniciarTempo(); }
var audioCtx = null;
function bip(f, d) { try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); var o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = f; g.gain.value = 0.08; o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + d); } catch (e) {} }
function desenharRelogio() {
  var el = $('#relogio'); if (!el) return;
  if (!S.timer.total || S.fim || S.est[S.i].revelada) { el.innerHTML = ''; return; }
  var r = Math.max(0, S.timer.rest), fr = S.timer.total ? r / S.timer.total : 0, C = 2 * Math.PI * 16;
  el.className = 'relogio' + (r <= 5 && !S.est[S.i].revelada ? ' fim' : '');
  el.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="#ffffff33" stroke-width="5"/><circle cx="20" cy="20" r="16" fill="none" stroke="' + (r <= 5 ? '#ff8a73' : '#fff') + '" stroke-width="5" stroke-dasharray="' + (C * fr) + ' ' + C + '" transform="rotate(-90 20 20)" stroke-linecap="round"/></svg><span>' + r + ' s</span>';
}

/* ---------- Desenho do palco ---------- */
function desenharPalco() {
  var p = $('#palco'), q = S.perguntas[S.i], st = S.est[S.i];
  var titulo = esc(S.quiz.titulo) + (S.turma ? ' · ' + esc(S.turma) : '');
  var h = '<div class="pb"><div class="tt">' + titulo + '</div><span class="prog">' + (S.fim ? 'Fim' : (S.i + 1) + ' / ' + S.perguntas.length) + '</span><div id="relogio" class="relogio"></div>' +
    '<button class="btn s" id="bEcra" title="Ecrã inteiro (F)">Ecrã inteiro</button><button class="btn s p" id="bSair">Sair</button></div>';
  h += '<div class="pcorpo"><div class="pq" id="pqq"></div>';
  if (S.equipas && S.modo === 'projetar') {
    var pts = pontosEquipas(), mx = Math.max.apply(null, pts.concat([1]));
    h += '<aside class="lado" aria-label="Pontuação"><h3>Pontuação</h3>' + S.equipas.map(function (e, k) {
      var vez = S.modoEq === 'turnos' && !S.fim && S.i % S.equipas.length === k;
      return '<div class="eq' + (vez ? ' vez' : '') + '" style="--c:' + e.cor + '"><b>' + esc(e.nome) + '</b><span class="pts">' + pts[k] + '</span><div class="bar"><i style="width:' + (pts[k] / mx * 100) + '%"></i></div></div>';
    }).join('') + '</aside>';
  } else if (S.modo === 'praticar') {
    var cert = S.prem.filter(function (x) { return x === true; }).length;
    h += '<aside class="lado" aria-label="Pontuação"><h3>O teu resultado</h3><div class="eq" style="--c:var(--certo)"><b>Certas</b><span class="pts">' + cert + '</span></div><div class="eq" style="--c:var(--ponte)"><b>Respondidas</b><span class="pts">' + S.prem.filter(function (x) { return x != null; }).length + '</span></div></aside>';
  }
  h += '</div><div class="pf" id="rodape"></div>';
  p.innerHTML = h;
  $('#bSair').onclick = sairSessao;
  $('#bEcra').onclick = ecraInteiro;

  var cont = $('#pqq');
  if (S.fim) { desenharFim(cont); desenharRodape(); desenharRelogio(); return; }
  var corpo = document.createElement('div'); corpo.style.cssText = 'display:flex;flex-direction:column;gap:16px';
  cont.appendChild(corpo);
  if (S.equipas && S.modoEq === 'turnos' && S.modo === 'projetar') {
    var e = S.equipas[S.i % S.equipas.length];
    var ban = document.createElement('div'); ban.className = 'pont'; ban.style.background = e.cor; ban.style.color = '#fff';
    ban.innerHTML = '<b style="font-size:20px">Responde a equipa ' + esc(e.nome) + '</b>'; cont.insertBefore(ban, corpo);
  }
  desenharQuestao(corpo, q, st, { modo: S.modo, aoMudar: function () {
    if (S.modo === 'praticar' && st.revelada) { S.prem[S.i] = avaliar(q, st) === true; pararTempo(); }
    desenharPalco();
  } });
  if (st.revelada && S.modo === 'projetar') cont.appendChild(painelPontos());
  desenharRodape(); desenharRelogio();
}

function painelPontos() {
  var d = document.createElement('div'); d.className = 'pont';
  var q = S.perguntas[S.i], i = S.i, pts = pontosDe(q);
  if (S.equipas) {
    var sel = S.prem[i] || [];
    d.innerHTML = '<span class="lbl">Quem acertou? (+' + pts + ' pts)</span>' + S.equipas.map(function (e, k) { return '<button type="button" class="tg' + (sel.indexOf(k) >= 0 ? ' on' : '') + '" data-k="' + k + '" style="--c:' + e.cor + '" aria-pressed="' + (sel.indexOf(k) >= 0) + '">' + esc(e.nome) + '</button>'; }).join('') +
      '<button type="button" class="btn s o" id="ninguem">Ninguém</button>';
    $$('.tg', d).forEach(function (b) { b.onclick = function () { var k = +b.dataset.k, a = (S.prem[i] || []).slice(), j = a.indexOf(k); if (j >= 0) a.splice(j, 1); else a.push(k); S.prem[i] = a; desenharPalco(); }; });
    $('#ninguem', d).onclick = function () { S.prem[i] = []; desenharPalco(); };
  } else {
    var v = S.prem[i];
    d.innerHTML = '<span class="lbl">A turma acertou?</span><button type="button" class="tg' + (v === true ? ' on' : '') + '" style="--c:var(--certo)" data-v="1">Sim</button><button type="button" class="tg' + (v === false ? ' on' : '') + '" style="--c:var(--errado)" data-v="0">Não</button>';
    $$('.tg', d).forEach(function (b) { b.onclick = function () { S.prem[i] = b.dataset.v === '1'; desenharPalco(); }; });
  }
  return d;
}

function desenharRodape() {
  var r = $('#rodape'); if (!r) return;
  var st = S.est[S.i], q = S.perguntas[S.i], h = '';
  h += '<button class="btn o" id="bAnt"' + (S.i === 0 && !S.fim ? ' disabled' : '') + '>← Anterior</button>';
  if (!S.fim) {
    if (S.timer.total && !st.revelada) h += '<button class="btn o" id="bTempo">' + (S.timer.on ? 'Pausar tempo' : 'Iniciar tempo') + '</button>';
    h += '<span class="esp"></span>';
    if (S.modo === 'projetar') {
      h += '<span class="teclas">Teclas: <kbd>→</kbd> avançar · <kbd>R</kbd> resposta · <kbd>T</kbd> tempo · <kbd>F</kbd> ecrã</span>';
      if (!st.revelada) h += '<button class="btn p" id="bRev">Mostrar resposta</button>';
      else h += '<button class="btn t" id="bSeg">' + (S.i < S.perguntas.length - 1 ? 'Seguinte →' : 'Ver classificação →') + '</button>';
    } else {
      if (!st.revelada && (q.tipo === 'rapida')) h += '<button class="btn p" id="bRev">Ver resposta</button>';
      else if (!st.revelada) h += '<button class="btn o" id="bSaltar">Não sei</button>';
      else h += '<button class="btn t" id="bSeg"' + (q.tipo === 'rapida' && st.auto == null ? ' disabled' : '') + '>' + (S.i < S.perguntas.length - 1 ? 'Seguinte →' : 'Ver resultado →') + '</button>';
    }
  } else {
    h += '<span class="esp"></span><button class="btn o" id="bRever">Rever desde o início</button><button class="btn p" id="bFim">Terminar</button>';
  }
  r.innerHTML = h;
  var on = function (id, f) { var b = $('#' + id); if (b) b.onclick = f; };
  on('bAnt', anterior); on('bTempo', alternarTempo); on('bRev', function () { if (S.modo === 'praticar') { st.revelada = true; pararTempo(); desenharPalco(); } else revelar(); });
  on('bSeg', seguinte);
  on('bSaltar', function () { st.revelada = true; S.prem[S.i] = false; pararTempo(); desenharPalco(); });
  on('bRever', function () { irPara(0); }); on('bFim', fecharPalco);
}

function terminar() {
  pararTempo(); S.fim = true;
  if (S.modo === 'projetar') guardarResultado();
  desenharPalco();
}
function guardarResultado() {
  var algum = S.prem.some(function (x) { return x != null; });
  if (!algum) return;
  S.resId = S.resId || uid('r');
  var r = { id: S.resId, data: S.data || (S.data = hojeISO()), turma: S.turma || '', quizId: S.quiz.id, titulo: S.quiz.titulo,
    modo: S.equipas ? 'equipas' : 'turma', completo: !!S.fim,
    perguntas: S.perguntas.map(function (q, i) { var p = S.prem[i]; return { id: q.id, txt: q.enunciado.slice(0, 120), conteudo: q.conteudo, pts: pontosDe(q), v: Array.isArray(p) ? p.length : (p == null ? null : (p ? 1 : 0)), de: S.equipas ? S.equipas.length : 1 }; }) };
  if (S.equipas) { var pts = pontosEquipas(); r.equipas = S.equipas.map(function (e, k) { return { nome: e.nome, cor: e.cor, pontos: pts[k] }; }); }
  guardar('resultados', r);
}

function desenharFim(c) {
  var h = '<div class="fimj">';
  if (S.modo === 'projetar' && S.equipas) {
    var pts = pontosEquipas(), ord = S.equipas.map(function (e, k) { return { e: e, p: pts[k] }; }).sort(function (a, b) { return b.p - a.p; });
    var mx = Math.max(1, ord[0].p);
    h += '<h2 class="enun">' + (ord.length > 1 && ord[0].p === ord[1].p ? 'Empate na liderança!' : 'Vence a equipa ' + esc(ord[0].e.nome) + '!') + '</h2>';
    var pod = [ord[1], ord[0], ord[2]].filter(Boolean);
    h += '<div class="podio">' + pod.map(function (x) { return '<div style="--c:' + x.e.cor + ';height:' + (90 + x.p / mx * 170) + 'px"><span>' + esc(x.e.nome) + '</span><b>' + x.p + '</b></div>'; }).join('') + '</div>';
    if (ord.length > 3) h += '<div class="pont">' + ord.slice(3).map(function (x, k) { return '<span class="etq" style="font-size:17px">' + (k + 4) + '.º ' + esc(x.e.nome) + ' · ' + x.p + ' pts</span>'; }).join('') + '</div>';
  } else {
    var tot = S.perguntas.length, ok = S.prem.filter(function (x) { return x === true; }).length;
    h += '<p class="grande">' + ok + ' / ' + tot + '</p><h2 class="enun">' + (S.modo === 'praticar' ? (ok / tot >= 0.8 ? 'Excelente trabalho!' : ok / tot >= 0.5 ? 'Bom trabalho! Revê as que falhaste.' : 'Continua a treinar. Vais melhorar!') : 'Respostas certas da turma') + '</h2>';
    var erradas = S.perguntas.filter(function (q, i) { return S.prem[i] === false; });
    if (erradas.length) h += '<div class="expl"><b>Para rever:</b><ul style="margin:6px 0 0">' + erradas.map(function (q) { return '<li>' + esc(q.enunciado) + '</li>'; }).join('') + '</ul></div>';
  }
  if (S.modo === 'projetar') h += '<p class="teclas">' + (!S.prem.some(function (x) { return x != null; }) ? 'Não foram marcados pontos, por isso nada foi guardado.' : (modoContas() && !Dados.prof) ? 'Resultados guardados neste computador. Vão para a nuvem quando entrares na Área do professor.' : 'Resultados guardados na Área do professor.') + '</p>';
  c.innerHTML = h + '</div>';
}

function ecraInteiro() {
  try { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () { toast('O navegador não permitiu o ecrã inteiro. Usa F11.'); }); else document.exitFullscreen(); }
  catch (e) { toast('Usa a tecla F11 para ecrã inteiro.'); }
}
async function sairSessao() {
  if (S.modo === 'projetar' && !S.fim && S.prem.some(function (x) { return x != null; })) {
    var ok = await confirmar('Sair a meio? Os pontos marcados até agora ficam guardados.', 'Sair e guardar');
    if (!ok) return; guardarResultado();
  }
  fecharPalco();
}
function fecharPalco() {
  pararTempo(); document.removeEventListener('keydown', teclasPalco);
  $('#palco').hidden = true; $('#palco').innerHTML = ''; document.body.style.overflow = '';
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
  S = null; render();
}
function teclasPalco(e) {
  if (!S || !$('#modal').hidden) return;
  if (/input|textarea|select/i.test(e.target.tagName)) return;
  var k = e.key;
  if (k === 'ArrowRight' || k === ' ' || k === 'PageDown') { e.preventDefault(); if (S.modo === 'praticar') { if (S.est[S.i].revelada) seguinte(); } else avancar(); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); anterior(); }
  else if ((k === 'r' || k === 'R') && S.modo === 'projetar' && !S.fim) revelar();
  else if ((k === 't' || k === 'T') && !S.fim) alternarTempo();
  else if (k === 'f' || k === 'F') ecraInteiro();
  else if (k === 'Escape' && !document.fullscreenElement) sairSessao();
}
