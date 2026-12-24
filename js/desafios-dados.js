/* =====================================================================
   DESAFIOS EM GRUPO: os conteúdos. O molde está em js/desafios.js.
   Um desafio novo é uma entrada em DESAFIOS. Há dois tipos:

   tipo 'percurso': os grupos ligam lugares, uma ligação de cada vez.
     de, para      ids de SITIOS; max: dinheiro; meios: quantos meios de transporte diferentes, no mínimo
     espera        minutos de espera em cada mudança
     sitios        { id: { n: nome, g: [longitude, latitude], r: [x, y, alinhamento do nome], zoom: 1 se fica no quadro ampliado } }
     ligacoes      [id, de, para, meio, nome, minutos, euros]
   tipo 'escolha': os grupos escolhem opções (um sítio, uma obra, vários projetos).
     partes        [{ id, n: pergunta, min, max: quantas se podem escolher, colunas, ops }]
     ops           { id, n, ic, d: descrição, v: [valores das colunas], c: custo, ef: efeitos }
     max, un       dinheiro que há para gastar (só se as opções tiverem custo)
     O resultado fica escondido até se carregar em «E depois?»:
       anos        acontecimentos, um a um: { t, ic, d, perde: { opção: n }, protege: { opção: n } }, a partir de inicio
       indicadores [id, nome, valor no início], de 0 a 10, mudados pelo ef de cada opção

   criterios: quem ganha. O primeiro é o que vem escolhido. A turma pode sempre votar ('voto').
   cad: partes do Caderno ligadas (dão o tema e o botão "Recursos").
   Nos textos, {max} é o dinheiro e {total} é o dinheiro mais o que já foi gasto (gasto).
   ===================================================================== */
var DESAFIOS = [
  { id: 'viagem-da-maria', ano: 8, ic: '🧳', t: 'A viagem da Maria', d: 'De Braga a Armação de Pêra, sem avião e com pouco dinheiro. Que percurso escolhem?',
    cad: ['tra-escolha', 'tra-modos', 'tra-redes'], tipo: 'percurso',
    historia: ['A Maria vive em **Braga** e vai de férias para **Armação de Pêra**, no Algarve.', 'Tem **{total} €**. A pousada já custa **140 €**. Sobram **{max} €** para a viagem.'],
    pede: 'Qual é o melhor percurso para a Maria?',
    regras: ['Não pode ir de avião.', 'Tem de usar pelo menos **2 meios de transporte diferentes** (comboio, autocarro ou táxi).', 'Não pode gastar mais de **{max} €**.', 'Em cada mudança espera **30 minutos**.'],
    de: 'braga', para: 'armacao', max: 60, gasto: 140, passo: 5, un: '€', meios: 2, espera: 30,
    sitios: {
      braga: { n: 'Braga', g: [-8.4346, 41.5478], r: [12, 2] }, porto: { n: 'Porto', g: [-8.5856, 41.1488], r: [-13, 7, 'end'] }, lisboa: { n: 'Lisboa', g: [-9.0990, 38.7680], r: [14, 4] },
      tunes: { n: 'Tunes', g: [-8.2560, 37.1640], r: [0, -17, 'middle'], zoom: 1 }, albufeira: { n: 'Albufeira', g: [-8.2520, 37.0900], r: [0, 31, 'middle'], zoom: 1 }, armacao: { n: 'Armação de Pêra', g: [-8.3570, 37.1030], r: [-22, -17], zoom: 1 }
    },
    ligacoes: [
      ['bp', 'braga', 'porto', 'comboio', 'Comboio urbano', 70, 4],
      ['bl1', 'braga', 'lisboa', 'comboio', 'Alfa Pendular', 210, 39],
      ['bl2', 'braga', 'lisboa', 'comboio', 'Intercidades', 240, 30],
      ['bl3', 'braga', 'lisboa', 'autocarro', 'Autocarro expresso', 270, 18],
      ['pl1', 'porto', 'lisboa', 'comboio', 'Alfa Pendular', 170, 36],
      ['pl2', 'porto', 'lisboa', 'comboio', 'Intercidades', 190, 28],
      ['pt', 'porto', 'tunes', 'comboio', 'Alfa Pendular', 330, 59],
      ['pa', 'porto', 'armacao', 'autocarro', 'Autocarro expresso', 390, 27],
      ['lt1', 'lisboa', 'tunes', 'comboio', 'Alfa Pendular', 150, 26],
      ['lt2', 'lisboa', 'tunes', 'comboio', 'Intercidades', 180, 23],
      ['la', 'lisboa', 'armacao', 'autocarro', 'Autocarro expresso', 170, 12],
      ['tx', 'tunes', 'armacao', 'taxi', 'Táxi', 20, 18],
      ['tb', 'tunes', 'albufeira', 'autocarro', 'Autocarro local', 15, 4],
      ['ba', 'albufeira', 'armacao', 'autocarro', 'Autocarro local', 30, 5]
    ],
    criterios: ['equilibrio', 'rapido', 'barato', 'voto'],
    debate: ['O percurso mais rápido foi o mais barato?', 'E se a Maria tivesse muita pressa? O vencedor mudava?', 'E se levasse duas malas e um irmão pequeno?', 'Que percurso polui menos?'],
    fonte: 'Preços e tempos aproximados, arredondados para o jogo. Comboios: CP (preços de 2026, horário de dezembro de 2026) e Omio. Autocarros: Omio e Busbud (dezembro de 2026). Táxi: cálculo com a tarifa de 2027 (AMT). Esperas inventadas.' },

  { id: 'aldeia-nova', ano: 7, ic: '🏘️', t: 'Onde construir a aldeia?', d: 'Cem famílias procuram um sítio para viver. Leem o mapa, escolhem e veem o que acontece em 10 anos.',
    cad: ['rel-formas', 'rel-representacao', 'rio-leitos', 'rio-acao', 'lit-gestao', 'lit-avanco'], tipo: 'escolha',
    historia: ['**100 famílias** vão construir uma aldeia nova.', 'O mapa mostra cinco sítios: **A, B, C, D e E**. Há dinheiro para **uma só obra**.'],
    pede: 'Onde constroem a aldeia? E que obra fazem?',
    regras: ['Escolham **um sítio** e **uma obra**.', 'Olhem para o relevo, o rio e o mar.', 'Pensem no que pode correr mal em 10 anos.'],
    fig: 'aldeia', figAlt: 'Mapa inventado com mar a oeste, um rio a norte, uma serra a este, estradas e cinco sítios, de A a E',
    partes: [
      { id: 'sitio', n: 'O sítio', min: 1, max: 1, colunas: ['Altitude', 'Água doce a', 'Terreno', 'Estrada a'], ops: [
        { id: 'a', n: 'Sítio A', v: ['10 m', '100 m', 'Plano', '2 km'] },
        { id: 'b', n: 'Sítio B', v: ['35 m', '700 m', 'Quase plano', '600 m'] },
        { id: 'c', n: 'Sítio C', v: ['850 m', '2 km', 'Muito inclinado', '2 km'] },
        { id: 'd', n: 'Sítio D', v: ['40 m', '3 km', 'Plano', '500 m'] },
        { id: 'e', n: 'Sítio E', v: ['60 m', '3,5 km', 'Plano', '500 m'] } ] },
      { id: 'obra', n: 'A obra', min: 1, max: 1, ops: [
        { id: 'dique', ic: '🧱', n: 'Dique', d: 'Uma parede junto ao rio, para segurar a água.' },
        { id: 'deposito', ic: '💧', n: 'Depósito de água', d: 'Guarda a água da chuva para o verão.' },
        { id: 'muro', ic: '⛰️', n: 'Muro de suporte', d: 'Segura as terras numa encosta.' },
        { id: 'arriba', ic: '🌊', n: 'Defesa da costa', d: 'Pedras grandes, para travar as ondas.' } ] } ],
    inicio: 100, conta: 'famílias', anos: [
      { ic: '🌧️', t: 'Ano 2: chove durante semanas', d: 'O rio enche o leito de inundação.', perde: { a: 60 }, protege: { dique: 50 } },
      { ic: '⛰️', t: 'Ano 4: as terras deslizam', d: 'Na encosta, a chuva arrasta terra e pedras.', perde: { c: 40 }, protege: { muro: 30 } },
      { ic: '☀️', t: 'Ano 6: um verão muito seco', d: 'Quem está longe do rio fica com pouca água.', perde: { b: 5, c: 20, d: 25, e: 35 }, protege: { deposito: 30 } },
      { ic: '🌊', t: 'Ano 8: tempestade no mar', d: 'As ondas batem na arriba e a costa recua.', perde: { d: 50 }, protege: { arriba: 30 } },
      { ic: '🚌', t: 'Ano 10: a escola e as compras', d: 'Quem vive longe da estrada começa a ir embora.', perde: { a: 5, c: 20 }, protege: {} } ],
    criterios: ['familias', 'voto'],
    debate: ['Que perigo é que o mapa já mostrava?', 'Porque é que há tantas terras antigas perto dos rios, mas não dentro do leito de inundação?', 'Uma obra resolve sempre um mau sítio?'],
    fonte: 'Mapa e valores inventados, elaboração própria.' },

  { id: 'melhorar-o-bairro', ano: 8, ic: '🏙️', t: 'Se mandasses no bairro', d: 'O bairro tem problemas e 10 milhões de euros. Em que é que os grupos os gastam?',
    cad: ['fix-problemas', 'fix-solucoes'], tipo: 'escolha',
    historia: ['O bairro tem **casas caras**, **trânsito**, **poucos jardins** e **idosos sozinhos**.', 'A câmara tem **{max} milhões de euros**. Não chega para tudo.'],
    pede: 'Em que gastam o dinheiro?',
    regras: ['Podem escolher vários projetos.', 'Não podem gastar mais de **{max} milhões**.', 'O porta-voz explica à turma **o que ficou de fora** e porquê.'],
    max: 10, passo: 1, un: 'M€',
    partes: [
      { id: 'proj', n: 'Os projetos', min: 1, max: 9, ops: [
        { id: 'metro', ic: '🚇', n: 'Estação de metro', d: 'Liga o bairro ao resto da cidade.', c: 6, ef: { tra: 6, amb: 3, con: 1 } },
        { id: 'casas', ic: '🏠', n: 'Casas a preços baixos', d: 'Prédio novo para 80 famílias.', c: 5, ef: { hab: 6, con: 1 } },
        { id: 'predios', ic: '🔨', n: 'Recuperar prédios em ruínas', d: 'Voltam a ter gente a viver.', c: 3, ef: { hab: 3, con: 1 } },
        { id: 'bus', ic: '🚌', n: 'Mais autocarros', d: 'Passam de 10 em 10 minutos.', c: 3, ef: { tra: 3, amb: 1 } },
        { id: 'jardim', ic: '🌳', n: 'Jardim com parque infantil', d: 'No lugar de um terreno vazio.', c: 2, ef: { amb: 3, con: 2 } },
        { id: 'centro', ic: '👵', n: 'Centro de dia', d: 'Companhia e refeições para os idosos.', c: 2, ef: { con: 3 } },
        { id: 'ciclovia', ic: '🚲', n: 'Ciclovia', d: 'Tira espaço ao estacionamento.', c: 1, ef: { tra: 1, amb: 1 } },
        { id: 'lixo', ic: '♻️', n: 'Mais ecopontos e recolha', d: 'Menos lixo nas ruas.', c: 1, ef: { amb: 2 } },
        { id: 'shopping', ic: '🛍️', n: 'Estrada para um centro comercial', d: 'Traz lojas, empregos e mais carros.', c: 1, ef: { con: 2, tra: -2, amb: -1 } } ] } ],
    indicadores: [['hab', 'Habitação', 3], ['tra', 'Transportes', 3], ['amb', 'Ambiente', 3], ['con', 'Convívio', 3]],
    criterios: ['voto', 'pontos', 'iguais'],
    debate: ['Quem ganha com a vossa escolha? Quem fica de fora?', 'O bairro com mais pontos é aquele onde preferiam viver?', 'O que faziam primeiro no bairro onde vivem?'],
    fonte: 'Bairro, preços e efeitos inventados, elaboração própria.' }
];

/* Quem ganha. n: nome; f: a regra, dita aos alunos. */
var DES_CRIT = {
  equilibrio: { n: 'Tempo e dinheiro', f: 'Cada euro vale 1 ponto e cada hora vale 10 pontos. Ganha o grupo com **menos pontos**.' },
  rapido: { n: 'O mais rápido', f: 'Ganha o grupo que chega em **menos tempo**.' },
  barato: { n: 'O mais barato', f: 'Ganha o grupo que gasta **menos dinheiro**.' },
  familias: { n: 'Mais famílias', f: 'Ganha a aldeia que tiver **mais famílias** ao fim de 10 anos.' },
  pontos: { n: 'Mais pontos', f: 'Ganha o bairro com **mais pontos** no total.' },
  iguais: { n: 'Nenhum problema esquecido', f: 'Olhamos para o **pior resultado** de cada bairro. Ganha quem o tiver mais alto.' },
  voto: { n: 'Votação da turma', f: 'No fim, cada grupo vota **noutro grupo**. Ganha quem tiver mais votos.' }
};
var DES_MEIOS = { comboio: { n: 'Comboio', ic: '🚆', cor: '#8b1e3f' }, autocarro: { n: 'Autocarro', ic: '🚌', cor: '#2D5DA8' }, taxi: { n: 'Táxi', ic: '🚕', cor: '#C98A10' } };

/* Mapa inventado da aldeia. 100 unidades = 1 km: as distâncias da tabela foram medidas aqui. */
var DES_FIG = {
  aldeia: (function () {
    var rio = 'M900,268C860,200 790,190 720,215C650,240 600,235 540,212C480,190 430,190 360,205C290,220 220,190 130,185';
    var pino = function (l, x, y) { return '<g class="df-pino" transform="translate(' + x + ' ' + y + ')"><circle r="24"/><text y="11">' + l + '</text></g>'; };
    var txt = function (t, x, y, c) { return '<text x="' + x + '" y="' + y + '"' + (c ? ' class="' + c + '"' : '') + '>' + t + '</text>'; };
    return '<svg viewBox="0 0 1000 640" class="df-aldeia">' +
      '<rect width="1000" height="640" fill="#E9F1DC"/>' +
      '<path d="M0,0H120C135,60 105,120 130,185C150,250 125,330 140,400C150,460 135,540 160,640H0Z" fill="#BFDDEE"/>' +
      '<path d="M137,380C147,440 135,510 148,585" fill="none" stroke="#5b4636" stroke-width="9" stroke-dasharray="4 5"/>' +
      '<g fill="#8a5a2b" fill-opacity=".13" stroke="#8a5a2b" stroke-width="2.5"><ellipse cx="840" cy="440" rx="152" ry="165"/><ellipse cx="840" cy="440" rx="115" ry="125"/><ellipse cx="840" cy="440" rx="78" ry="86"/><ellipse cx="840" cy="440" rx="42" ry="48"/></g>' +
      '<g class="df-cota">' + txt('200', 840, 611) + txt('400', 840, 571) + txt('600', 840, 532) + txt('800', 840, 494) + '</g>' +
      '<path d="' + rio + '" fill="none" stroke="#8fc3e6" stroke-width="66" stroke-opacity=".6"/><path d="' + rio + '" fill="none" stroke="#2a8fd8" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M190,520H590Q620,520 620,490V0" fill="none" stroke="#555" stroke-width="11"/><path d="M190,520H590Q620,520 620,490V0" fill="none" stroke="#fff" stroke-width="5"/>' +
      txt('MAR', 52, 330, 'df-mar') + txt('Rio', 748, 172, 'df-rio') + txt('Serra', 725, 300, 'df-serra') + txt('Arriba', 200, 588, 'df-serra') +
      pino('A', 420, 186) + pino('B', 556, 288) + pino('C', 840, 440) + pino('D', 180, 470) + pino('E', 470, 570) +
      '<g transform="translate(938 70)"><path d="M0,-44L13,0H-13Z" fill="#0B2C40"/><path d="M0,44L13,0H-13Z" fill="#fff" stroke="#0B2C40" stroke-width="2"/><text y="-48" class="df-n">N</text></g>' +
      '<g transform="translate(690 40)"><path d="M0,0V-8M0,0H200M200,0V-8M100,0V-8" stroke="#0B2C40" stroke-width="4" fill="none"/><text x="0" y="24">0</text><text x="100" y="24">1</text><text x="200" y="24">2 km</text></g></svg>' +
      '<p class="df-leg"><span><i style="background:#8fc3e6"></i>Leito de inundação</span><span><i class="ln" style="background:#2a8fd8"></i>Rio</span><span><i class="ln" style="background:#555"></i>Estrada</span><span><i style="border:2px solid #8a5a2b;background:none"></i>Curva de nível (altitude em metros)</span></p>';
  })()
};
