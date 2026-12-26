/* =====================================================================
   DUELO: uma equipa contra a outra, com perguntas e um tabuleiro sempre à vista.
     #arrastar/<jogo>          escolher a turma, a matéria e as equipas
     #arrastar/<jogo>/8        o mesmo, já com uma turma desse ano
     #arrastar/<jogo>/jogar    a partida projetada
     #arrastar/<jogo>/pronto/<id>   um jogo preparado antes: abre logo no «Começar»
   Pedido pelo Nuno em 24/12/2026: a equipa conversa, o porta-voz responde e o professor
   carrega na resposta. Com três certas (ou duas em três, para ser mais rápido) põe uma
   peça; se falhar, passa a vez. As outras equipas assistem.

   Este ficheiro tem as perguntas, as vezes e o que fica guardado. O tabuleiro é de cada
   jogo, registado em DUELOS (ver js/galo.js). Para outro jogo, basta outra entrada:
     t, ic, d      nome, ícone e descrição
     como          [[ícone, frase, explicação], …] para o ecrã «Como se joga»
     novo()        tabuleiro vazio
     html(b, fim, posta)  desenho; cada sítio onde se pode jogar é um botão com data-casa.
                   posta: a casa da peça que acabou de entrar
     jogar(b, casa, e)   põe a peça da equipa e (0 ou 1)
     fim(b)        null, ou { v: 0, 1 ou null, motivo, … }
     pecas(b, e)   quantas peças tem a equipa
     peca(e)       desenho da peça da equipa
     onde          (opcional) o que dizer a quem ganhou o direito a jogar
     cada: 1       (opcional) uma pergunta em cada vez, em vez de três: ver js/linha4.js. Neste caso as
                   equipas revezam-se a começar cada ronda (A B, B A, A B…), senão quem começa ganhava
                   a maior parte das partidas
     quer          (com cada: 1) perguntas que uma partida comprida pode gastar
     rondas        (opcional, com cada: 1) a partida acaba ao fim deste número de rondas: ver js/conquista.js.
                   Nesse caso, fim(b, true) tem de dizer sempre quem ganhou
     premio        (opcional) o que ganha quem acertar, para o rodapé
     jogar         se devolver true, a mesma equipa continua a escolher (uma jogada com vários passos)
     painel(b, j)  (opcional) o que se vê à esquerda enquanto escolhem, em vez da pergunta. O rodapé
                   passa para baixo dele, para o tabuleiro ter a altura toda
     final(b, j)   (opcional) o que se junta ao ecrã do fim
     ligar(el, b)  (opcional) corre depois de cada desenho
     conta: 1      (opcional) mostra as peças de cada equipa ao lado do nome

   Um jogo em que todos os grupos respondem à mesma pergunta (ver js/corrida.js) usa daqui a escolha
   da turma e da matéria, o que fica guardado, o «Anular» e o «Guardar para a aula», e traz o resto:
     todos: 1      é um jogo desses
     intro         a frase do topo da página de preparação
     nova(t)       a partida, com fase 'perg' (ou 'destinos', se houver um ecrã antes da primeira pergunta)
     desenhar(el, t, j)   desenha tudo, em vez do ecrã de equipa contra equipa
     serve(q)      as perguntas que podem sair
     chega(t)      há perguntas que cheguem?
     troca, acaba  o que fazem os botões «Trocar pergunta» e «Acabar já»
     meio(t), meioLigar(el, outra)   o passo 3 da preparação (em vez dos nomes das equipas)
     mais(t), usaMais(t, x)   o que se guarda a mais num jogo preparado, e como se volta a usar
     resumo(x)     isso mesmo, numa frase

   Cultura geral (pedido do Nuno, 25/12/2026): a matéria é a base e, pelo meio, vão aparecendo
   perguntas de js/cultura-dados.js, sem proporção fixa nem lugar certo (ver dueMistura). As duas
   equipas recebem-nas na mesma pergunta da vez. Muitas são ligadas à matéria marcada.

   Justiça: em cada ronda as duas equipas recebem perguntas iguais em nível, em número de
   opções (2, ou 3 e mais) e, se houver, da mesma matéria. Os níveis estão em js/duelo-niveis.js.
   Neste navegador ficam, por turma, a matéria escolhida e as perguntas que já saíram.
   As partidas não se guardam (decisão do Nuno, 24/12/2026: jogam-se na aula e pronto). A que está
   a decorrer aguenta-se só enquanto o separador estiver aberto, para resistir a um recarregar sem querer.
   «Guardar para a aula» põe a turma, a matéria e a regra em config/geral (campo "jogos"), como
   as aulas preparadas: abre-se sem conta em qualquer computador. É público, por isso não leva nomes.
   ===================================================================== */
var DUELOS = {};
var DUE = { id: '', j: null, antes: [], rel: null, resta: 0, viu: false };
var DUE_CHAVE = 'geoarruda.duelo', DUE_GRUPO = {};
DUE_IGUAIS.concat(CULT_IGUAIS).forEach(function (g, i) { g.split(' ').forEach(function (id) { DUE_GRUPO[id] = 'g' + i; }); });

/* ---------- O que fica guardado ---------- */
function dueTudo() {
  var x = lsGet(DUE_CHAVE); if (!x || !x.t) x = DUE.mem || { turma: '', t: {} };
  if (!DUE.agora) { try { DUE.agora = JSON.parse(sessionStorage.getItem(DUE_CHAVE)); } catch (e) {} DUE.agora = DUE.agora || { turma: '', j: {} }; }
  Object.keys(x.t).forEach(function (t) { x.t[t].j = t === DUE.agora.turma ? DUE.agora.j : {}; });
  return DUE.mem = x;
}
/* A partida (j) vai só para o separador; o resto fica no navegador. */
function dueGrava() {
  var x = DUE.mem, t = x.t[x.turma];
  if (t && t.j && Object.keys(t.j).length) { DUE.agora = { turma: x.turma, j: t.j }; try { sessionStorage.setItem(DUE_CHAVE, JSON.stringify(DUE.agora)); } catch (e) {} }
  lsSet(DUE_CHAVE, { turma: x.turma, t: Object.keys(x.t).reduce(function (o, k) { o[k] = Object.assign({}, x.t[k]); delete o[k].j; return o; }, {}) });
}
/* As turmas do site e, se um ano não tiver nenhuma, o próprio ano: «8.º ano». */
function dueTurmas() {
  var l = cfg().turmas;
  return l.concat(dueMateria().map(function (x) { return x.ano; }).filter(function (a) { return !l.some(function (t) { return parseInt(t, 10) === a; }); }).map(function (a) { return a + '.º ano'; }));
}
/* Na primeira vez não há turma escolhida, para não parecer que o jogo é só do 7.º. */
function dueTurma() {
  var x = dueTudo();
  if (dueTurmas().indexOf(x.turma) < 0) x.turma = '';
  var t = x.t[x.turma] = x.t[x.turma] || {};
  t.c = t.c || []; t.n = t.n || ['Tejo', 'Ponte']; t.regra = t.regra || 3; if (t.rel == null) t.rel = 60; t.usadas = t.usadas || []; t.j = t.j || {};
  return t;
}
/* Cada leitura vem do navegador: a turma escolhida tem de ser logo guardada, senão perde-se. */
function dueEscolhe(turma) { dueTudo().turma = turma; dueGrava(); }
/* Muda o que está guardado desta turma. */
function dueMuda(f) { var t = dueTurma(); f(t); dueGrava(); return t; }

/* Com uma só pergunta em cada vez não há regra a escolher; a do galo fica como estava. */
function dueRegra(id, t) { return DUELOS[id].cada || t.regra; }
/* A pergunta k desta vez. j.p: quantos pares desta ronda já passaram (só com cada: 1). */
function dueId(j, k) { return j.r[j.vez][(j.p || 0) + k]; }

/* ---------- Perguntas ---------- */
/* Ficam de fora as de mapa (é preciso ir ao computador) e as de resposta livre (não há uma resposta certa). */
function dueServe(q) {
  if (q.tipo === 'mapa') return false;
  if (q.tipo === 'rapida') return !!q.respostaTexto && !/^(ex\.|por exemplo|resposta livre)/i.test(q.respostaTexto.trim());
  if (q.tipo === 'erro') return !!q.erro && q.erro.frase.indexOf(q.erro.errado) >= 0 && (q.erro.alternativas || []).length > 0;
  return true;
}
function dueNivel(q) { return DUE_NIVEL[q.id] || q.dificuldade || 2; }
/* Com duas opções acerta-se metade das vezes à sorte: conta como outro género de pergunta. */
function dueDuas(q) { return q.tipo === 'vf' || (q.opcoes || []).length === 2 || (q.tipo === 'erro' && q.erro.alternativas.length === 1) ? 1 : 0; }
/* Há perguntas para jogar com a matéria escolhida? */
function dueChega(id, t) { var d = DUELOS[id]; return d.chega ? d.chega(t) : !!dueRonda(t); }
function duePergunta(id) { return CULTURA[id] || getPergunta(id); }
function dueGrupo(id) { return DUE_GRUPO[id] || id; }
/* Uma pergunta por grupo de iguais, sem as que já saíram. fora: ids já escolhidos para esta ronda */
function dueLivres(c, usadas, fora) {
  var nao = {}; usadas.concat(fora || []).forEach(function (id) { nao[dueGrupo(id)] = 1; });
  return todasPerguntas().filter(function (q) { return c.indexOf(q.conteudo) >= 0 && dueServe(q) && !nao[dueGrupo(q.id)]; });
}
/* As de cultura geral. Quando já quase todas saíram a esta turma, voltam as mais antigas. */
function dueCultura(usadas, fora) {
  var serve = function (us) { var nao = {}; us.concat(fora || []).forEach(function (id) { nao[dueGrupo(id)] = 1; }); return Object.keys(CULTURA).map(function (k) { return CULTURA[k]; }).filter(function (q) { return !nao[dueGrupo(q.id)]; }); };
  var l = serve(usadas);
  return dueConta(l)[0] >= 30 ? l : serve(usadas.filter(function (id) { return CULTURA[id]; }).slice(-60));
}
function dueConta(l) { var v = {}, n = [0, 0, 0, 0]; l.forEach(function (q) { var g = dueGrupo(q.id); if (!v[g]) { v[g] = 1; n[0]++; n[dueNivel(q)]++; } }); return n; }
function dueUma(l) { return l[Math.floor(Math.random() * l.length)]; }
function dueTema(c) { return TEMAS.filter(function (t) { return (t.cont || []).indexOf(c) >= 0; })[0]; }
/* Primeiro sorteia-se a matéria, para não sair sempre a que tem mais perguntas. */
function dueSortear(l, menos) {
  var cs = l.map(function (q) { return q.conteudo; }).filter(function (c, i, a) { return a.indexOf(c) === i; }), novos = cs.filter(function (c) { return menos.indexOf(c) < 0; }), c = dueUma(novos.length ? novos : cs);
  return dueUma(l.filter(function (q) { return q.conteudo === c; }));
}
/* Em que perguntas desta ronda sai cultura geral: [sim ou não, …], uma por par.
   É sorteado: quase sempre uma, às vezes duas, de vez em quando nenhuma. Dois limites: se não saiu
   nenhuma nas últimas quatro perguntas, é logo a primeira; se já saíram três nas últimas seis, sai no máximo uma. */
function dueMistura(usadas) {
  var c = usadas.map(function (id) { return !!CULTURA[id]; }), falta = c.length > 3 && c.slice(-4).indexOf(true) < 0, muitas = c.slice(-6).filter(Boolean).length > 2;
  var n = dueUma(muitas ? [0, 1, 1] : falta ? [1, 1, 1, 2] : [0, 1, 1, 1, 1, 2, 2]), l = baralhar([0, 1, 2]);
  if (falta) l = [0].concat(l.filter(function (i) { return i; }));
  return [0, 1, 2].map(function (i) { return l.indexOf(i) < n; });
}
/* Está ligada a algum dos temas da matéria marcada? */
function dueLigada(q, c) { return c.some(function (x) { var t = dueTema(x); return t && cultLigada(q, t.id); }); }
/* Uma ronda: três pares, um elemento de cada par para cada equipa. Se um nível acabar,
   as duas recebem o nível mais próximo. Devolve null se já não houver perguntas para as duas. */
function dueRonda(t) {
  var r = [[], []], fora = [], cont = [], perto = { 1: [1, 2, 3], 2: [2, 1, 3], 3: [3, 2, 1] };
  var mix = dueMistura(t.usadas);
  for (var n = 1; n <= 3; n++) {
    var cult = mix[n - 1], liga = cult && Math.random() < .7, livres = cult ? dueCultura(t.usadas, fora) : dueLivres(t.c, t.usadas, fora), par = null;
    perto[n].some(function (nv) {
      return baralhar([0, 0, 0, 1]).concat([1, 0]).some(function (duas) {
        var l = livres.filter(function (q) { return dueNivel(q) === nv && dueDuas(q) === duas; });
        if (dueConta(l)[0] < 2) return false;
        if (liga) { var lig = l.filter(function (q) { return dueLigada(q, t.c); }); if (dueConta(lig)[0] > 1) l = lig; }
        var a = dueSortear(l, cont), o = l.filter(function (q) { return dueGrupo(q.id) !== dueGrupo(a.id); });
        var igual = o.filter(function (q) { return q.conteudo === a.conteudo; }), tema = o.filter(function (q) { return dueTema(q.conteudo) === dueTema(a.conteudo); });
        par = baralhar([a, dueUma(igual.length ? igual : tema.length ? tema : o)]);
        return true;
      });
    });
    if (!par) return null;
    par.forEach(function (q, e) { r[e].push(q.id); fora.push(q.id); cont.push(q.conteudo); });
  }
  return r;
}
/* A pergunta como se mostra: { txt, frase, ops: [texto], certa } (sem ops, o professor diz se acertaram). */
function dueVer(q) {
  var txt = q.enunciado.replace(/^Intruso \d+\.\s*/, '');
  if (q.tipo === 'vf') return { txt: txt, ops: ['Verdadeiro', 'Falso'], certa: q.resposta ? 0 : 1, fixa: true };
  if (q.tipo === 'rapida') return { txt: txt, resp: q.respostaTexto };
  if (q.tipo === 'erro') return { txt: 'A parte sublinhada está errada. O que devia lá estar?', frase: esc(q.erro.frase).replace(esc(q.erro.errado), '<u>' + esc(q.erro.errado) + '</u>'), ops: [q.erro.correcao].concat(q.erro.alternativas), certa: 0 };
  return { txt: txt, ops: q.opcoes, certa: q.correta };
}

/* ---------- Jogos preparados para a aula: um por turma ----------
   { id, jogo, turma, c: matéria, regra, rel, editada } */
function duePrepMapa() { return (Dados.col.config.geral || {}).jogos || {}; }
function duePreps(jogo) { var m = duePrepMapa(); return Object.keys(m).map(function (k) { return m[k]; }).filter(function (p) { return !p.apagada && p.jogo === jogo; }).sort(function (a, b) { return a.turma < b.turma ? -1 : 1; }); }
function duePrep(id) { var p = duePrepMapa()[id]; return p && !p.apagada && DUELOS[p.jogo] ? p : null; }
/* Grava só este jogo. Devolve uma promessa: chegou mesmo à nuvem? */
function duePrepGuarda(p) {
  var m = Object.assign({}, duePrepMapa()); m[p.id] = p;
  if (!guardar('config', Object.assign({ id: 'geral' }, Dados.col.config.geral || {}, { jogos: m }), ['jogos.' + p.id])) return Promise.resolve(false);
  return comPrazo(Promise.resolve(Dados.gravacao), 10000).then(function (x) { return x !== false; }, function () { return false; });
}
function duePrepUsa(p) { return function (t) { t.c = p.c.slice(); if (!DUELOS[p.jogo].cada) t.regra = p.regra; t.rel = p.rel; if (p.mais) DUELOS[p.jogo].usaMais(t, p.mais); }; }
function duePrepLista(id) {
  var l = duePreps(id), pode = podeEscrever();
  return l.length ? '<section class="du-prontos"><h2>Prontos para a aula</h2>' + l.map(function (p) {
    return '<div><p><b>' + esc(p.turma) + '</b><small>' + esc(p.c.slice(0, 3).join(', ')) + (p.c.length > 3 ? ' e mais ' + (p.c.length - 3) : '') + (p.mais ? ' · ' + esc(DUELOS[id].resumo(p.mais)) : DUELOS[id].cada ? '' : ' · ' + p.regra + ' certas em 3') + '</small></p><a class="btn p" href="#arrastar/' + id + '/pronto/' + p.id + '">Abrir</a>' +
      (pode ? '<button type="button" class="btn o" data-pmuda="' + p.id + '">Alterar</button><button type="button" class="btn o s du-apaga" data-papaga="' + p.id + '">Apagar</button>' : '') + '</div>';
  }).join('') + (!pode && Dados.modo === 'firebase' ? '<p class="du-entra"><button type="button" class="btn s o" id="duEntra">Entrar para alterar ou apagar</button></p>' : '') + '</section>' : '';
}

/* ---------- Página de preparação ---------- */
function dueCartao(id) {
  var d = DUELOS[id];
  return '<article class="cartao arr-cartao"><h3><span aria-hidden="true">' + d.ic + '</span> ' + esc(d.t) + '</h3><p>' + esc(d.d) + '</p><div class="acoes">' + dueMateria().filter(function (x) { return !FILTRO.ano || FILTRO.ano === x.ano; }).map(function (x) { return '<a class="btn p s" href="#arrastar/' + id + '/' + x.ano + '" aria-label="' + esc(d.t) + ', ' + x.ano + '.º ano">' + x.ano + '.º ano</a>'; }).join('') + '</div></article>';
}
function dueItens() { var ts = TEMAS.filter(function (t) { return t.cont; }); return Object.keys(DUELOS).map(function (id) { return { id: id, anos: anosDosTemas(ts.map(function (t) { return t.id; })), temas: ts.map(function (t) { return t.id; }) }; }); }
/* Conteúdos com perguntas que servem, por ano e tema. */
function dueMateria() {
  var n = {}; todasPerguntas().forEach(function (q) { if (dueServe(q)) n[q.conteudo] = 1; });
  return ANOS.map(function (a) {
    var cs = []; curriculo().forEach(function (u) { if (u.ano === a) u.conteudos.forEach(function (c) { if (n[c]) cs.push(c); }); });
    var g = TEMAS.filter(function (t) { return t.ano === a; }).map(function (t) { return { n: t.n, c: cs.filter(function (c) { return dueTema(c) === t; }) }; });
    g.push({ n: 'Outros', c: cs.filter(function (c) { return !dueTema(c); }) });
    return { ano: a, g: g.filter(function (x) { return x.c.length; }) };
  }).filter(function (x) { return x.g.length; });
}
function renderDuelo(app, id, resto) {
  var d = DUELOS[id], t = dueTurma();
  if (resto[0] === 'jogar' && t.j[id]) return dueAbrir(app, id);
  if (resto[0] === 'pronto') {
    var pr = duePrep(resto[1]);
    if (pr) { dueEscolhe(pr.turma); return dueAbrir(app, id, pr); }
    toast('Este jogo preparado já não existe.');
  }
  /* Vem de um botão com o ano, ou de uma aula preparada para uma turma. */
  var ano = +resto[0], aula = emAula() && !resto.length && getAula(AULA.id), quer = aula && aula.turma;
  if (ano && parseInt(DUE.mem.turma, 10) !== ano) quer = dueTurmas().filter(function (x) { return parseInt(x, 10) === ano; })[0];
  if (quer && quer !== DUE.mem.turma && dueTurmas().indexOf(quer) >= 0) { dueEscolhe(quer); t = dueTurma(); }
  var turma = DUE.mem.turma, anoT = parseInt(turma, 10) || 9, mat = dueMateria().filter(function (x) { return x.ano <= anoT; }).reverse();
  var chip = function (cs, n, cls) { var on = cs.every(function (c) { return t.c.indexOf(c) >= 0; }); return '<button type="button" class="chip' + cls + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-dc="' + esc(JSON.stringify(cs)) + '">' + esc(n) + '</button>'; };
  var radio = function (k, v, n, s) { return '<label><input type="radio" name="du-' + k + '" value="' + v + '"' + (t[k] === v ? ' checked' : '') + '><span><b>' + n + '</b>' + (s ? '<small>' + s + '</small>' : '') + '</span></label>'; };
  app.innerHTML = '<div class="wrap sec arr-ind du-prep"><div class="mapas-topo"><h1>' + esc(d.t) + '</h1><a class="btn o" href="#arrastar">← Jogos</a></div>' +
    '<p class="imp-intro">' + (d.intro || 'Uma equipa contra a outra. O porta-voz responde em voz alta e tu carregas na resposta. O tabuleiro está sempre à vista.') + '</p>' +
    duePrepLista(id) + '<h2 class="imp-g">1. Que turma vai jogar?</h2><div class="du-turmas" role="group" aria-label="Turma">' + dueTurmas().map(function (x) { return '<button type="button" class="chip' + (x === turma ? ' on' : '') + '" aria-pressed="' + (x === turma) + '" data-dt="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
    (!turma ? '<p class="aviso">Escolhe a turma. A matéria do 7.º ou do 8.º ano aparece a seguir.</p></div>' :
    '<h2 class="imp-g">2. Que matéria já deram?</h2><p class="imp-intro">As perguntas de matéria só saem do que marcares. Podes juntar toda a matéria passada. Pelo meio vão aparecendo perguntas de cultura geral, ' + (d.todos ? 'iguais para todos os grupos' : 'com a mesma dificuldade para as duas equipas') + '.</p>' +
    mat.map(function (x) {
      return '<div class="du-ano">' + chip([].concat.apply([], x.g.map(function (g) { return g.c; })), 'Todo o ' + x.ano + '.º ano', ' ano') + x.g.map(function (g) {
        return '<div class="du-tema">' + (g.c.length > 1 ? chip(g.c, g.n, ' ano') + '<div>' + g.c.map(function (c) { return chip([c], c, ''); }).join('') + '</div>' : '<b>' + esc(g.n) + '</b><div>' + chip(g.c, g.c[0], '') + '</div>') + '</div>';
      }).join('') + '</div>';
    }).join('') + '<div id="duConta" role="status"></div>' +
    (d.meio ? d.meio(t) : '<h2 class="imp-g">3. Quem joga?</h2><div class="du-eqs">' + dueNomes(d, t.n) + '</div>') +
    '<h2 class="imp-g">4. ' + (d.cada ? 'Quanto tempo têm para conversar?' : 'Como se ganha uma jogada?') + '</h2>' + (d.cada ? '' : '<div class="du-ops" role="radiogroup" aria-label="Respostas certas">' + radio('regra', 3, '3 certas em 3', 'Falhou uma, passa a vez.') + radio('regra', 2, '2 certas em 3', 'Partida mais rápida: cerca de metade das perguntas.') + '</div>') +
    '<div class="du-ops" role="radiogroup" aria-label="Tempo para conversar">' + radio('rel', 60, '1 minuto para pensar') + radio('rel', 30, '30 segundos') + radio('rel', 0, 'Sem relógio') + '</div>' +
    '<div class="barra-acoes"><button class="btn p" id="duVai">Começar a partida</button><button class="btn o" id="duGuarda">Guardar para a aula</button></div><p class="imp-intro">Se guardares, o jogo fica pronto em qualquer computador. Na aula, abres esta página e carregas em «Abrir».</p></div>');
  var outra = function () { var y = window.scrollY; renderDuelo(app, id, ['']); window.scrollTo(0, y); };
  $$('[data-dt]', app).forEach(function (b) { b.onclick = function () { dueEscolhe(b.dataset.dt); outra(); }; });
  if ($('#duEntra')) $('#duEntra').onclick = async function () { await entrarGoogle(); outra(); };
  $$('[data-pmuda]', app).forEach(function (b) { b.onclick = function () { var p = duePrep(b.dataset.pmuda); dueEscolhe(p.turma); dueMuda(duePrepUsa(p)); outra(); toast('Muda o que quiseres e guarda outra vez.'); }; });
  $$('[data-papaga]', app).forEach(function (b) {
    b.onclick = async function () {
      var p = duePrep(b.dataset.papaga);
      if (!(await confirmar('Apagar o jogo preparado para ' + p.turma + '?', 'Apagar', true))) return;
      if (!(await duePrepGuarda({ id: p.id, jogo: id, apagada: true }))) toast('Não foi possível apagar. Vê a internet e tenta outra vez.');
      outra();
    };
  });
  if (!turma) return;
  if (d.meioLigar) d.meioLigar(app, outra);
  $('#duGuarda').onclick = async function () {
    var x = dueTurma(), b = this;
    if (!dueChega(id, x)) { toast(x.c.length ? 'Não há perguntas que cheguem. Junta mais matéria.' : 'Escolhe primeiro a matéria.'); $('#duConta').scrollIntoView({ block: 'center' }); return; }
    if (Dados.modo === 'firebase' && !Dados.user) await entrarGoogle();
    if (!podeEscrever()) { toast(Dados.modo === 'cache' ? 'Sem ligação à internet não dá para guardar para a aula.' : 'Para guardar para a aula, entra com a tua conta Google.'); return; }
    var velho = duePreps(id).filter(function (p) { return p.turma === turma; })[0];
    b.disabled = true; b.textContent = 'A guardar…';
    var ok = await duePrepGuarda(Object.assign({ id: velho ? velho.id : uid('j'), jogo: id, turma: turma, c: x.c.slice(), regra: dueRegra(id, x), rel: x.rel, editada: hojeISO() }, d.mais ? { mais: d.mais(x) } : {}));
    if (!ok) { b.disabled = false; b.textContent = 'Guardar para a aula'; toast('Ainda não ficou guardado na nuvem. Vê a internet e tenta outra vez.'); return; }
    toast('Guardado. O jogo do ' + turma + ' está pronto para a aula.');
    if (/^#arrastar\/[^/]+(\/\d+)?$/.test(location.hash)) { outra(); window.scrollTo(0, 0); }
  };
  $$('[data-dc]', app).forEach(function (b) {
    b.onclick = function () {
      var cs = JSON.parse(b.dataset.dc), on = b.getAttribute('aria-pressed') === 'true';
      dueMuda(function (x) { x.c = x.c.filter(function (c) { return cs.indexOf(c) < 0; }).concat(on ? [] : cs); }); outra();
      var f = $$('[data-dc]', app).filter(function (z) { return z.dataset.dc === b.dataset.dc; })[0]; if (f) f.focus({ preventScroll: true });
    };
  });
  $$('.du-ops input[name^="du-"]', app).forEach(function (r) { r.onchange = function () { dueMuda(function (x) { x[r.name.slice(3)] = +r.value; }); dueContaHtml(id, outra); }; });
  dueContaHtml(id, outra);
  $('#duVai').onclick = function () {
    var x = dueTurma();
    if (!dueChega(id, x)) { toast(x.c.length ? 'Não há perguntas que cheguem. Junta mais matéria.' : 'Escolhe primeiro a matéria.'); $('#duConta').scrollIntoView({ block: 'center' }); return; }
    var n = dueLerNomes(app);
    dueNova(id, n, Math.floor(Math.random() * 2)); DUE.viu = false;
    location.hash = '#arrastar/' + id + '/jogar';
  };
}
function dueNomes(d, n) { return [0, 1].map(function (e) { return '<label class="du-nome e' + e + '">' + d.peca(e) + '<input type="text" maxlength="14" data-nome="' + e + '" value="' + esc(n[e]) + '" aria-label="Nome da ' + (e + 1) + '.ª equipa"></label>'; }).join('<b>contra</b>'); }
function dueLerNomes(r) { return $$('[data-nome]', r).map(function (i, e) { return i.value.trim() || ['Tejo', 'Ponte'][e]; }); }
/* Quantas perguntas há para o que está escolhido. No galo, uma partida gasta, em média, umas 45 (3 em 3) ou 20 (2 em 3). */
function dueContaHtml(id, outra) {
  var d = DUELOS[id], t = dueTurma(), el = $('#duConta'), n = dueConta(dueLivres(t.c, t.usadas).filter(d.serve || Boolean)), quer = Math.ceil((d.cada ? d.quer : t.regra === 3 ? 60 : 28) * .7), foram = t.usadas.length;
  if (!t.c.length) { el.innerHTML = '<p class="aviso">Ainda não escolheste matéria.</p>'; return; }
  el.innerHTML = '<p class="' + (n[0] < quer ? 'aviso' : 'du-ok') + '"><b>' + n[0] + ' perguntas da matéria por usar:</b> ' + n[1] + ' fáceis, ' + n[2] + ' médias e ' + n[3] + ' difíceis.' +
    (n[0] < quer ? ' Podem não chegar para uma partida inteira. Junta mais matéria' + (!d.cada && t.regra === 3 ? ' ou joga com 2 certas em 3.' : '.') : '') +
    (foram ? ' Nesta turma já saíram ' + foram + '. <button type="button" class="btn s o" id="duLimpa">Voltar a usar todas</button>' : '') + '</p>';
  if (foram) $('#duLimpa').onclick = function () { dueMuda(function (x) { x.usadas = []; }); outra(); };
}

/* ---------- A partida ---------- */
/* fase: perg (à espera da resposta), resp (já se vê a certa), casa (escolhem onde pôr a peça), falta (sem perguntas), fim */
function dueNova(id, nomes, comeca) {
  DUE.antes = [];
  if (DUELOS[id].nova) { dueMuda(function (t) { t.j[id] = DUELOS[id].nova(t); }); return; }
  dueMuda(function (t) {
    t.n = nomes; t.j[id] = { n: nomes, abre: comeca, comeca: comeca, vez: comeca, n1: 0, b: DUELOS[id].novo(), fase: 'perg' };
    dueVez(t, t.j[id], true);
  });
}
/* Começa a vez da equipa j.vez. j.abre: quem começou a partida; j.comeca: quem começa a ronda; j.n1: número da ronda.
   nova: as duas equipas já jogaram, sorteia-se outra ronda. */
function dueVez(t, j, nova) {
  if (nova) { j.r = dueRonda(t); if (!j.r) { j.fase = 'falta'; return; } }
  if (nova) j.p = 0;
  if (j.vez === j.comeca) j.n1++;
  j.k = 0; j.res = []; duePerg(t, j);
}
function duePerg(t, j) {
  var q = duePergunta(dueId(j, j.k));
  j.fase = 'perg'; j.sel = null;
  if (!q) { if (j.vez === j.comeca) j.n1--; dueVez(t, j, true); return; }
  var v = dueVer(q), o = (v.ops || []).map(function (x, i) { return i; });
  j.ord = v.fixa ? o : baralhar(o); t.usadas.push(q.id);
}
function dueCertas(j) { return j.res.filter(Boolean).length; }
/* Muda a partida, guardando a posição anterior para o botão "Anular". */
function dueFaz(f) {
  dueMuda(function (t) { DUE.antes.push(JSON.stringify([t.j[DUE.id], t.usadas])); if (DUE.antes.length > 30) DUE.antes.shift(); f(t, t.j[DUE.id]); });
  dueDesenhar();
}
function dueResponde(certo, sel) {
  dueFaz(function (t, j) {
    j.sel = sel; j.res.push(certo); j.k++;
    j.fase = dueCertas(j) >= dueRegra(DUE.id, t) ? 'casa' : 'resp';
  });
}
/* Ainda pode conseguir as certas que faltam? */
function dueSegue(t, j) { return j.res.length - dueCertas(j) <= (DUELOS[DUE.id].cada || 3) - dueRegra(DUE.id, t); }
/* Quem responde a seguir. Com uma pergunta em cada vez, quem fecha uma ronda começa a seguinte. */
function dueSeguinte(j) { return DUELOS[DUE.id].cada && j.vez !== j.comeca ? j.vez : 1 - j.vez; }
/* É a última vez da partida? Só nos jogos com um número certo de rondas. */
function dueUltima(j) { var n = DUELOS[DUE.id].rondas; return !!n && j.n1 >= n && j.vez !== j.comeca; }
function duePassa(t, j) {
  var fecha = j.vez !== j.comeca;
  if (dueUltima(j)) { j.f = DUELOS[DUE.id].fim(j.b, true); j.fase = 'fim'; return; }
  j.vez = dueSeguinte(j);
  if (!DUELOS[DUE.id].cada) return dueVez(t, j, fecha);
  if (fecha) { j.comeca = j.vez; j.p++; }
  dueVez(t, j, j.p > 2);
}
function dueJoga(casa) {
  dueFaz(function (t, j) {
    var d = DUELOS[DUE.id], segue = d.jogar(j.b, casa, j.vez); j.ult = DUE.posta = casa;
    if (segue === true) return;
    j.f = d.fim(j.b);
    if (j.f) j.fase = 'fim'; else duePassa(t, j);
  });
}
/* Troca por outra do mesmo nível e com o mesmo número de opções. */
function dueTroca() {
  var t = dueTurma(), j = t.j[DUE.id], a = duePergunta(dueId(j, j.k)), fora = j.r[0].concat(j.r[1]), l = (a.cultura ? dueCultura(t.usadas, fora) : dueLivres(t.c, t.usadas, fora)).filter(function (q) { return dueNivel(q) === dueNivel(a) && dueDuas(q) === dueDuas(a); });
  if (!l.length) { toast('Não há outra pergunta do mesmo nível.'); return; }
  dueFaz(function (t2, j2) { j2.r[j2.vez][(j2.p || 0) + j2.k] = dueUma(l).id; duePerg(t2, j2); });
}
/* Tocou a campainha: ganha quem tem mais peças. */
function dueAcaba() { dueFaz(function (t, j) { var d = DUELOS[DUE.id], p = [d.pecas(j.b, 0), d.pecas(j.b, 1)]; j.f = d.rondas ? d.fim(j.b, true) : { v: p[0] === p[1] ? null : p[0] > p[1] ? 0 : 1, motivo: p[0] === p[1] ? 'As duas equipas têm as mesmas peças.' : 'Tem mais peças no tabuleiro.' }; j.fase = 'fim'; }); }

function dueAbrir(app, id, prep) {
  DUE.id = id;
  app.innerHTML = '<div class="wrap sec"><p><a class="btn o" href="#arrastar/' + id + '">← ' + esc(DUELOS[id].t) + '</a></p></div>';
  var el = document.createElement('div'); el.id = 'duelo'; el.className = 'arr du';
  document.body.appendChild(el); document.body.classList.add('arr-aberto');
  if (prep) return dueComo(prep);
  var j = dueTurma().j[id];
  if (j.ult == null && !j.res.length && (j.fase === 'perg' || j.fase === 'destinos') && !DUE.viu) dueComo(); else dueDesenhar();
}
function dueFechar() {
  clearInterval(DUE.rel); var el = $('#duelo'); if (!el) return;
  if (document.fullscreenElement && !emAula()) document.exitFullscreen().catch(function () {});
  el.remove(); document.body.classList.remove('arr-aberto'); DUE.antes = [];
}
function dueBarra(bts) {
  return '<div class="pb"><span class="tt">' + esc(DUELOS[DUE.id].t) + '</span>' + bts + '<button class="btn s" id="duEcra">' + (document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro') + '</button><button class="btn s p" id="duSair">Sair</button></div>';
}
function dueBarraLigar(el) {
  $('#duEcra').onclick = function () { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) aulaEcra(el).requestFullscreen().catch(function () {}); };
  $('#duSair').onclick = async function () {
    var j = !$('.du-como', el) && dueTurma().j[DUE.id];
    /* Em ecrã inteiro só do jogo, a pergunta ficaria escondida atrás dele. */
    if (j && j.fase !== 'fim' && document.fullscreenElement && !emAula()) await document.exitFullscreen().catch(function () {});
    if (j && j.fase !== 'fim' && !(await confirmar('Sair e acabar a partida?', 'Sair', true))) return;
    location.hash = '#arrastar/' + DUE.id;
  };
}
/* prep: jogo preparado antes. A partida só se cria ao carregar em «Começar». */
function dueComo(prep) {
  var el = $('#duelo'), d = DUELOS[DUE.id], t = dueTurma(), j = t.j[DUE.id];
  el.innerHTML = dueBarra('') + '<div class="du-como"><h2>Como se joga</h2><ol>' + d.como(prep ? prep.regra : dueRegra(DUE.id, t), prep).map(function (p) { return '<li><span aria-hidden="true">' + p[0] + '</span><div><b>' + p[1] + '</b>' + p[2] + '</div></li>'; }).join('') + '</ol>' + (prep && !d.todos ? '<div class="du-eqs">' + dueNomes(d, t.n) + '</div>' : '') + '</div>' +
    (prep ? '<div class="arr-pe"><p>' + esc(prep.turma) + ': está tudo pronto.</p><button class="btn p" id="duVai">Começar →</button></div>' :
    '<div class="arr-pe"><p>' + (d.todos ? 'Todos os grupos jogam ao mesmo tempo.' : 'Foi sorteado: começa a equipa <b class="du-e' + j.vez + '">' + esc(j.n[j.vez]) + '</b>.') + '</p><button class="btn p" id="duVai">Começar →</button></div>');
  dueBarraLigar(el);
  var vai = function () { DUE.viu = true; if (prep) history.replaceState(null, '', '#arrastar/' + DUE.id + '/jogar'); dueDesenhar(); };
  var nova = function () {
    var n = dueLerNomes(el);
    /* Se já não houver perguntas novas, voltam a servir as que já saíram. */
    var x = dueMuda(function (y) { duePrepUsa(prep)(y); if (!dueChega(DUE.id, y)) y.usadas = []; });
    if (!dueChega(DUE.id, x)) { toast('Não há perguntas que cheguem. Junta mais matéria.'); return; }
    dueNova(DUE.id, n, Math.floor(Math.random() * 2)); vai();
  };
  $('#duVai').onclick = prep ? nova : vai;
  $('#duVai').focus({ preventScroll: true });
}

/* A barra da partida, com «Anular», «Trocar pergunta» e «Acabar já». */
function dueBarraJogo(j) {
  return dueBarra('<button class="btn s" id="duAnula"' + (DUE.antes.length ? '' : ' disabled') + '>↶ Anular</button>' + (j.fase === 'perg' ? '<button class="btn s" id="duTroca">Trocar pergunta</button>' : '') + (j.fase === 'fim' ? '' : '<button class="btn s" id="duAcaba">Acabar já</button>'));
}
function dueBotoes() {
  var d = DUELOS[DUE.id];
  $('#duAnula').onclick = function () { dueMuda(function (x) { var a = JSON.parse(DUE.antes.pop()); x.j[DUE.id] = a[0]; x.usadas = a[1]; }); dueDesenhar(); };
  if ($('#duTroca')) $('#duTroca').onclick = d.troca || dueTroca;
  if ($('#duAcaba')) $('#duAcaba').onclick = d.acaba || dueAcaba;
}
/* Depois da resposta, os contornos dos países ficam à escala um do outro. */
function dueEscala(el) { $$('path[data-k]', el).forEach(function (f) { f.parentNode.style.transform = 'translate(200px,110px) scale(' + f.dataset.k + ')'; }); }
function dueDesenhar() {
  var el = $('#duelo'), d = DUELOS[DUE.id], t = dueTurma(), j = t.j[DUE.id], fim = j.fase === 'fim', casa = j.fase === 'casa', lado = casa && d.painel;
  clearInterval(DUE.rel); if (window.speechSynthesis) calar();
  if (d.desenhar) return d.desenhar(el, t, j);
  el.className = 'arr du vez' + j.vez + ' f-' + j.fase + ' j-' + DUE.id;
  el.innerHTML = dueBarraJogo(j) +
    '<div class="du-corpo"><section class="du-esq">' + (fim ? dueFimHtml(d, j) : j.fase === 'falta' ? dueFaltaHtml() : lado ? d.painel(j.b, j) + duePeHtml(t, j) : duePergHtml(t, j)) + '</section>' +
    '<aside class="du-dir"><div class="du-placar">' + [0, 1].map(function (e) { return '<div class="du-eq e' + e + (!fim && j.vez === e ? ' on' : '') + '">' + d.peca(e) + '<b>' + esc(j.n[e]) + '</b>' + (d.conta ? '<em>' + d.pecas(j.b, e) + '</em>' : '') + '</div>'; }).join('') + '</div>' +
    '<div class="du-tab' + (casa ? ' joga' : '') + '">' + d.html(j.b, j.f, DUE.posta) + '</div></aside></div>' + (fim || lado || j.fase === 'falta' ? '' : duePeHtml(t, j));
  DUE.posta = null; dueBarraLigar(el);
  dueBotoes();
  $$('[data-casa]', el).forEach(function (b) { b.disabled = !casa || b.classList.contains('cheia'); b.onclick = function () { dueJoga(+b.dataset.casa); }; });
  $$('[data-op]', el).forEach(function (b) { b.onclick = function () { if (j.fase === 'perg') dueResponde(+b.dataset.op === dueVer(duePergunta(dueId(j, j.k))).certa, +b.dataset.op); }; });
  if ($('#duVer')) $('#duVer').onclick = function () { clearInterval(DUE.rel); $('#duRel').textContent = ''; $('#duResp').hidden = false; this.hidden = true; $('#duSN').hidden = false; };
  $$('[data-sn]', el).forEach(function (b) { b.onclick = function () { dueResponde(b.dataset.sn === '1', null); }; });
  if ($('#duSeg')) { $('#duSeg').onclick = function () { dueFaz(function (x, y) { if (dueSegue(x, y)) duePerg(x, y); else duePassa(x, y); }); }; $('#duSeg').focus({ preventScroll: true }); }
  if ($('#duOutra')) $('#duOutra').onclick = function () { dueNova(DUE.id, dueLerNomes(el), 1 - j.abre); dueDesenhar(); };
  if ($('#duRepete')) $('#duRepete').onclick = function () { dueFaz(function (x, y) { x.usadas = []; dueVez(x, y, true); }); };
  if (j.fase !== 'perg') dueEscala(el);
  if (d.ligar) d.ligar(el, j.b);
  if (j.fase === 'perg' && t.rel) dueRelogio(t.rel);
}
function duePergHtml(t, j) {
  var visto = j.fase !== 'perg', k = visto ? j.k - 1 : j.k, q = duePergunta(dueId(j, k));
  if (!q) return '<p>Esta pergunta já não existe. Carrega em «Trocar pergunta».</p>';
  return '<div class="du-vez"><b>Responde a equipa ' + esc(j.n[j.vez]) + '</b>' + (DUELOS[DUE.id].cada ? '<span class="du-ronda">Ronda ' + j.n1 + (DUELOS[DUE.id].rondas ? ' de ' + DUELOS[DUE.id].rondas : '') + '</span>' : '<span class="du-pts" aria-label="Pergunta ' + (k + 1) + ' de 3">' + [0, 1, 2].map(function (i) { return '<i class="' + (i < j.res.length ? (j.res[i] ? 's' : 'n') : i === k ? 'a' : '') + '">' + (i < j.res.length ? (j.res[i] ? '✓' : '✗') : i + 1) + '</i>'; }).join('') + '</span>') + (q.cultura ? '<span class="du-cult">Cultura geral</span>' : '') + '<span id="duRel" aria-hidden="true"></span></div>' + dueCorpoHtml(q, j, visto);
}
/* O enunciado, a imagem e as respostas. letras: respostas com A, B, C e D, como nos cartões. */
function dueCorpoHtml(q, j, visto, letras) {
  var v = dueVer(q), figs = q.mais && maisFiguras(q.mais), fig = q.tipo === 'grafico' ? graficoHTML(q.grafico) : imagemHTML(q.imagem);
  var ops = v.ops ? '<div class="opcs' + (visto ? ' rev' : '') + (v.fixa ? ' vf' : '') + (figs ? ' mm' : '') + '">' + j.ord.map(function (i, p) {
    var c = visto ? (i === v.certa ? ' certa' : i === j.sel ? ' sel errada' : '') : '';
    return '<button type="button" class="op' + c + '" data-op="' + i + '"' + (visto ? ' disabled' : '') + ' style="--c:' + CORES_OP[p % 6] + '"><span class="fm">' + (letras ? ladoLetra(p) : '<i style="clip-path:' + FORMAS[p % 6] + '"></i>') + '</span><span>' + esc(v.ops[i]) + (figs && visto ? '<small>' + maisTexto(q.mais[0], maisValor(q.mais[0], q.mais[i + 1])).replace(/milhões$/, 'milhões de') + (MAIS_MEDE[q.mais[0]].graus ? ', ' : ' ') + esc(MAIS_MEDE[q.mais[0]].u) + '</small>' : '') + '</span>' + (figs ? '<span class="du-mf" aria-hidden="true">' + figs[i] + '</span>' : '') + (c ? '<span class="marca2">' + (i === v.certa ? '✓' : '✗') + '</span>' : '') + '</button>';
  }).join('') + '</div>' : '<div class="du-aberta"><div class="resp" id="duResp"' + (visto ? '' : ' hidden') + '>' + esc(v.resp) + '</div>' + (visto ? '' : '<button class="btn t" id="duVer">Ver a resposta</button><div id="duSN" hidden><button class="btn r" data-sn="1">✓ Acertaram</button><button class="btn p" data-sn="0">✗ Falharam</button></div>') + '</div>';
  return '<h2 class="enun">' + esc(v.txt) + '</h2>' + (v.frase ? '<p class="du-frase">' + v.frase + '</p>' : '') +
    (fig ? '<div class="du-gq">' + fig + ops + '</div>' : ops) + (figs ? '<p class="du-fonte">Fonte: ' + esc(MAIS_MEDE[q.mais[0]].fonte) + '.</p>' : '');
}
/* O contorno de um país, sem deformar. */
function dueForma(c) { var f = maisForma(c); return '<figure class="img-q du-forma"><svg viewBox="' + [f.x, f.y, f.w, f.h].join(' ') + '" role="img" aria-label="Contorno de um país"><path d="' + f.d + '"/></svg></figure>'; }
function duePeHtml(t, j) {
  if (j.fase === 'perg') {
    var falta = dueRegra(DUE.id, t) - dueCertas(j);
    return '<div class="arr-pe"><p>Conversem. Depois, o porta-voz responde. ' + (DUELOS[DUE.id].cada ? (DUELOS[DUE.id].premio || 'Se acertarem, põem uma peça.') : falta === 1 ? 'Se acertarem esta, jogam!' : 'Faltam ' + falta + ' certas para jogar.') + '</p></div>';
  }
  var q = duePergunta(dueId(j, j.k - 1)) || {}, certo = j.res[j.res.length - 1], segue = dueSegue(t, j), ex = q.explicacao ? ' <span>' + esc(q.explicacao) + '</span>' : '';
  if (j.fase === 'casa') return '<div class="arr-pe"><p class="certo" role="status"><b>Certo! Equipa ' + esc(j.n[j.vez]) + ', ' + (DUELOS[DUE.id].onde || 'escolham onde pôr a peça.') + '</b>' + ex + '</p></div>';
  return '<div class="arr-pe"><p class="' + (certo ? 'certo' : 'errado') + '" role="status"><b>' + (certo ? 'Certo!' : 'Desta vez não.') + '</b>' + ex + '</p><button class="btn p" id="duSeg">' + (segue ? 'Pergunta seguinte →' : dueUltima(j) ? 'Ver o resultado →' : (dueSeguinte(j) === j.vez ? 'Nova ronda, começa: ' : 'Passa a vez: ') + esc(j.n[dueSeguinte(j)]) + ' →') + '</button></div>';
}
function dueFimHtml(d, j) {
  var v = j.f.v;
  return '<div class="du-fim' + (v == null ? '' : ' e' + v) + '">' + (v == null ? '<h2>Empate!</h2>' : d.peca(v) + '<h2>Ganhou a equipa ' + esc(j.n[v]) + '!</h2>') + '<p>' + esc(j.f.motivo) + '</p>' + (d.final ? d.final(j.b, j) : '') +
    '<div class="du-outra"><p>Quem joga agora? As perguntas não se repetem.</p><div class="du-eqs">' + dueNomes(d, j.n) + '</div><button class="btn p" id="duOutra">Nova partida →</button></div></div>';
}
function dueFaltaHtml() { return '<div class="du-fim"><h2>Acabaram as perguntas desta matéria</h2><p>Podes voltar a usar as que já saíram, ou acabar: ganha quem tem mais peças.</p><button class="btn p" id="duRepete">Usar outra vez as perguntas</button></div>'; }
/* O relógio só avisa: quem decide é o professor. */
function dueRelogio(s) {
  var f = Date.now() + s * 1000, el = $('#duRel');
  var ver = function () { var r = Math.max(0, Math.ceil((f - Date.now()) / 1000)); el.textContent = r ? Math.floor(r / 60) + ':' + ('0' + r % 60).slice(-2) : 'Respondam!'; el.className = r <= 10 ? 'pouco' : ''; if (!r) clearInterval(DUE.rel); };
  ver(); DUE.rel = setInterval(ver, 250);
}
document.addEventListener('fullscreenchange', function () { if ($('#duEcra')) $('#duEcra').textContent = document.fullscreenElement ? 'Sair do ecrã inteiro' : 'Ecrã inteiro'; });
