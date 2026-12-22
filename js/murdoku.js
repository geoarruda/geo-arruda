/* =====================================================================
   MURDOKU: casos de dedução para imprimir (A4, preto e branco), 8.º ano.
   Uma pessoa por linha e por coluna; o culpado é o único suspeito que ficou
   na mesma zona que a vítima.
   Cada caso foi verificado por programa: tem uma só solução. Mudar uma zona,
   um objeto ou uma pista pode estragar o caso: verificar sempre outra vez.
   sol: solução (pos: [linha, coluna] a partir de 0), mostrada no botão "Soluções" da página Fichas de aula.
   zonas: uma letra por quadrado, linha a linha. objetos: [linha, coluna] a partir de 0.
   ===================================================================== */
var MURDOKU = [
  { id: 'populacao',
    sol: { culpado: 'Pintor', pos: { G: [3, 0], P: [1, 2], J: [0, 3], D: [2, 1] },
      passos: ['Guarda: sala da natalidade, ao lado da vitrina (A3). Só pode ser o A4.', 'Pintor: sala da imigração, ao lado do globo (D2). Só pode ser o C2.', 'Jornalista: sala da mortalidade (linha 1), mais a este do que o Guarda. O B1 tem o banco e a coluna C já tem o Pintor. D1.', 'Diretora: sobram a linha 3 e a coluna B. B3, na sala da imigração, com o Pintor.'],
      resp: ['É a saída de pessoas do seu país para viver noutro país.', '90 000 − 70 000 = 20 000. O crescimento natural é positivo: + 20 000 habitantes.'] },
    p: '1.º período', tema: 'População', nivel: 'Fácil', t: 'O caderno desaparecido', n: 4,
    historia: 'A Diretora do Museu da População tinha um caderno com os dados do país. O caderno desapareceu! Quem o tirou estava na mesma sala que ela.',
    zonas: ['MMMM', 'IIII', 'NIEE', 'NNEE'], nomes: { M: 'MORTALIDADE', I: 'IMIGRAÇÃO', N: 'NATALIDADE', E: 'EMIGRAÇÃO' }, z: 'sala',
    objetos: { Vitrina: [2, 0], Globo: [1, 3], Banco: [0, 1] },
    vitima: 'Diretora',
    pistas: [
      ['Guarda', 'Estava na sala que mostra quantos bebés nascem num ano. Estava ao lado da vitrina.'],
      ['Pintor', 'Estava na sala sobre as pessoas que entram num país para lá viver. Estava ao lado do globo.'],
      ['Jornalista', 'Estava na sala que mostra quantas pessoas morrem num ano. Estava mais a este do que o Guarda.']],
    perguntas: [
      ['A sala da emigração ficou vazia. O que é a emigração?', 2],
      ['Num ano, num país, nasceram 90 000 bebés e morreram 70 000 pessoas. Calcula o crescimento natural (crescimento natural = natalidade − mortalidade).', 2]],
    fonte: 'Os números da pergunta 3.2 são inventados.' },
  { id: 'distribuicao',
    sol: { culpado: 'Fotógrafa', pos: { F: [1, 2], P: [3, 0], C: [2, 3], G: [0, 1] },
      passos: ['Fotógrafa: litoral, linha 2. O D2 tem o barco. C2.', 'Piloto: montanha, ao lado da tenda (A3): A2 ou A4. A linha 2 já tem a Fotógrafa. A4.', 'Cozinheiro: montanha ou deserto, mais a norte do que o Piloto. As colunas A e C e a linha 2 já estão ocupadas. D3, no deserto.', 'Guia: sobram a linha 1 e a coluna B. B1, no litoral, com a Fotógrafa.'],
      resp: ['Montanha e deserto.', 'Porque quase não chove e há pouca água, o que dificulta a agricultura. Aceitar também: temperaturas extremas, solos pobres.'] },
    p: '1.º período', tema: 'Distribuição da população', nivel: 'Médio', t: 'O mapa roubado', n: 4,
    historia: 'Um grupo viajou por uma ilha inventada. De repente, o Guia ficou sem o seu mapa! Quem o roubou estava na mesma zona que ele.',
    zonas: ['MLLL', 'MPLL', 'MPDD', 'MPDD'], nomes: { M: 'MONTANHA', L: 'LITORAL', P: 'PLANÍCIE', D: 'DESERTO' }, z: 'zona',
    objetos: { Barco: [1, 3], Tenda: [2, 0], Cato: [3, 2] },
    vitima: 'Guia',
    pistas: [
      ['Piloto', 'Estava na área repulsiva que é alta, fria e muito inclinada. Estava ao lado da tenda.'],
      ['Cozinheiro', 'Estava numa área repulsiva (atenção: há duas). Estava mais a norte do que o Piloto.'],
      ['Fotógrafa', 'Estava na área atrativa junto ao mar, onde vive a maior parte da população portuguesa. Estava na linha 2.']],
    perguntas: [
      ['Escreve o nome das duas áreas repulsivas deste tabuleiro.', 1],
      ['Porque é que vive pouca gente no deserto?', 2]] },
  { id: 'funcoes',
    sol: { culpado: 'Carteiro', pos: { C: [1, 0], M: [3, 2], T: [2, 3], A: [0, 1] },
      passos: ['Carteiro: zona comercial, ao lado do quiosque (A3). Só pode ser o A2.', 'Médica: zona de lazer, ao lado da árvore (B4): A4 ou C4. A coluna A já tem o Carteiro. C4.', 'Taxista: zona industrial, mais a este do que a Médica: coluna D. A linha 4 já tem a Médica. D3.', 'Arquiteta: sobram a linha 1 e a coluna B. B1, na zona comercial, com o Carteiro.'],
      resp: ['Serve para as pessoas viverem: é onde ficam as casas e os prédios de habitação.', 'Resposta aberta. Exemplos: comercial, a Baixa ou um centro comercial; lazer, um jardim ou o Parque Florestal de Monsanto.'] },
    p: '2.º período', tema: 'Funções urbanas', nivel: 'Médio', t: 'A planta que sumiu', n: 4,
    historia: 'A Arquiteta desenhou a planta funcional de uma cidade. A planta sumiu! Quem a levou estava na mesma zona que ela.',
    zonas: ['CCRR', 'CCIR', 'CIII', 'LLLI'], nomes: { C: 'COMERCIAL', R: 'RESIDENCIAL', I: 'INDUSTRIAL', L: 'LAZER' }, z: 'zona',
    objetos: { Carro: [1, 3], Quiosque: [2, 0], 'Árvore': [3, 1] },
    vitima: 'Arquiteta',
    pistas: [
      ['Médica', 'Estava na zona onde as pessoas passeiam, brincam e descansam. Estava ao lado da árvore.'],
      ['Taxista', 'Estava na zona das fábricas e dos armazéns. Estava mais a este do que a Médica.'],
      ['Carteiro', 'Estava na zona onde há muitas lojas. Estava ao lado do quiosque.']],
    perguntas: [
      ['Ninguém estava na zona residencial. Para que serve essa zona da cidade?', 2],
      ['No teu bairro ou em Lisboa, dá um exemplo de um sítio com função comercial e de um sítio com função de lazer.', 2]] },
  { id: 'cidade',
    sol: { culpado: 'Professora', pos: { M: [1, 0], E: [3, 1], P: [0, 4], B: [4, 2], V: [2, 3] },
      passos: ['Motorista: Aldeia (espaço rural), coluna A. O A1 tem o trator. A2.', 'Eletricista: Amadora (subúrbio), ao lado do comboio (B5): A5 ou B4. A coluna A já tem o Motorista. B4.', 'Professora: Baixa (planta ortogonal), mais a norte do que o Motorista: linha 1. E1.', 'Bombeiro: Alfama (planta irregular), mais a este do que o Eletricista. A linha 4 e a coluna E já estão ocupadas e o D5 tem o elétrico. C5.', 'Vereadora: sobram a linha 3 e a coluna D. D3, na Baixa, com a Professora.'],
      resp: ['Movimento pendular.', 'Resposta aberta. Exemplos: trânsito, com mais transportes públicos; lixo na rua, com mais ecopontos e recolha; falta de espaços verdes, com um novo jardim. A solução deve corresponder ao problema.'] },
    p: '2.º período', tema: 'Rural, urbano e subúrbios', nivel: 'Desafio', t: 'A mala da Vereadora', n: 5,
    historia: 'A Vereadora trabalha na Câmara Municipal. Levava numa mala as ideias para melhorar os transportes. A mala desapareceu! Quem a levou estava na mesma zona que ela.',
    zonas: ['RRRRB', 'RRBBB', 'SBBBB', 'SSAAA', 'SSAAA'], nomes: { R: 'ALDEIA', B: 'BAIXA', S: 'AMADORA', A: 'ALFAMA' }, z: 'zona',
    objetos: { Trator: [0, 0], 'Estátua': [1, 3], Comboio: [4, 1], 'Elétrico': [4, 3] },
    vitima: 'Vereadora',
    pistas: [
      ['Eletricista', 'Estava no subúrbio: fica à volta de Lisboa e muita gente sai de lá todos os dias para ir trabalhar. Estava ao lado do comboio.'],
      ['Bombeiro', 'Estava no bairro de Lisboa com planta irregular: ruas estreitas e tortas. Estava mais a este do que o Eletricista.'],
      ['Motorista', 'Estava no espaço rural. Estava na coluna A.'],
      ['Professora', 'Estava na parte de Lisboa com planta ortogonal: ruas direitas que se cruzam em ângulo reto. Estava mais a norte do que o Motorista.']],
    perguntas: [
      ['Muitas pessoas vão todos os dias de casa para o trabalho e voltam. Como se chama este movimento?', 1],
      ['Indica um problema urbano do teu bairro e uma solução.', 2]],
    fonte: 'Os lugares existem, mas o tabuleiro não é um mapa real.' }
];
/* Exemplo resolvido da folha "Como se joga" (não é nenhum dos casos) */
var MUR_EXEMPLO = { n: 3, zonas: ['PPP', 'PCC', 'SSC'], nomes: { P: 'PRAIA', C: 'CIDADE', S: 'SERRA' }, objetos: { Barco: [0, 0] }, vitima: 'Vizinha',
  pistas: [['Surfista', 'Estava na praia. Estava na linha 2.'], ['Turista', 'Estava na serra.']], cheio: { S: [1, 0], T: [2, 1], V: [0, 2] } };

/* Ícones originais, numa caixa de 48×48 */
var MUR_ICONES = {
  Vitrina: '<path d="M10 8h28v22H10zM10 30h28v10H10zM16 26l5-9 5 6 3-3 4 6z"/>',
  Globo: '<circle cx="24" cy="20" r="13"/><path d="M11 20h26M24 7c-8 8-8 18 0 26M24 7c8 8 8 18 0 26M24 33v7M15 41h18"/>',
  Banco: '<path d="M7 16h34v5H7zM7 26h34v5H7zM12 31v9M36 31v9"/>',
  Barco: '<path d="M5 31h38l-6 9H11zM23 31V6M23 8l14 18H23M20 13L10 26h10"/>',
  Tenda: '<path d="M24 9L5 39h38zM24 21l-8 18h16zM24 9l-3-4M24 9l3-4"/>',
  Cato: '<path d="M20 41V10a4 4 0 0 1 8 0v31zM20 29h-5a5 5 0 0 1-5-5v-6M28 25h5a5 5 0 0 0 5-5v-5M12 41h24"/>',
  Carro: '<path d="M5 32v-8l7-2 5-9h15l6 9 5 2v8zM17 22h20M25 13v9"/><circle cx="14" cy="33" r="4" fill="#fff"/><circle cx="34" cy="33" r="4" fill="#fff"/>',
  Quiosque: '<path d="M7 17l5-9h24l5 9zM10 17v23h28V17M10 29h28M16 8l-2 9M24 8v9M32 8l2 9"/>',
  'Árvore': '<path d="M21 41V28M27 41V28M15 41h18"/><circle cx="24" cy="18" r="12" fill="#fff"/><path d="M19 17l5 5 5-7"/>',
  Trator: '<path d="M16 24V9h14v13h12v10H24"/><circle cx="16" cy="31" r="10" fill="#fff"/><circle cx="16" cy="31" r="3"/><circle cx="37" cy="36" r="5" fill="#fff"/><path d="M37 22v-8"/>',
  'Estátua': '<circle cx="24" cy="9" r="4"/><path d="M19 29V16h10v13M29 17l7-7M19 17l-5 8M14 29h20v5H14zM10 34h28v7H10z"/>',
  Comboio: '<path d="M12 8h24v26H12zM16 13h16v9H16zM15 34l-5 7M33 34l5 7M13 38h22"/><circle cx="18" cy="28" r="2"/><circle cx="30" cy="28" r="2"/>',
  'Elétrico': '<path d="M8 15h32v20H8zM12 19h7v7h-7zM21 19h7v7h-7zM30 19h6v7h-6zM8 30h32M24 15l8-9M26 6h12"/><circle cx="16" cy="37" r="3" fill="#fff"/><circle cx="32" cy="37" r="3" fill="#fff"/>'
};
var MUR = { sel: '', sol: false };

/* Tabuleiro em SVG: imprime-se bem mesmo sem "Gráficos de fundo" ligados */
function murTabuleiro(c, uid) {
  var L = 110, M = 26, n = c.n, W = M + n * L + 4, o = '', letras = 'ABCDE', ks = Object.keys(c.nomes);
  var fundos = ['#fff', 'url(#mr' + uid + ')', '#e6e6e6', 'url(#mp' + uid + ')'];
  o += '<defs><pattern id="mr' + uid + '" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fff"/><path d="M0 0V10" stroke="#c4c4c4" stroke-width="2"/></pattern>' +
    '<pattern id="mp' + uid + '" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#fff"/><circle cx="3" cy="3" r="1.5" fill="#aaa"/><circle cx="9" cy="9" r="1.5" fill="#aaa"/></pattern></defs>';
  var r, k, x, y;
  for (r = 0; r < n; r++) for (k = 0; k < n; k++) o += '<rect x="' + (M + k * L) + '" y="' + (M + r * L) + '" width="' + L + '" height="' + L + '" fill="' + fundos[ks.indexOf(c.zonas[r][k])] + '" stroke="#777" stroke-width="1"/>';
  for (r = 0; r < n; r++) for (k = 0; k < n; k++) {
    x = M + k * L; y = M + r * L;
    if (k + 1 < n && c.zonas[r][k] !== c.zonas[r][k + 1]) o += '<path d="M' + (x + L) + ' ' + y + 'v' + L + '" stroke="#000" stroke-width="5" stroke-linecap="square"/>';
    if (r + 1 < n && c.zonas[r][k] !== c.zonas[r + 1][k]) o += '<path d="M' + x + ' ' + (y + L) + 'h' + L + '" stroke="#000" stroke-width="5" stroke-linecap="square"/>';
  }
  o += '<rect x="' + M + '" y="' + M + '" width="' + n * L + '" height="' + n * L + '" fill="none" stroke="#000" stroke-width="5"/>';
  for (k = 0; k < n; k++) o += '<text x="' + (M + k * L + L / 2) + '" y="17" class="mt">' + letras[k] + '</text><text x="11" y="' + (M + k * L + L / 2 + 6) + '" class="mt">' + (k + 1) + '</text>';
  ks.forEach(function (z) {
    for (var a = 0; a < n; a++) { var b = c.zonas[a].indexOf(z); if (b >= 0) {
      var w = c.nomes[z].length * 8.3 + 8; x = M + b * L + 4; y = M + a * L + 4;
      o += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="17" fill="#fff"/><text x="' + (x + 4) + '" y="' + (y + 13) + '" class="mz" textLength="' + (w - 8) + '" lengthAdjust="spacingAndGlyphs">' + c.nomes[z] + '</text>'; return; } }
  });
  Object.keys(c.objetos).forEach(function (nome) {
    x = M + c.objetos[nome][1] * L; y = M + c.objetos[nome][0] * L;
    o += '<rect x="' + (x + 21) + '" y="' + (y + 25) + '" width="68" height="78" rx="6" fill="#fff" stroke="#777"/><g transform="translate(' + (x + 31) + ' ' + (y + 29) + ')" fill="none" stroke="#000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + MUR_ICONES[nome] + '</g><text x="' + (x + L / 2) + '" y="' + (y + 95) + '" class="mo">' + nome + '</text>';
  });
  if (c.cheio) Object.keys(c.cheio).forEach(function (l) {
    x = M + c.cheio[l][1] * L + L / 2; y = M + c.cheio[l][0] * L + L / 2 + 8;
    o += '<circle cx="' + x + '" cy="' + y + '" r="25" fill="#fff" stroke="#000" stroke-width="2.5"/><text x="' + x + '" y="' + (y + 11) + '" class="mp">' + l + '</text>';
  });
  return '<svg class="mur-tab" viewBox="0 0 ' + W + ' ' + W + '" role="img" aria-label="Tabuleiro de ' + n + ' por ' + n + ' quadrados">' + o + '</svg>';
}
var MUR_ROSA = '<svg class="mur-rosa" viewBox="0 0 120 120" role="img" aria-label="Rosa dos ventos: norte em cima, este à direita"><path d="M60 24L68 60L60 96L52 60Z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M60 24L68 60H52Z" fill="#000"/><path d="M24 60L60 53L96 60L60 67Z" fill="#fff" stroke="#000" stroke-width="2"/><text x="60" y="18" class="mt">N</text><text x="60" y="114" class="mt">S</text><text x="108" y="66" class="mt">E</text><text x="12" y="66" class="mt">O</text></svg>';
function murPessoas(c) {
  return '<ul class="mur-pessoas">' + c.pistas.map(function (p) { return p[0]; }).sort().map(function (p) { return '<li><b class="mur-l">' + p[0] + '</b> ' + p + '</li>'; }).join('') + '<li><b class="mur-l">' + c.vitima[0] + '</b> ' + c.vitima + ' <i>(vítima)</i></li></ul>';
}
function murPistas(c) {
  return '<ul class="mur-pistas">' + c.pistas.map(function (p) { return '<li><span class="mur-cx"></span><span><b>' + p[0] + ':</b> ' + esc(p[1]) + '</span></li>'; }).join('') + '</ul>';
}
function murLinhas(n) { var o = ''; while (n--) o += '<i class="mur-linha"></i>'; return o; }
var MUR_ID = '<div class="folha-id"><span>Nome: <i class="l1"></i></span><span>N.º <i class="l2"></i></span><span>Turma: <i class="l2"></i></span><span>Data: <i class="l3"></i></span></div>';

function murFolhaCaso(c, i) {
  return '<article class="folha v mur"><div class="folha-topo"><h2>Murdoku · Caso ' + (i + 1) + ': ' + esc(c.t) + '</h2>' + MUR_ID + '</div>' +
    '<p class="mur-hist">' + esc(c.historia) + '</p>' +
    '<p class="mur-q"><b>1.</b> Lê as pistas e escreve a letra de cada pessoa no quadrado certo.</p>' + murPistas(c) +
    '<div class="mur-meio">' + murTabuleiro(c, c.id) + '<div class="mur-lado">' + MUR_ROSA + '<h3>Pessoas</h3>' + murPessoas(c) +
    '<h3>Lembra-te</h3><ul class="mur-regras"><li>Uma só pessoa em cada linha e em cada coluna.</li><li>Ninguém fica num quadrado com um objeto.</li><li><b>Ao lado</b> é em cima, em baixo, à esquerda ou à direita.</li><li>A vítima fica no lugar que sobrar.</li></ul></div></div>' +
    '<p class="mur-q mur-resp"><b>2.</b> Quem é o culpado? <i class="l-a"></i> Em que ' + c.z + ' estava? <i class="l-a"></i></p>' +
    '<p class="mur-q"><b>3.</b> Responde.</p>' + c.perguntas.map(function (p, k) { return '<div class="mur-sub"><p><b>3.' + (k + 1) + '.</b> ' + esc(p[0]) + '</p>' + murLinhas(p[1]) + '</div>'; }).join('') +
    '<div class="folha-rodape"><p class="fonte">Geografia, 8.º ano. Elaboração própria, inspirada no jogo Murdoku.' + (c.fonte ? ' ' + esc(c.fonte) : '') + '</p></div></article>';
}
function murFolhaRegras() {
  var e = MUR_EXEMPLO;
  return '<article class="folha v mur mur-como"><div class="folha-topo"><h2>Murdoku · Como se joga</h2></div>' +
    '<p class="mur-hist">És detetive. Lê as pistas, descobre onde estava cada pessoa e encontra o culpado. Todas as pistas são verdadeiras.</p>' +
    '<ol class="mur-passos"><li>Em cada <b>linha</b> e em cada <b>coluna</b> há uma só pessoa.</li><li>Ninguém fica num quadrado com um <b>objeto</b>.</li><li><b>Ao lado</b> quer dizer em cima, em baixo, à esquerda ou à direita. Na diagonal não conta.</li><li>O norte está em cima. <b>Mais a norte</b> é numa linha acima. <b>Mais a este</b> é numa coluna mais à direita.</li><li>Quando colocares uma pessoa, faz um <b>×</b> no resto da linha e da coluna.</li><li>A <b>vítima</b> não tem pista: fica no lugar que sobrar.</li><li>O <b>culpado</b> é quem ficou na mesma zona que a vítima.</li></ol>' +
    '<h3 class="mur-ex">Exemplo resolvido</h3>' + murPistas(e) +
    '<div class="mur-meio">' + murTabuleiro(e, 'ex') + '<div class="mur-lado">' + MUR_ROSA + '<h3>Pessoas</h3>' + murPessoas(e) + '</div></div>' +
    '<ol class="mur-passos"><li><b>Surfista:</b> na linha 2, a praia só tem um quadrado, o A2.</li><li><b>Turista:</b> a serra tem o A3 e o B3. A coluna A já tem o Surfista. Fica no B3.</li><li><b>Vizinha (vítima):</b> sobram a linha 1 e a coluna C. Fica no C1.</li><li>O C1 é na praia. O Surfista também estava na praia. <b>O culpado é o Surfista!</b></li></ol>' +
    '<div class="folha-rodape"><p class="fonte">Geografia, 8.º ano. Elaboração própria, inspirada no jogo Murdoku.</p></div></article>';
}

function murFolhaSol(c, i) {
  var s = c.sol, l = s.pos[s.culpado[0]], zona = c.nomes[c.zonas[l[0]][l[1]]], cheio = Object.assign({}, c, { cheio: s.pos });
  return '<article class="folha v mur"><div class="folha-topo"><h2>Murdoku · Caso ' + (i + 1) + ': ' + esc(c.t) + ' · Soluções</h2></div>' +
    '<p class="mur-q"><b>1.</b> Tabuleiro resolvido.</p><div class="mur-meio">' + murTabuleiro(cheio, 's' + c.id) + '<div class="mur-lado"><h3>Pessoas</h3>' + murPessoas(c) + '</div></div>' +
    '<h3>Passo a passo</h3><ol class="mur-passos">' + s.passos.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' +
    '<p class="mur-q"><b>2.</b> Culpado: <b>' + s.culpado + '</b> (' + c.z + ': ' + zona.charAt(0) + zona.slice(1).toLowerCase() + ').</p>' +
    s.resp.map(function (r, k) { return '<p class="mur-q"><b>3.' + (k + 1) + '.</b> ' + esc(r) + '</p>'; }).join('') +
    '<div class="folha-rodape"><p class="fonte">Geografia, 8.º ano. Elaboração própria, inspirada no jogo Murdoku.</p></div></article>';
}
function renderMurFolha(app) {
  var s = MUR.sel, h = '';
  if (s === 'regras' || s === 'tudo') h += murFolhaRegras();
  MURDOKU.forEach(function (c, i) { if (s === c.id || s === 'tudo') h += MUR.sol ? murFolhaSol(c, i) : murFolhaCaso(c, i); });
  app.innerHTML = '<div class="wrap sec imp-pag"><div class="imp-barra nao-imprimir"><button class="btn o s" id="murVoltar">← Todas as fichas</button><button class="btn p" id="murGo">Imprimir</button></div>' +
    '<p class="imp-dica nao-imprimir">No quadro de impressão, escolhe <b>A4</b> e, se aparecer, desliga “Cabeçalhos e rodapés”. A orientação (vertical) já vai certa.</p>' + h + '</div>';
  var pg = $('#pgImp'); if (!pg) { pg = document.createElement('style'); pg.id = 'pgImp'; document.head.appendChild(pg); }
  pg.textContent = '@page{size:A4 portrait;margin:10mm}';
  $('#murVoltar').onclick = function () { MUR.sel = ''; renderFichas(app); };
  $('#murGo').onclick = function () { window.print(); };
}
