/* =====================================================================
   SESSÃO: projeção na aula (turma ou equipas) e treino individual
   ===================================================================== */
var S = null;

function pontosDe(q) { return q.pontos || (q.dificuldade || 1) * 10; }

/* ---------- Escolha das perguntas: sorteio justo ----------
   Mantém a ordem do quiz nas perguntas sorteadas. Se o quiz não chegar,
   completa com perguntas dos mesmos conteúdos que não estão no quiz.        */
function escolherPerguntas(qz, ps, total) {
  if (!total || total === ps.length) return { lista: ps.slice(), extra: 0, falta: 0 };
  if (total < ps.length) {
    var idx = baralhar(ps.map(function (_, i) { return i; })).slice(0, total).sort(function (a, b) { return a - b; });
    return { lista: idx.map(function (i) { return ps[i]; }), extra: 0, falta: 0 };
  }
  var dentro = {}, conts = {};
  ps.forEach(function (p) { dentro[p.id] = 1; conts[p.conteudo] = 1; });
  var extra = baralhar(todasPerguntas().filter(function (p) { return !dentro[p.id] && conts[p.conteudo]; })).slice(0, total - ps.length);
  return { lista: ps.concat(extra), extra: extra.length, falta: total - ps.length - extra.length };
}
function disponiveisPara(qz, ps) {
  var dentro = {}, conts = {}; ps.forEach(function (p) { dentro[p.id] = 1; conts[p.conteudo] = 1; });
  return ps.length + todasPerguntas().filter(function (p) { return !dentro[p.id] && conts[p.conteudo]; }).length;
}

/* ---------- Cultura geral pelo meio (pedido do Nuno, 25/12/2026) ----------
   Junta às perguntas do quiz algumas de js/cultura-dados.js ligadas ao tema. O quiz fica inteiro: são a mais.
   Entram aos grupos de n (n = número de equipas, se jogarem por turnos; senão, 1), para cada equipa receber
   uma, do mesmo nível e com o mesmo género de opções. */
var CHAVE_CULT = 'geoarruda.cultura';
function quantaCultura(grupos) { return grupos < 2 ? 0 : Math.max(1, Math.round(grupos / 4)); }
function podeCultura(qz) { return qz.id !== 'falhadas' && temasDoQuiz(qz).length > 0; }
function juntarCultura(qz, lista, n) {
  var ts = temasDoQuiz(qz), quer = quantaCultura(Math.floor(lista.length / n)), saiu = lsGet(CHAVE_CULT) || [], nao = {}, grupos = [];
  lista.forEach(function (q) { nao[dueGrupo(q.id)] = 1; });
  for (var k = 0; k < quer; k++) {
    /* As que saíram há pouco neste computador ficam para o fim. */
    var livres = baralhar(Object.keys(CULTURA)).map(function (id) { return CULTURA[id]; }).filter(function (q) { return !nao[dueGrupo(q.id)]; });
    var peso = function (q) { return (ts.some(function (t) { return cultLigada(q, t); }) ? 0 : 2) + (saiu.indexOf(q.id) >= 0 ? 1 : 0); };
    var hip = [];
    [1, 2, 3].forEach(function (nv) { [0, 1].forEach(function (duas) {
      var v = {}, l = livres.filter(function (q) { return dueNivel(q) === nv && dueDuas(q) === duas; }).sort(function (a, b) { return peso(a) - peso(b); }).filter(function (q) { var g = dueGrupo(q.id); return !v[g] && (v[g] = 1); }).slice(0, n);
      if (l.length === n) hip.push({ l: l, p: l.reduce(function (s, q) { return s + peso(q); }, 0) });
    }); });
    if (!hip.length) break;
    var min = Math.min.apply(null, hip.map(function (h) { return h.p; })), g = dueUma(hip.filter(function (h) { return h.p === min; })).l;
    g.forEach(function (q) { nao[dueGrupo(q.id)] = 1; }); grupos.push(baralhar(g).map(function (q) { return cultSessao(q.id); }));
  }
  lsSet(CHAVE_CULT, saiu.concat([].concat.apply([], grupos).map(function (q) { return q.id; })).slice(-80));
  /* Um grupo em cada parte do quiz, em sítio sorteado. Nunca é a primeira pergunta. */
  var tot = Math.floor(lista.length / n), r = lista.slice();
  for (var i = grupos.length - 1; i >= 0; i--) {
    var de = Math.floor(i * tot / grupos.length) + 1, ate = Math.floor((i + 1) * tot / grupos.length), pos = de + Math.floor(Math.random() * (ate - de + 1));
    r.splice.apply(r, [pos * n, 0].concat(grupos[i]));
  }
  return r;
}

/* ---------- Janela de preparação antes de projetar ---------- */
function prepararSessao(quizId) {
  var qz = typeof quizId === 'string' ? getQuiz(quizId) : quizId; if (!qz) return;
  var ps = perguntasDoQuiz(qz);
  if (!ps.length) { toast('Este quiz não tem perguntas.'); return; }
  var disp = disponiveisPara(qz, ps);
  var turmas = cfg().turmas;
  var turmaPref = (qz.turmas || []).filter(function (t) { return turmas.indexOf(t) >= 0; })[0] || turmas[0];
  /* escolhas da última vez (neste computador) */
  var PR = lsGet(CHAVE_PREFS) || {};
  var sel = function (v, x) { return v === x ? ' selected' : ''; };
  var temCult = podeCultura(qz), nEq = PR.n || 4, modoEq = PR.me || 'turnos', modoJ = PR.modo || 'equipas';
  var tempoPref = qz.relampago ? '20' : (PR.tempo != null ? String(PR.tempo) : 'p');
  var chk = function (k, def) { return (PR[k] != null ? PR[k] : def) ? ' checked' : ''; };
  abrirModal(
    '<h2>Projetar: ' + esc(qz.titulo) + '</h2><p style="margin-top:0;color:var(--ink2)">O quiz tem ' + ps.length + ' perguntas' + (disp > ps.length ? ' (e há mais ' + (disp - ps.length) + ' dos mesmos conteúdos para completar, se for preciso)' : '') + '.</p>' +
    '<div class="linha2"><label class="campo"><span>Turma</span><select id="sTurma">' + turmas.map(function (t) { return '<option' + (t === turmaPref ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '<option value="">Sem turma (demonstração)</option></select></label>' +
    '<label class="campo"><span>Quem joga?</span><select id="sModo"><option value="equipas"' + sel(modoJ, 'equipas') + '>Equipas</option><option value="turma"' + sel(modoJ, 'turma') + '>A turma toda</option></select></label></div>' +
    '<div id="sEq"' + (modoJ === 'equipas' ? '' : ' hidden') + '><div class="linha2"><label class="campo"><span>N.º de equipas</span><select id="sN">' + [2, 3, 4, 5, 6].map(function (n) { return '<option' + (n === nEq ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
    '<label class="campo"><span>Como respondem?</span><select id="sME"><option value="turnos"' + sel(modoEq, 'turnos') + '>Por turnos: uma equipa de cada vez</option><option value="todas"' + sel(modoEq, 'todas') + '>Todas respondem a cada pergunta</option></select></label></div></div>' +
    '<div class="linha2"><label class="campo"><span id="sQL">Perguntas por equipa</span><select id="sQ"></select><small id="sQI"></small></label>' +
    '<label class="campo"><span>Tempo por pergunta</span><select id="sTempo"><option value="p"' + sel(tempoPref, 'p') + '>O definido em cada pergunta</option>' + [['10', '10 segundos'], ['20', '20 segundos'], ['30', '30 segundos'], ['60', '60 segundos'], ['0', 'Sem cronómetro']].map(function (x) { return '<option value="' + x[0] + '"' + sel(tempoPref, x[0]) + '>' + x[1] + '</option>'; }).join('') + '</select></label></div>' +
    '<details class="mais"><summary>Mais opções: nomes das equipas, cronómetro, ressalto, cultura geral</summary><div id="sNomes" class="linha2"></div><div class="campo"><span>Opções</span>' +
    (temCult ? '<label><input type="checkbox" id="sCg"' + chk('cg', true) + '> Juntar algumas perguntas de cultura geral ligadas ao tema</label>' : '') +
    '<label id="sResL"><input type="checkbox" id="sRes"' + chk('res', true) + '> Ressalto: se a equipa falha, a seguinte pode responder (metade dos pontos)</label>' +
    '<label><input type="checkbox" id="sAuto"' + (qz.relampago ? ' checked' : chk('auto', false)) + '> Cronómetro arranca sozinho</label>' +
    '<label><input type="checkbox" id="sRev"' + (qz.relampago ? ' checked' : chk('rev', false)) + '> Mostrar a resposta quando o tempo acaba</label>' +
    '<label><input type="checkbox" id="sBO"' + chk('bo', true) + '> Baralhar as opções de resposta</label></div></details>' +
    '<div class="barra-acoes"><button class="btn p" id="sGo">Começar</button><button class="btn o" id="sCancel">Cancelar</button>' + (PR.n ? '<small style="align-self:center;color:var(--ink2)">Já estão as escolhas da última vez.</small>' : '') + '</div>',
    function (c) {
      var nomes = (PR.nomes && PR.nomes.length === NOMES_EQ.length ? PR.nomes : NOMES_EQ).slice();
      var v = function (id) { return $(id, c).value; }, k = function (id) { return $(id, c).checked; };
      function turnos() { return v('#sModo') === 'equipas' && v('#sME') === 'turnos'; }
      function desenharNomes() {
        var n = +v('#sN');
        $('#sNomes', c).innerHTML = Array.from({ length: n }, function (_, i) { return '<label class="campo"><span style="color:' + CORES_EQ[i] + '">Equipa ' + (i + 1) + '</span><input type="text" id="sNome' + i + '" value="' + esc(nomes[i]) + '" maxlength="24"></label>'; }).join('');
        $$('#sNomes input', c).forEach(function (inp, i) { inp.oninput = function () { nomes[i] = inp.value; }; });
      }
      /* Em turnos escolhe-se por equipa (o total é sempre múltiplo do n.º de equipas: justo).
         Nos outros modos escolhe-se o total. */
      function desenharQuantas() {
        var sel = $('#sQ', c), ant = sel.value;
        if (turnos()) {
          var n = +v('#sN'), max = Math.max(1, Math.floor(disp / n)), sug = Math.max(1, Math.min(max, Math.round(ps.length / n) || 1));
          $('#sQL', c).textContent = 'Perguntas por equipa';
          sel.innerHTML = Array.from({ length: Math.min(max, 15) }, function (_, i) { return '<option value="' + (i + 1) + '"' + (i + 1 === sug ? ' selected' : '') + '>' + (i + 1) + '</option>'; }).join('');
          if (ant && +ant <= Math.min(max, 15) && sel.dataset.modo === 'turnos' && sel.dataset.n == n) sel.value = ant;
          else if (!sel.dataset.modo && qz.id !== 'falhadas' && PR.porEquipa && PR.porEquipa <= Math.min(max, 15)) sel.value = PR.porEquipa;
          sel.dataset.modo = 'turnos'; sel.dataset.n = n;
        } else {
          $('#sQL', c).textContent = 'Número de perguntas';
          var ops = [5, 8, 10, 12, 15, 20].filter(function (x) { return x < ps.length; });
          sel.innerHTML = '<option value="0" selected>Todas (' + ps.length + ')</option>' + ops.map(function (x) { return '<option value="' + x + '">' + x + ' sorteadas</option>'; }).join('');
          if (sel.dataset.modo === 'total' && ant) sel.value = ant;
          sel.dataset.modo = 'total';
        }
        info();
      }
      function info() {
        var t = turnos() ? +v('#sQ') * +v('#sN') : (+v('#sQ') || ps.length);
        var cg = temCult && k('#sCg') ? quantaCultura(turnos() ? +v('#sQ') : t) : 0;
        $('#sQI', c).textContent = (turnos() ? 'Total: ' + t + ' perguntas (' + v('#sQ') + ' para cada equipa)' + (t > ps.length ? ', ' + (t - ps.length) + ' delas de outros quizzes do mesmo tema.' : '.') : '') + (cg ? ' Mais ' + cg + ' de cultura geral' + (turnos() ? ' para cada equipa.' : '.') : '');
        $('#sResL', c).hidden = !turnos();
      }
      desenharNomes(); desenharQuantas();
      $('#sN', c).onchange = function () { desenharNomes(); desenharQuantas(); };
      $('#sME', c).onchange = desenharQuantas;
      $('#sQ', c).onchange = info; if (temCult) $('#sCg', c).onchange = info;
      $('#sModo', c).onchange = function () { $('#sEq', c).hidden = $('#sNomes', c).hidden = v('#sModo') !== 'equipas'; desenharQuantas(); };
      $('#sNomes', c).hidden = v('#sModo') !== 'equipas';
      $('#sCancel', c).onclick = fecharModal;
      $('#sGo', c).onclick = function () {
        var eq = null;
        if (v('#sModo') === 'equipas') { var n = +v('#sN'); eq = Array.from({ length: n }, function (_, i) { return { nome: (nomes[i] || '').trim() || ('Equipa ' + (i + 1)), cor: CORES_EQ[i] }; }); }
        var total = turnos() ? +v('#sQ') * eq.length : +v('#sQ');
        var esc2 = escolherPerguntas(qz, ps, total);
        var t = v('#sTempo');
        lsSet(CHAVE_PREFS, { modo: v('#sModo'), n: +v('#sN'), me: v('#sME'), porEquipa: turnos() ? +v('#sQ') : PR.porEquipa, tempo: qz.relampago ? PR.tempo : t,
          res: k('#sRes'), auto: qz.relampago ? PR.auto : k('#sAuto'), rev: qz.relampago ? PR.rev : k('#sRev'), bo: k('#sBO'), cg: temCult ? k('#sCg') : PR.cg, nomes: nomes });
        if (temCult && k('#sCg')) esc2.lista = juntarCultura(qz, esc2.lista, turnos() ? eq.length : 1);
        var conf = { quiz: qz, perguntas: esc2.lista, modo: 'projetar', turma: v('#sTurma'), equipas: eq, modoEq: v('#sME'), ressalto: k('#sRes'),
          tempo: t === 'p' ? 'p' : +t, autoTempo: k('#sAuto'), autoRevelar: k('#sRev'), baralharOps: k('#sBO') };
        fecharModal();
        iniciarSessao(conf);
        if (esc2.falta) toast('Não havia perguntas suficientes: faltam ' + esc2.falta + '.');
      };
    });
}

function iniciarTreino(qz, perguntas, comTempo) {
  iniciarSessao({ quiz: qz, perguntas: perguntas, modo: 'praticar', turma: '', equipas: null, tempo: comTempo ? 20 : 0, autoTempo: !!comTempo, autoRevelar: !!comTempo, baralharOps: true });
}

function iniciarSessao(c) {
  S = Object.assign({ i: 0, fim: false, resId: null }, c);
  S.turnos = S.modo === 'projetar' && !!S.equipas && S.modoEq === 'turnos';
  S.est = S.perguntas.map(function (q, i) { var st = novoEstado(q, S.baralharOps); if (S.turnos) st.resp = i % S.equipas.length; return st; });
  S.prem = S.perguntas.map(function () { return null; });
  S.timer = { rest: 0, total: 0, on: false, h: null };
  var p = $('#palco'); p.hidden = false; p.className = S.modo; document.body.style.overflow = 'hidden';
  document.addEventListener('keydown', teclasPalco);
  irPara(0);
}

/* ---------- Navegação ---------- */
function irPara(i) {
  pararTempo(); calar();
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
  st.revelada = true; pararTempo(); S.timer.rest = 0; calar();
  /* nos turnos, mostrar a resposta antes de a equipa da vez responder conta
     como "ninguém acertou" (dá para corrigir com "Corrigir pontos") */
  if (S.turnos && S.prem[S.i] == null) { S.prem[S.i] = {}; S.festa = null; }
  preencherPremio(S.i);
  desenharPalco();
}
function preencherPremio(i) {
  if (S.prem[i] != null) return;
  var r = avaliar(S.perguntas[i], S.est[i]);
  if (S.modo === 'praticar') { S.prem[i] = r === true; return; }
  if (!S.equipas) { if (r !== null) S.prem[i] = r; return; }
  /* em turnos, os pontos são dados no momento de cada tentativa (ver tentativa) */
}
function pontosEquipas() {
  var t = S.equipas.map(function () { return 0; });
  S.prem.forEach(function (p, i) {
    if (Array.isArray(p)) p.forEach(function (e) { t[e] += pontosDe(S.perguntas[i]); });
    else if (p && typeof p === 'object') Object.keys(p).forEach(function (e) { t[+e] += p[e]; });
  });
  return t;
}

/* ---------- Turnos: tentativa, ressalto e ajuda ----------
   A equipa da vez responde (o professor clica na resposta dita pelo porta-voz,
   ou usa Acertou/Errou). Se falhar e houver ressalto, a resposta errada fica
   riscada e a equipa seguinte tenta, valendo metade.                          */
function valorTentativa(q, st) {
  if (q.tipo === 'mapa') return q.mapa.modo === 'pais' ? st.sel.pais : { x: st.sel.x, y: st.sel.y };
  if (q.tipo === 'erro') return st.corr;
  return st.sel;
}
function tentativa(certo) {
  var q = S.perguntas[S.i], st = S.est[S.i], i = S.i, n = S.equipas.length, k = st.resp;
  var base = pontosDe(q) * (st.ajuda ? 0.5 : 1), pts = Math.round(st.ressalto ? base / 2 : base);
  if (certo) {
    var o = {}; o[k] = pts; S.prem[i] = o; S.festa = { k: k, pts: pts };
    st.revelada = true; pararTempo(); bip(880, 0.15);
  } else {
    if (q.tipo !== 'rapida' && st.sel != null || st.corr != null) { st.excl.push(valorTentativa(q, st)); }
    st.sel = null; st.corr = null;
    var opcoesRestantes = q.opcoes ? q.opcoes.length - st.excl.length - st.ocultas.length : 2;
    if (S.ressalto && !st.ressalto && n > 1 && q.tipo !== 'vf' && opcoesRestantes > 1) {
      st.ressalto = true; st.resp = (k + 1) % n;
      pararTempo(); S.timer.rest = S.timer.total; if (S.timer.total && S.autoTempo) setTimeout(iniciarTempo, 50);
    } else { S.prem[i] = {}; st.revelada = true; pararTempo(); S.festa = null; }
  }
  desenharPalco();
}
function podeAjudar(q, st) {
  if (st.revelada || st.ajuda) return false;
  if (q.tipo === 'mapa') return true;
  if (q.tipo === 'escolha' || q.tipo === 'grafico') return q.opcoes.length - st.excl.length >= 3;
  return false;
}
function usarAjuda() {
  var q = S.perguntas[S.i], st = S.est[S.i]; if (!podeAjudar(q, st)) return;
  st.ajuda = true;
  if (q.opcoes) {
    var erradas = q.opcoes.map(function (_, i) { return i; }).filter(function (i) { return i !== q.correta && st.excl.indexOf(i) < 0; });
    var tirar = (q.opcoes.length - st.excl.length) >= 4 ? 2 : 1;
    st.ocultas = baralhar(erradas).slice(0, tirar);
  }
  desenharPalco();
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
      if (S.turnos && !S.est[S.i].revelada) { tentativa(false); return; }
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
  if (S.turnos && !st.revelada) {
    var e = S.equipas[st.resp];
    var ban = document.createElement('div'); ban.className = 'pont vezban'; ban.style.background = e.cor; ban.style.color = '#fff';
    ban.innerHTML = st.ressalto ? '<b>Ressalto! Responde a equipa ' + esc(e.nome) + '</b><span>vale metade dos pontos</span>' : '<b>Responde a equipa ' + esc(e.nome) + '</b><span>O porta-voz responde. Da próxima vez fala outro colega.</span>';
    cont.insertBefore(ban, corpo);
  }
  desenharQuestao(corpo, q, st, { modo: S.modo, aoMudar: function () {
    if (S.modo === 'praticar' && st.revelada) { S.prem[S.i] = avaliar(q, st) === true; pararTempo(); }
    if (S.turnos && !st.revelada) { var r = avaliar(q, st); if (r !== null) { tentativa(r); return; } }
    desenharPalco();
  } });
  if (S.modo === 'projetar' && !st.revelada) cont.appendChild(painelAntes(q, st));
  if (st.revelada && S.modo === 'projetar') cont.appendChild(painelPontos());
  desenharRodape(); desenharRelogio();
}

function painelAntes(q, st) {
  var d = document.createElement('div'); d.className = 'pont';
  var h = '';
  if (S.turnos) h += '<span class="lbl">Resposta dita em voz alta?</span><button type="button" class="tg" style="--c:var(--certo)" id="tOk">Acertou</button><button type="button" class="tg" style="--c:var(--errado)" id="tNo">Errou</button>';
  if (podeAjudar(q, st)) h += '<button type="button" class="btn o" id="tAj" style="margin-left:auto">' + (q.tipo === 'mapa' ? 'Ajuda: aproximar o mapa' : 'Ajuda: tirar ' + ((q.opcoes.length - st.excl.length) >= 4 ? 'duas opções' : 'uma opção')) + (S.turnos ? ' (vale metade)' : '') + '</button>';
  else if (st.ajuda) h += '<span class="etq" style="margin-left:auto">Ajuda usada</span>';
  if (!h) { d.hidden = true; return d; }
  d.innerHTML = h;
  var on = function (id, f) { var b = $('#' + id, d); if (b) b.onclick = f; };
  on('tOk', function () { tentativa(true); }); on('tNo', function () { tentativa(false); }); on('tAj', usarAjuda);
  return d;
}
function painelPontos() {
  var d = document.createElement('div'); d.className = 'pont';
  var q = S.perguntas[S.i], i = S.i, pts = pontosDe(q);
  var p0 = S.prem[i];
  if (S.equipas && p0 && !Array.isArray(p0) && !S.corrigir) {
    var ks = Object.keys(p0);
    d.innerHTML = ks.length ? ks.map(function (k) { var e = S.equipas[+k]; return '<span class="festa" style="--c:' + e.cor + '">Boa, equipa ' + esc(e.nome) + '! +' + p0[k] + '</span>'; }).join('') : '<span class="lbl" style="font-size:18px">Desta vez ninguém acertou. Fica a saber para a próxima!</span>';
    d.innerHTML += '<button type="button" class="btn s o" id="corr" style="margin-left:auto">Corrigir pontos</button>';
    $('#corr', d).onclick = function () { S.prem[i] = Object.keys(p0).map(Number); desenharPalco(); };
    return d;
  }
  if (S.equipas) {
    var sel = Array.isArray(p0) ? p0 : [];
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
      h += '<span class="teclas">Teclas: <kbd>→</kbd> avançar · <kbd>R</kbd> resposta · <kbd>T</kbd> tempo · <kbd>L</kbd> ouvir · <kbd>F</kbd> ecrã</span>';
      if (!st.revelada) h += '<button class="btn p" id="bRev">Mostrar resposta</button>';
      else h += '<button class="btn t" id="bSeg">' + (S.i < S.perguntas.length - 1 ? 'Seguinte →' : 'Ver classificação →') + '</button>';
    } else {
      if (!st.revelada && (q.tipo === 'rapida')) h += '<button class="btn p" id="bRev">Ver resposta</button>';
      else if (!st.revelada) h += '<button class="btn o" id="bSaltar">Não sei</button>';
      else h += '<button class="btn t" id="bSeg"' + (q.tipo === 'rapida' && st.auto == null ? ' disabled' : '') + '>' + (S.i < S.perguntas.length - 1 ? 'Seguinte →' : 'Ver resultado →') + '</button>';
    }
  } else {
    h += '<span class="esp"></span><button class="btn o" id="bRever">Rever desde o início</button>' + (falhadasSessao().length ? '<button class="btn t" id="bRepetir">Repetir as que falharam (' + falhadasSessao().length + ')</button>' : '') + '<button class="btn p" id="bFim">Terminar</button>';
  }
  r.innerHTML = h;
  var on = function (id, f) { var b = $('#' + id); if (b) b.onclick = f; };
  on('bAnt', anterior); on('bTempo', alternarTempo); on('bRev', function () { if (S.modo === 'praticar') { st.revelada = true; pararTempo(); desenharPalco(); } else revelar(); });
  on('bSeg', seguinte);
  on('bSaltar', function () { st.revelada = true; S.prem[S.i] = false; pararTempo(); desenharPalco(); });
  on('bRepetir', repetirFalhadas); on('bRever', function () { irPara(0); }); on('bFim', fecharPalco);
}

function terminar() {
  pararTempo(); S.fim = true;
  if (S.modo === 'projetar') guardarResultado();
  desenharPalco();
}
/* Perguntas em que ninguém acertou (as que ficaram por marcar não contam). */
function falhadasSessao() {
  return S.perguntas.filter(function (q, i) { var p = S.prem[i]; return p === false || (Array.isArray(p) && !p.length) || (p !== null && typeof p === 'object' && !Object.keys(p).length); });
}
function repetirFalhadas() {
  var c = {}; ['modo', 'turma', 'equipas', 'modoEq', 'ressalto', 'tempo', 'autoTempo', 'autoRevelar', 'baralharOps'].forEach(function (k) { c[k] = S[k]; });
  c.quiz = Object.assign({}, S.quiz, { titulo: /^Repetir/.test(S.quiz.titulo) ? S.quiz.titulo : 'Repetir: ' + S.quiz.titulo }); c.perguntas = falhadasSessao();
  pararTempo(); iniciarSessao(c);
}
/* Por turma: perguntas falhadas da última vez que foram feitas, da mais recente para a mais antiga.
   Junta os resultados da nuvem (só com sessão iniciada) e os que estão neste computador. */
function falhadasDaTurma(turma) {
  var vistas = {}, l = [], m = perguntasMap(), rs = todosResultados();
  (lsGet(CHAVE_PEND) || []).forEach(function (r) { if (!rs.some(function (x) { return x.id === r.id; })) rs.push(r); });
  rs.filter(function (r) { return r.turma === turma; }).sort(function (a, b) { return a.data < b.data ? 1 : a.data > b.data ? -1 : b.id < a.id ? -1 : 1; }).forEach(function (r) {
    (r.perguntas || []).forEach(function (q) { if (q.v == null || vistas[q.id]) return; vistas[q.id] = 1; if (q.v === 0 && (m[q.id] || CULTURA[q.id])) l.push(q.id); });
  });
  return l;
}
function quizFalhadas(turma) { return { id: 'falhadas', titulo: 'Repetir: o que falhou no ' + turma, perguntas: falhadasDaTurma(turma).slice(0, 20), turmas: [turma] }; }
function guardarResultado() {
  var algum = S.prem.some(function (x) { return x != null; });
  if (!algum) return;
  S.resId = S.resId || uid('r');
  var r = { id: S.resId, data: S.data || (S.data = hojeISO()), turma: S.turma || '', quizId: S.quiz.id, titulo: S.quiz.titulo,
    modo: S.equipas ? 'equipas' : 'turma', completo: !!S.fim,
    perguntas: S.perguntas.map(function (q, i) { var p = S.prem[i]; return { id: q.id, txt: q.enunciado.slice(0, 120), conteudo: q.conteudo, pts: pontosDe(q), v: Array.isArray(p) ? p.length : (p == null ? null : (typeof p === 'object' ? Object.keys(p).length : (p ? 1 : 0))), de: S.equipas ? S.equipas.length : 1 }; }) };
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
  pararTempo(); calar(); document.removeEventListener('keydown', teclasPalco);
  $('#palco').hidden = true; $('#palco').innerHTML = ''; document.body.style.overflow = '';
  try { if (document.fullscreenElement && !emAula()) document.exitFullscreen(); } catch (e) {}
  if (S.modo === 'projetar' && S.fim) aulaQuizFeito(S.quiz.id);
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
  else if ((k === 'l' || k === 'L') && !S.fim && podeFalar()) lerPergunta(S.perguntas[S.i], S.est[S.i]);
  else if (k === 'Escape' && !document.fullscreenElement) sairSessao();
}
