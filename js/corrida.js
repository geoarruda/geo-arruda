/* =====================================================================
   CORRIDA DE VIAJANTES (#arrastar/corrida), ideia e nome do Nuno (25/12/2026), a partir do cofre secreto.
   Todos os grupos partem da mesma cidade, mas cada um tem o seu destino, no mapa da Europa.
   Em cada pergunta respondem todos ao mesmo tempo, com os cartões A, B, C e D de «De que lado
   estás?». Uma resposta certa dá um algarismo; com quatro, o cofre abre e lá dentro há três
   bilhetes. O grupo escolhe um e viaja. Assim ninguém fica à espera e as perguntas são iguais
   para todos. Ganha quem chegar primeiro ao seu destino; se chegarem na mesma pergunta, quem
   tiver passado por mais países.
   Para não compensar copiar (preocupação do Nuno, 25/12/2026): o cartão fica virado para baixo e
   levantam todos no fim do «3, 2, 1»; e os destinos e os bilhetes são diferentes de grupo para grupo.
   O comboio e o autocarro poluem menos por pessoa do que o avião: dão logo um algarismo do cofre
   seguinte. Por isso o avião nem sempre compensa, e há o que conversar.

   A turma, a matéria, a cultura geral, o «Anular» e o «Guardar para a aula» são de js/duelo.js.
   O mapa é o da Conquista (js/conquista-mapa.js), com os mesmos países a cinzento.

   Simulação (a acertar 60 %): numa viagem, os seis destinos pedem o mesmo número de respostas
   certas (VG_VIAGENS) e, com seis grupos iguais, cada destino ganha entre 14 % e 19 % das vezes
   (o justo é 17 %). Ao mudar cidades, ligações ou destinos, simular outra vez.
   ===================================================================== */
/* id: [nome, país (código do mapa), país com artigo («capital …» se for a capital), x, y, uma frase].
   x e y são os do mapa (ETRS89-LAEA): x = (E − 2560000) / 4000, y = (5430000 − N) / 4000. */
var VG_CIDADES = {
  lis: ['Lisboa', 'PRT', 'capital de Portugal', 26, 871, 'É a capital mais ocidental da Europa continental.'],
  mad: ['Madrid', 'ESP', 'capital da Espanha', 150, 850, 'Fica quase no centro da Península Ibérica.'],
  bar: ['Barcelona', 'ESP', 'na Espanha', 276, 841, 'Tem um grande porto no mar Mediterrâneo.'],
  par: ['Paris', 'FRA', 'capital da França', 300, 635, 'É atravessada pelo rio Sena.'],
  lon: ['Londres', 'GBR', 'capital do Reino Unido', 265, 556, 'É atravessada pelo rio Tamisa.'],
  dub: ['Dublin', 'IRL', 'capital da Irlanda', 172, 487, 'Fica numa ilha do oceano Atlântico.'],
  bru: ['Bruxelas', 'BEL', 'capital da Bélgica', 341, 583, 'É lá que trabalham muitas instituições da União Europeia.'],
  ams: ['Amesterdão', 'NLD', 'capital dos Países Baixos', 353, 542, 'É conhecida pelos canais e pelas bicicletas.'],
  ber: ['Berlim', 'DEU', 'capital da Alemanha', 498, 539, 'É a cidade com mais habitantes da União Europeia.'],
  cop: ['Copenhaga', 'DNK', 'capital da Dinamarca', 481, 452, 'Uma ponte e um túnel ligam-na à Suécia.'],
  osl: ['Oslo', 'NOR', 'capital da Noruega', 451, 335, 'Fica no fundo de um fiorde.'],
  est: ['Estocolmo', 'SWE', 'capital da Suécia', 555, 345, 'O centro da cidade está espalhado por 14 ilhas.'],
  hel: ['Helsínquia', 'FIN', 'capital da Finlândia', 646, 306, 'No verão, quase não chega a ficar escuro à noite.'],
  tal: ['Tallinn', 'EST', 'capital da Estónia', 648, 326, 'É um porto do mar Báltico.'],
  var: ['Varsóvia', 'POL', 'capital da Polónia', 627, 534, 'É atravessada pelo rio Vístula.'],
  pra: ['Praga', 'CZE', 'capital da Chéquia', 519, 606, 'É conhecida pela Ponte Carlos, que é só para peões.'],
  vie: ['Viena', 'AUT', 'capital da Áustria', 558, 655, 'É atravessada pelo rio Danúbio.'],
  bud: ['Budapeste', 'HUN', 'capital da Hungria', 610, 670, 'O Danúbio separa as duas partes da cidade: Buda e Peste.'],
  buc: ['Bucareste', 'ROU', 'capital da Roménia', 759, 731, 'Fica numa planície, a norte do Danúbio.'],
  zur: ['Zurique', 'CHE', 'na Suíça', 413, 683, 'É a maior cidade da Suíça, mas a capital é Berna.'],
  mil: ['Milão', 'ITA', 'na Itália', 424, 737, 'Fica na planície do rio Pó, perto dos Alpes.'],
  rom: ['Roma', 'ITA', 'capital da Itália', 492, 835, 'Dentro dela fica o país mais pequeno do mundo: o Vaticano.'],
  ate: ['Atenas', 'GRC', 'capital da Grécia', 742, 916, 'Tem clima mediterrâneo: verões quentes e secos.'],
  rei: ['Reiquiavique', 'ISL', 'capital da Islândia', 65, 129, 'Fica numa ilha com muitos vulcões.']
};
/* Só ligações que existem (dezembro de 2026): T, comboio direto; A, autocarro; B, barco; V, avião.
   Entre Lisboa e Madrid não há comboio direto. Servem nos dois sentidos. */
var VG_LIGA = {
  T: 'mad-bar bar-par par-lon par-bru par-ams par-ber par-mil par-zur lon-bru lon-ams bru-ams bru-vie ams-ber ber-cop ber-var ber-pra cop-est osl-est var-vie pra-vie pra-bud vie-bud vie-zur vie-rom bud-buc zur-mil mil-rom',
  A: 'lis-mad',
  B: 'cop-osl est-hel est-tal hel-tal',
  V: 'lis-bar lis-par lis-lon lis-mil lis-dub mad-par mad-rom mad-lon bar-rom bar-zur par-cop par-pra lon-dub lon-osl lon-rei lon-cop dub-rei dub-ams dub-cop bru-cop ams-cop ams-osl ber-hel cop-rei osl-rei osl-hel est-var tal-var ber-est ams-hel zur-buc var-ate vie-ate bud-ate buc-ate buc-rom zur-cop mil-ate rom-ate rom-bud'
};
var VG_MEIO = { T: ['🚆', 'Comboio'], A: ['🚌', 'Autocarro'], B: ['⛴️', 'Barco'], V: ['✈️', 'Avião'] };
/* id: [de, seis destinos à mesma distância (em respostas certas), minutos] */
var VG_VIAGENS = {
  'lis-c': ['lis', 'zur bru ber osl rei ate', 20], 'lis-l': ['lis', 'vie var hel est bud buc', 30],
  'ate-c': ['ate', 'lis mad bru ber est tal', 20], 'rei-l': ['rei', 'bar mil pra vie var tal', 30]
};
var VG_COR = ['#C63A22', '#1F55A5', '#1B7A43', '#7A3E9D', '#8A5A00', '#0F6B6B'];
var VG_CODIGO = 4, VG_NIVEIS = [1, 2, 1, 2, 3];

function vgNome(c) { return VG_CIDADES[c][0]; }
function vgPais(c) { return VG_CIDADES[c][1]; }
/* Algarismos com que se começa o cofre seguinte. */
function vgBonus(m) { return m === 'T' || m === 'A' ? 1 : 0; }
/* [[cidade, meio], …] */
function vgVizinhos(c) {
  var l = [];
  Object.keys(VG_LIGA).forEach(function (m) { VG_LIGA[m].split(' ').forEach(function (x) { var a = x.split('-'); if (a[0] === c) l.push([a[1], m]); if (a[1] === c) l.push([a[0], m]); }); });
  return l;
}
/* Quantas respostas certas faltam, no mínimo, de cada cidade até ao destino, com o cofre vazio. */
function vgCusto(para) {
  var d = {}, ids = Object.keys(VG_CIDADES), mudou = true;
  ids.forEach(function (c) { d[c] = c === para ? 0 : 999; });
  while (mudou) {
    mudou = false;
    ids.forEach(function (c) { if (c !== para) vgVizinhos(c).forEach(function (v) { var x = VG_CODIGO + vgResto(d, v, para); if (x < d[c]) { d[c] = x; mudou = true; } }); });
  }
  return d;
}
function vgResto(d, v, para) { return v[0] === para ? 0 : d[v[0]] - vgBonus(v[1]); }
/* Um sorteio que dá sempre o mesmo para o mesmo grupo nesta partida: os bilhetes não mudam ao recarregar nem ao anular. */
function vgSorte(j, a, b) { var s = j.s + '/' + a + '/' + b, h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003; return h * 7919 % 10007; }
/* Três bilhetes para cidades onde o grupo ainda não esteve. Um deles é sempre dos que levam mais depressa ao destino do grupo. */
function vgBilhetes(j, g) {
  var d = vgCusto(g.para), todos = vgVizinhos(g.c), l = todos.filter(function (v) { return g.cam.every(function (p) { return p[0] !== v[0]; }); });
  if (!l.length) l = todos;
  l.sort(function (a, b) { return vgSorte(j, g.para + g.c, a[0]) - vgSorte(j, g.para + g.c, b[0]); });
  var bom = l.slice().sort(function (a, b) { return vgResto(d, a, g.para) - vgResto(d, b, g.para); })[0];
  var tres = [bom].concat(l.filter(function (v) { return v !== bom; }).slice(0, 2));
  return tres.sort(function (a, b) { return vgSorte(j, a[0], g.para + g.c) - vgSorte(j, b[0], g.para + g.c); });
}
function vgPaises(g) { return g.cam.map(function (p) { return vgPais(p[0]); }).filter(function (p, i, a) { return a.indexOf(p) === i; }).length; }
function vgGrupo(i) { return '<b class="vg-n" style="--g:' + VG_COR[i] + '">' + (i + 1) + '</b>'; }

/* ---------- Perguntas ---------- */
/* A ordem das respostas. Quando a resposta já é uma letra («Imagem B»), tem de ficar no cartão com a mesma letra;
   se não der (respostas C, D e E), devolve null e a pergunta não sai. */
function vgOrdem(v) {
  var o = v.ops.map(function (x, i) { return i; }), letra = function (i) { var m = /^(?:\S+ )?([A-Z])$/.exec(v.ops[i]); return m ? m[1] : 'Z'; };
  if (v.fixa || o.every(function (i) { return letra(i) === 'Z'; })) return v.fixa ? o : baralhar(o);
  o.sort(function (a, b) { return letra(a) < letra(b) ? -1 : letra(a) > letra(b) ? 1 : 0; });
  return o.every(function (i, k) { return letra(i) === 'Z' || letra(i) === 'ABCD'[k]; }) ? o : null;
}
function vgServe(q) { var v = dueServe(q) && dueVer(q); return !!v && !!v.ops && v.ops.length <= 4 && !!vgOrdem(v); }
/* Os destinos estão escritos ao lado do mapa: não podem sair perguntas sobre essas cidades ou esses países. */
function vgLivres(l, j) {
  var nao = [].concat.apply([], j.g.map(function (g) { return [vgNome(g.para), CONQ_MAPA.p[vgPais(g.para)].n]; }));
  return l.filter(function (q) { if (!vgServe(q)) return false; var v = dueVer(q), x = v.txt + ' ' + v.ops.join(' '); return !nao.some(function (n) { return x.indexOf(n) >= 0; }); });
}
/* A pergunta seguinte, igual para todos. A matéria é a base e a cultura geral aparece pelo meio, como nos outros jogos. */
function vgPergunta(t, j) {
  if (!j.mix || !j.mix.length) j.mix = dueMistura(t.usadas);
  var cult = j.mix.shift(), nv = VG_NIVEIS[j.n1 % VG_NIVEIS.length];
  var l = vgLivres(cult ? dueCultura(t.usadas) : dueLivres(t.c, t.usadas), j);
  /* Se a matéria se gastar toda, volta a servir a que já saiu há mais tempo. */
  if (!l.length) l = vgLivres(dueLivres(t.c, t.usadas.slice(-12)), j);
  if (!l.length) l = vgLivres(dueCultura(t.usadas), j);
  if (cult && Math.random() < .7) { var lig = l.filter(function (q) { return dueLigada(q, t.c); }); if (lig.length) l = lig; }
  j.n1++; vgPoe(t, j, vgDoNivel(l, nv, j.temas || []));
}
function vgDoNivel(l, nv, menos) {
  var perto = [nv, 2, 1, 3].map(function (n) { return l.filter(function (q) { return dueNivel(q) === n; }); }).filter(function (x) { return x.length; })[0];
  return dueSortear(perto, menos);
}
function vgPoe(t, j, q) {
  j.q = q.id; j.ord = vgOrdem(dueVer(q)); j.fase = 'perg'; j.ok = []; t.usadas.push(q.id);
  j.temas = (j.temas || []).concat(q.conteudo).slice(-2);
}
function vgSegue(t, j) {
  if (j.fila.length) { j.fase = 'bilhete'; return; }
  var ch = j.g.filter(function (g) { return g.c === g.para; });
  if (ch.length) vgFim(j, false); else vgPergunta(t, j);
}
/* A ordem de chegada. cedo: o professor acabou antes, ganha o grupo a quem faltam menos respostas certas para o seu destino. */
function vgFim(j, cedo) {
  var falta = function (g) { return g.c === g.para ? 0 : vgCusto(g.para)[g.c] - g.k.length; };
  var l = j.g.map(function (g, i) { return { i: i, f: falta(g), p: vgPaises(g) }; }).sort(function (a, b) { return a.f - b.f || b.p - a.p || a.i - b.i; });
  var v = l.filter(function (x) { return x.f === l[0].f && x.p === l[0].p; }), igual = l.filter(function (x) { return x.f === l[0].f; }).length;
  j.f = { l: l, v: v.map(function (x) { return x.i; }), m: cedo && l[0].f ? 'Era o grupo mais perto do seu destino: ' + (l[0].f === 1 ? 'faltava 1 resposta certa.' : 'faltavam ' + l[0].f + ' respostas certas.') : igual > 1 && v.length < igual ? 'Chegaram ao mesmo tempo, mas este grupo passou por mais países.' : 'O primeiro a chegar ao seu destino: ' + vgNome(j.g[l[0].i].para) + '.' };
  if (v.length > 1) j.f.m = cedo && l[0].f ? 'Faltavam as mesmas respostas certas a cada um.' : 'Chegaram ao mesmo tempo e passaram pelo mesmo número de países.';
  j.fase = 'fim';
}

/* ---------- Mapa ---------- */
/* O caminho de cada grupo tem a sua curva, para não ficarem uns por cima dos outros. */
function vgArco(a, b, i) {
  var p = VG_CIDADES[a], q = VG_CIDADES[b], k = .08 + i * .05, dx = q[3] - p[3], dy = q[4] - p[4];
  return 'M' + p[3] + ',' + p[4] + 'Q' + ((p[3] + q[3]) / 2 + dy * k).toFixed(1) + ',' + ((p[4] + q[4]) / 2 - dx * k).toFixed(1) + ' ' + q[3] + ',' + q[4];
}
function vgLimite(v, a, b) { return Math.max(a, Math.min(b, v)); }
/* Um número por bilhete, no sítio da cidade; se duas forem perto, afastam-se. */
function vgSitios(l) {
  var s = l.map(function (b) { return [VG_CIDADES[b[0]][3], VG_CIDADES[b[0]][4]]; });
  for (var n = 0; n < 60; n++) s.forEach(function (a, i) { s.forEach(function (b, k) {
    if (k <= i) return;
    var dx = b[0] - a[0], dy = b[1] - a[1], r = Math.hypot(dx, dy) || 1, f = 68 - r; if (f <= 0) return;
    a[0] -= dx / r * f / 2; a[1] -= dy / r * f / 2; b[0] += dx / r * f / 2; b[1] += dy / r * f / 2;
  }); });
  return s.map(function (p) { return [vgLimite(p[0], 32, 968), vgLimite(p[1], 32, 993)]; });
}
/* so: só este grupo (índice); bil: os bilhetes à escolha */
function vgMapa(j, so, bil) {
  var M = CONQ_MAPA, W = M.W, H = M.H, grande = so != null || j.fase === 'fim' || j.fase === 'destinos', r = grande ? 22 : 34, num = '', sob = '';
  var alvo = so == null ? '' : vgPais(j.g[so].para), l = j.g.map(function (g, i) { return i; }).filter(function (i) { return so == null || i === so; });
  var nome = function (c, cls) {
    var x = VG_CIDADES[c], fs = grande ? 30 : 46, dir = x[3] < 620;
    return '<text class="vg-nome ' + cls + '" x="' + (x[3] + (dir ? 1 : -1) * (grande ? 18 : 24)) + '" y="' + (x[4] + fs * .35) + '" font-size="' + fs + '" text-anchor="' + (dir ? 'start' : 'end') + '">' + esc(vgNome(c)) + '</text>';
  };
  var linhas = l.map(function (i) { return j.g[i].cam.slice(1).map(function (p, k) { var ult = j.fase === 'chegou' && k === j.g[i].cam.length - 2; return '<path class="vg-cam' + (ult ? ' novo' : '') + '" pathLength="1" style="stroke:' + VG_COR[i] + '" d="' + vgArco(j.g[i].cam[k][0], p[0], i) + '"/>'; }).join(''); }).join('');
  /* Os grupos que estão na mesma cidade ficam lado a lado, por cima dela. */
  var casa = {}; l.forEach(function (i) { (casa[j.g[i].c] = casa[j.g[i].c] || []).push(i); });
  var pinos = Object.keys(casa).map(function (c) {
    var x = VG_CIDADES[c], q = casa[c], cols = Math.min(3, q.length), larg = cols * r * 2.1, lin = Math.ceil(q.length / 3), alt = lin * r * 2.1;
    var x0 = vgLimite(x[3] - larg / 2, 4, W - larg - 4), y0 = x[4] - alt - 12; if (y0 < 4) y0 = x[4] + 14;
    return q.map(function (i, k) { return '<g class="vg-pino" transform="translate(' + (x0 + (k % 3 + .5) * r * 2.1).toFixed(1) + ' ' + (y0 + (Math.floor(k / 3) + .5) * r * 2.1).toFixed(1) + ')"><circle r="' + r + '" style="fill:' + VG_COR[i] + '"/><text y="' + r * .38 + '" font-size="' + r * 1.15 + '">' + (i + 1) + '</text></g>'; }).join('');
  }).join('');
  if (bil) vgSitios(bil).forEach(function (s, k) {
    var c = VG_CIDADES[bil[k][0]];
    sob += '<path class="vg-poss" d="' + vgArco(j.g[so].c, bil[k][0], 1) + '"/>' + (Math.hypot(s[0] - c[3], s[1] - c[4]) > 6 ? '<path class="cq-l" d="M' + c[3] + ',' + c[4] + 'L' + s + '"/>' : '');
    num += '<button type="button" data-bil="' + k + '" style="left:' + s[0] / W * 100 + '%;top:' + s[1] / H * 100 + '%" aria-label="Bilhete ' + (k + 1) + ', ' + esc(vgNome(bil[k][0])) + '">' + (k + 1) + '</button>';
  });
  var veic = j.fase === 'chegou' ? '<text class="vg-veic" font-size="54" text-anchor="middle" dy="18">' + VG_MEIO[j.g[so].cam[j.g[so].cam.length - 1][1]][0] + '</text>' : '';
  /* O destino pode ser um dos bilhetes: aí já tem o número. */
  var tapa = function (i) { return bil && bil.some(function (b) { return b[0] === j.g[i].para; }); };
  var bandeiras = l.map(function (i) { var c = VG_CIDADES[j.g[i].para]; return '<g class="vg-meta" transform="translate(' + c[3] + ' ' + c[4] + ') scale(' + (grande ? 1.1 : 1.6) + ')"><path d="M0 0V-44"/><path class="p" style="fill:' + VG_COR[i] + '" d="M0-44H34V-20H0Z"/><text x="17" y="-25">' + (i + 1) + '</text></g>' + (so == null || tapa(i) ? '' : nome(j.g[i].para, 'fim')); }).join('');
  return '<div class="cq"><div class="cq-g"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Mapa da Europa com a viagem dos grupos"><path class="cq-o" d="' + M.outros + '"/>' +
    DUELOS.conquista.fora.map(function (x) { return '<text class="cq-f" x="' + x[0] + '" y="' + x[1] + '"' + (x[3] ? ' style="font-size:' + x[3] + 'px"' : '') + '>' + x[2] + '</text>'; }).join('') +
    '<g class="cq-t">' + Object.keys(M.p).map(function (p) { return '<path d="' + M.p[p].d + '"' + (p === alvo ? ' class="vg-alvo"' : '') + '/>'; }).join('') + '</g>' +
    Object.keys(VG_CIDADES).map(function (c) { return '<circle class="vg-pt" cx="' + VG_CIDADES[c][3] + '" cy="' + VG_CIDADES[c][4] + '" r="' + (grande ? 5 : 7) + '"/>'; }).join('') + linhas + sob +
    bandeiras + pinos + veic + '</svg>' + num + '</div><small>Os países a cinzento não entram neste jogo. Mapa: Natural Earth, adaptado.</small></div>';
}

/* ---------- Ecrãs ---------- */
function vgAlg(g) { var h = ''; for (var i = 0; i < VG_CODIGO; i++) h += '<i class="' + (i < g.k.length ? 'on' : '') + '">' + (i < g.k.length ? g.k[i] : '') + '</i>'; return '<span class="vg-alg" aria-label="' + g.k.length + ' de ' + VG_CODIGO + ' algarismos">' + h + '</span>'; }
function vgPlacar(j) { return '<div class="vg-placar">' + j.g.map(function (g, i) { return '<div>' + vgGrupo(i) + vgAlg(g) + '<span>' + esc(vgNome(g.c)) + ' <em aria-label="com destino a">→</em> ' + esc(vgNome(g.para)) + '</span></div>'; }).join('') + '</div>'; }
function vgCofre(g) {
  return '<div class="vg-cofre" aria-hidden="true"><div class="cf-cofre">' + '<div class="cf-dentro">🎟️</div><div class="cf-porta"><div class="cf-visor">' + g.k.map(function (a) { return '<span class="on">' + a + '</span>'; }).join('') + '</div></div></div></div>';
}
function vgRota(g) { return g.cam.map(function (p, i) { return (i ? '<span aria-label="' + VG_MEIO[p[1]][1] + '">' + VG_MEIO[p[1]][0] + '</span> ' : '') + esc(vgNome(p[0])); }).join(' '); }

function vgTopo(j, t) { return '<div class="du-vez"><b>' + t + '</b><span class="du-ronda">Pergunta ' + j.n1 + '</span>'; }
function vgEsquerda(t, j) {
  var i = j.fila[0], g = j.g[i], q;
  if (j.fase === 'destinos') return '<div class="vg-dest"><h2>Partem todos de ' + esc(vgNome(j.de)) + '. Cada grupo tem o seu destino.</h2><ol>' + j.g.map(function (x, k) { var c = VG_CIDADES[x.para]; return '<li>' + vgGrupo(k) + '<div><b>' + esc(c[0]) + '</b><small>' + esc(c[2]) + '</small></div></li>'; }).join('') + '</ol></div>';
  if (j.fase === 'perg' || j.fase === 'ver') {
    q = duePergunta(j.q);
    return vgTopo(j, 'Respondem todos') + (q && q.cultura ? '<span class="du-cult">Cultura geral</span>' : '') + '<span id="duRel" aria-hidden="true"></span></div>' +
      (q ? dueCorpoHtml(q, { ord: j.ord, sel: null }, j.fase === 'ver', true) : '<p>Esta pergunta já não existe. Carrega em «Trocar pergunta».</p>');
  }
  if (j.fase === 'bilhete') {
    return '<div class="vg-abriu">' + vgCofre(g) + '<h2>' + vgGrupo(i) + ' Grupo ' + (i + 1) + ' abriu o cofre!</h2></div><p class="vg-pede">Estão em <b>' + esc(vgNome(g.c)) + '</b>. Que bilhete vos leva mais depressa a <b>' + esc(vgNome(g.para)) + '</b>?</p>' +
      '<div class="vg-bils">' + vgBilhetes(j, g).map(function (b, k) {
        return '<button type="button" class="vg-bil" data-bil="' + k + '"><b class="vg-k">' + (k + 1) + '</b><span class="vg-ic" aria-hidden="true">' + VG_MEIO[b[1]][0] + '</span><span><small>' + VG_MEIO[b[1]][1] + ' para</small><b>' + esc(vgNome(b[0])) + '</b></span>' + (vgBonus(b[1]) && b[0] !== g.para ? '<em>+1 algarismo</em>' : '') + '</button>';
      }).join('') + '</div>';
  }
  if (j.fase === 'chegou') {
    var c = VG_CIDADES[g.c], ult = g.cam[g.cam.length - 1], meta = g.c === g.para;
    return '<div class="vg-chegou"><h2>' + vgGrupo(i) + ' Grupo ' + (i + 1) + (meta ? ': chegaram!' : ': boa viagem!') + '</h2><p class="vg-cid">' + VG_MEIO[ult[1]][0] + ' ' + esc(c[0]) + '</p><p>' + esc(c[2].charAt(0).toUpperCase() + c[2].slice(1)) + '. ' + esc(c[5]) + '</p>' +
      (vgBonus(ult[1]) && !meta ? '<p class="vg-bonus">' + (ult[1] === 'T' ? 'O comboio' : 'O autocarro') + ' polui menos do que o avião: já têm 1 algarismo do cofre seguinte.</p>' : '') + '</div>';
  }
  return vgFimHtml(j);
}
function vgPe(t, j) {
  if (j.fase === 'destinos') return '<div class="arr-pe"><p>Os destinos estão todos à mesma distância, em respostas certas. Os bilhetes também são diferentes.</p><button class="btn p" id="vgVai">Primeira pergunta →</button></div>';
  if (j.fase === 'perg') return '<div class="arr-pe"><p id="vgDiz">Conversem em voz baixa. Ponham o cartão na mesa, <b>virado para baixo</b>.</p><button class="btn p" id="vgVer">3, 2, 1… levantar!</button></div>';
  if (j.fase === 'ver') {
    var q = duePergunta(j.q) || {};
    return '<div class="arr-pe vg-marca">' + (q.explicacao ? '<p class="vg-ex">' + esc(q.explicacao) + '</p>' : '') + '<div class="vg-quem" role="group" aria-label="Grupos que acertaram"><span>Quem acertou?</span>' + j.g.map(function (g, i) { return '<button type="button" data-gr="' + i + '" aria-pressed="false" aria-label="Grupo ' + (i + 1) + '" style="--g:' + VG_COR[i] + '">' + (i + 1) + '</button>'; }).join('') + '<button type="button" class="btn s o" id="vgTodos">Todos</button></div><button class="btn p" id="vgSeg">Ninguém acertou →</button></div>';
  }
  if (j.fase === 'bilhete') return '<div class="arr-pe"><p>Decidam em grupo e digam o número do bilhete. O comboio e o autocarro dão 1 algarismo do cofre seguinte.</p></div>';
  if (j.fase === 'chegou') return '<div class="arr-pe"><button class="btn p" id="vgSeg">' + (j.fila.length > 1 ? 'Grupo ' + (j.fila[1] + 1) + ' abre o cofre →' : j.g.some(function (g) { return g.c === g.para; }) ? 'Ver o resultado →' : 'Pergunta seguinte →') + '</button></div>';
  return '';
}
function vgFimHtml(j) {
  var f = j.f, v = f.v;
  return '<div class="vg-fim"><h2>' + (v.length > 1 ? v.map(vgGrupo).join(' ') + ' Empate!' : vgGrupo(v[0]) + ' Ganhou o grupo ' + (v[0] + 1) + '!') + '</h2><p>' + esc(f.m) + '</p><ol class="vg-rotas">' + f.l.map(function (x) {
    var g = j.g[x.i]; return '<li>' + vgGrupo(x.i) + '<div><p>' + vgRota(g) + '</p><small>' + x.p + (x.p === 1 ? ' país' : ' países') + ' · ' + (g.c === g.para ? 'chegou ao destino' : 'ia para ' + esc(vgNome(g.para))) + '</small></div></li>';
  }).join('') + '</ol><div class="vg-outra"><span>Outra viagem:</span>' + Object.keys(VG_VIAGENS).map(function (k) { return '<button type="button" class="btn o" data-outra="' + k + '">' + esc(vgTitulo(k)) + '</button>'; }).join('') + '</div></div>';
}
function vgTitulo(k) { return 'De ' + vgNome(VG_VIAGENS[k][0]) + (k.slice(-1) === 'c' ? ', curta' : ', comprida'); }

/* ---------- Registo em js/duelo.js ---------- */
DUELOS.corrida = {
  t: 'Corrida de viajantes', ic: '🎟️', cada: 1, todos: 1, quer: 18,
  d: 'Todos os grupos ao mesmo tempo. Quatro respostas certas abrem um cofre com bilhetes de avião, comboio ou barco. Cada grupo escolhe o seu caminho pela Europa e ganha quem chegar primeiro ao seu destino. Dura entre 20 e 30 minutos.',
  intro: 'Todos os grupos respondem à mesma pergunta, com os cartões A, B, C e D. Quatro respostas certas abrem um cofre com bilhetes, e o grupo escolhe para onde vai. Cada grupo tem o seu destino e ganha quem chegar primeiro ao seu.',
  /* As escolhas desta turma: a viagem e o número de grupos. */
  conf: function (t) { var x = t.vg || {}; return { v: VG_VIAGENS[x.v] ? x.v : 'lis-l', n: vgLimite(x.n || ladoN(), 2, 6) }; },
  mais: function (t) { return this.conf(t); },
  usaMais: function (t, x) { t.vg = { v: x.v, n: x.n }; },
  resumo: function (x) { return vgTitulo(this.conf({ vg: x }).v) + ', ' + x.n + ' grupos'; },
  serve: vgServe,
  chega: function (t) { return dueLivres(t.c, t.usadas).filter(vgServe).length >= 6; },
  como: function (r, prep) {
    var v = VG_VIAGENS[this.conf(prep && prep.mais ? { vg: prep.mais } : dueTurma()).v];
    return [
      ['💬', 'Todos respondem à mesma pergunta.', 'Ponham o cartão na mesa, virado para baixo. Depois do «3, 2, 1», levantam todos ao mesmo tempo. Quem se atrasar ou trocar não conta.'],
      ['🔐', 'Uma certa dá um algarismo.', 'Com quatro algarismos, o cofre abre.'],
      ['🎟️', 'No cofre há três bilhetes. Escolham um.', 'De comboio ou de autocarro polui-se menos: ganham logo 1 algarismo do cofre seguinte.'],
      ['🏁', 'Ganha quem chegar primeiro ao seu destino.', 'Partem todos de ' + vgNome(v[0]) + ', mas cada grupo vai para uma cidade diferente.']
    ];
  },
  meio: function (t) {
    var x = this.conf(t);
    return '<h2 class="imp-g">3. Que viagem, e quantos grupos?</h2><div class="du-ops" role="radiogroup" aria-label="Viagem">' + Object.keys(VG_VIAGENS).map(function (k) { return '<label><input type="radio" name="vg-v" value="' + k + '"' + (x.v === k ? ' checked' : '') + '><span><b>' + esc(vgTitulo(k)) + '</b><small>Cerca de ' + VG_VIAGENS[k][2] + ' minutos</small></span></label>'; }).join('') + '</div>' +
      '<div class="du-turmas" role="group" aria-label="Número de grupos">' + [2, 3, 4, 5, 6].map(function (n) { return '<button type="button" class="chip' + (n === x.n ? ' on' : '') + '" aria-pressed="' + (n === x.n) + '" data-vn="' + n + '">' + n + ' grupos</button>'; }).join('') + '</div>' +
      '<p class="imp-intro">Cada grupo precisa dos cartões A, B, C e D. São os mesmos do debate «De que lado estás?». <a href="#arrastar/lado/cartoes">Imprimir os cartões</a></p>';
  },
  meioLigar: function (app, outra) {
    var T = this, muda = function (k, v) { dueMuda(function (t) { t.vg = T.conf(t); t.vg[k] = v; }); };
    $$('[name="vg-v"]', app).forEach(function (r) { r.onchange = function () { muda('v', r.value); }; });
    $$('[data-vn]', app).forEach(function (b) { b.onclick = function () { muda('n', +b.dataset.vn); outra(); }; });
  },
  nova: function (t) {
    var x = this.conf(t), v = VG_VIAGENS[x.v], dest = baralhar(v[1].split(' ')), j = { v: x.v, de: v[0], fase: 'destinos', s: Math.floor(Math.random() * 1e6), g: [], n1: 0, fila: [], res: [], b: {}, vez: 0 };
    for (var i = 0; i < x.n; i++) j.g.push({ c: v[0], para: dest[i], k: [], cam: [[v[0], '']] });
    return j;
  },
  troca: function () {
    var t = dueTurma(), j = t.j.corrida, a = duePergunta(j.q) || {}, l = vgLivres(a.cultura ? dueCultura(t.usadas) : dueLivres(t.c, t.usadas), j);
    if (!l.length) { toast('Não há outra pergunta.'); return; }
    dueFaz(function (t2, j2) { vgPoe(t2, j2, vgDoNivel(l, dueNivel(a), [])); });
  },
  acaba: function () { dueFaz(function (t, j) { vgFim(j, true); }); },
  desenhar: function (el, t, j) {
    /* Uma partida aberta antes de cada grupo ter o seu destino: começa outra. */
    if (!j.g[0].para) { dueNova('corrida'); return dueDesenhar(); }
    var g = j.g[j.fila[0]], um = j.fase === 'bilhete' || j.fase === 'chegou', bil = j.fase === 'bilhete' ? vgBilhetes(j, g) : null;
    el.className = 'arr du vg f-' + j.fase;
    el.innerHTML = dueBarraJogo(j) + '<div class="du-corpo"><section class="du-esq">' + vgEsquerda(t, j) + '</section><aside class="du-dir">' + (um || j.fase === 'fim' || j.fase === 'destinos' ? '' : vgPlacar(j)) + '<div class="du-tab">' + vgMapa(j, um ? j.fila[0] : null, bil) + '</div></aside></div>' + vgPe(t, j);
    dueBarraLigar(el); dueBotoes();
    if (j.fase === 'perg') {
      $$('[data-op]', el).forEach(function (b) { b.disabled = true; });
      $('#vgVer').onclick = function () { vgConta(el); };
      if (t.rel) dueRelogio(t.rel);
    }
    if (j.fase === 'destinos') { $('#vgVai').onclick = function () { dueFaz(function (x, y) { y.ult = 1; vgPergunta(x, y); }); }; $('#vgVai').focus({ preventScroll: true }); }
    if (j.fase === 'ver') vgLigarMarcas(el);
    if (bil) {
      $$('[data-bil]', el).forEach(function (b) { b.onclick = function () { vgViaja(bil[+b.dataset.bil]); }; });
      setTimeout(function () { var c = $('.cf-cofre', el); if (c) c.classList.add('aberto'); }, 500);
    }
    if (j.fase === 'chegou') {
      vgAnima(el);
      $('#vgSeg').onclick = function () { dueFaz(function (x, y) { y.fila.shift(); vgSegue(x, y); }); };
      $('#vgSeg').focus({ preventScroll: true });
    }
    $$('[data-outra]', el).forEach(function (b) { b.onclick = function () { dueMuda(function (x) { x.vg = { v: b.dataset.outra, n: j.g.length }; }); dueNova('corrida'); dueDesenhar(); }; });
  }
};
/* «3, 2, 1» em grande, por cima de tudo: os cartões sobem todos ao mesmo tempo. Só depois se pode ver a resposta. */
function vgConta(el) {
  clearInterval(DUE.rel); $('#duRel').textContent = ''; $('#vgVer').disabled = true;
  var c = document.createElement('div'), n = 3; c.className = 'vg-conta'; c.setAttribute('role', 'status'); el.appendChild(c);
  var passo = function () {
    if (!c.isConnected) return;
    if (n) { c.innerHTML = '<b>' + n + '</b>'; n--; return setTimeout(passo, 800); }
    c.innerHTML = '<b class="ja">Levantar!</b>';
    setTimeout(function () {
      if (!c.isConnected) return;
      c.remove(); $('#vgDiz').innerHTML = '<b>Cartões no ar!</b> Agora já ninguém troca.';
      var b = $('#vgVer'); b.disabled = false; b.textContent = 'Ver a resposta'; b.focus({ preventScroll: true });
      b.onclick = function () { dueFaz(function (x, y) { y.fase = 'ver'; }); };
    }, 900);
  };
  passo();
}
function vgViaja(b) {
  dueFaz(function (t, j) {
    var g = j.g[j.fila[0]];
    g.c = b[0]; g.cam.push(b); g.k = vgBonus(b[1]) && b[0] !== g.para ? [1 + Math.floor(Math.random() * 9)] : []; j.fase = 'chegou';
  });
}
/* O professor carrega nos grupos que levantaram o cartão certo. */
function vgLigarMarcas(el) {
  var bs = $$('[data-gr]', el), seg = $('#vgSeg'), certos = function () { return bs.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).map(function (b) { return +b.dataset.gr; }); };
  var ver = function () { var n = certos().length; seg.textContent = !n ? 'Ninguém acertou →' : n === 1 ? 'Continuar: 1 grupo certo →' : 'Continuar: ' + n + ' grupos certos →'; };
  dueEscala(el);
  bs.forEach(function (b) { b.onclick = function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); ver(); }; });
  $('#vgTodos').onclick = function () { bs.forEach(function (b) { b.setAttribute('aria-pressed', 'true'); }); ver(); };
  seg.onclick = function () {
    var ok = certos();
    dueFaz(function (t, j) {
      ok.forEach(function (i) { j.g[i].k.push(1 + Math.floor(Math.random() * 9)); });
      j.fila = ok.filter(function (i) { return j.g[i].k.length >= VG_CODIGO; }); vgSegue(t, j);
    });
  };
}
/* O avião, o comboio ou o barco anda pela linha até à cidade nova. */
function vgAnima(el) {
  var p = $('.vg-cam.novo', el), v = $('.vg-veic', el); if (!p || !v) return;
  var t0 = null, dura = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 1500, c = p.getTotalLength();
  /* Sem isto, o pino já estava no destino antes de o avião chegar. */
  el.classList.add('voa');
  var anda = function (t) {
    if (!v.isConnected) return;
    t0 = t0 || t; var k = Math.min(1, (t - t0) / dura), e = k < .5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k), q = p.getPointAtLength(c * e);
    v.setAttribute('x', q.x); v.setAttribute('y', q.y); p.style.strokeDashoffset = 1 - e;
    if (k < 1) return requestAnimationFrame(anda);
    v.remove(); p.classList.remove('novo'); el.classList.remove('voa');
  };
  requestAnimationFrame(anda);
}
