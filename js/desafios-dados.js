/* =====================================================================
   DESAFIOS EM GRUPO: os conteúdos. O molde está em js/desafios.js.
   Um desafio novo é uma entrada em DESAFIOS. Há três tipos:

   tipo 'percurso': os grupos ligam lugares, uma ligação de cada vez.
     de, para      ids de SITIOS; max: dinheiro; meios: quantos meios de transporte diferentes, no mínimo
     espera        minutos de espera em cada mudança
     sitios        { id: { n: nome, g: [longitude, latitude], r: [x, y, alinhamento do nome], zoom: 1 se fica no quadro ampliado } }
     ligacoes      [id, de, para, meio, nome, minutos, euros]
   tipo 'escolha': os grupos escolhem opções (um sítio, uma obra, vários projetos).
     partes        [{ id, n: pergunta, min, max: quantas se podem escolher, colunas, ops }]
     ops           { id, n, ic, d: descrição, v: [valores das colunas], c: custo, ef: efeitos }
     ops com t     minutos que demora: a tabela final mostra o tempo e o dinheiro
     max, un       dinheiro que há para gastar (só se as opções tiverem custo)
     O resultado fica escondido até se carregar em «E depois?»:
       anos        acontecimentos, um a um: { t, ic, d, perde: { opção: n }, protege: { opção: n } }, a partir de inicio
       indicadores [id, nome, valor no início], de 0 a 10, mudados pelo ef de cada opção

   tipo 'orientacao': os grupos andam num mapa com latitudes e longitudes, um passo de cada vez (js/desafios-orientacao.js).
     lon, lat      [menor, maior], em graus; partida, chegada: [longitude, latitude]
     garrafas      quantas leva; cada passo gasta 1, uma duna gasta 2, num poço enche tudo
     pocos         { letra: [longitude, latitude] }: não se veem no mapa, os alunos procuram-nos pelas coordenadas
     montanhas, dunas  listas de [longitude, latitude]

   Para haver debate (ideia do Nuno, 24/12/2026): o guião é igual para todos, mas os grupos devem chegar a soluções
   diferentes sem ninguém lho pedir (pelo menos três, em cinco grupos). Por isso:
     - a primeira das partes tem razao: 1. O grupo marca o que é mais importante para si e só depois escolhe;
     - cada opção tem um ponto forte e um fraco (sim, nao, em vez de d) e nenhuma é a melhor em tudo;
     - a pergunta não diz o que é «melhor», e a turma vota na defesa mais convincente.

   nivel: 'Fácil' ou 'Difícil'. par: o id da versão difícil; as duas aparecem no mesmo cartão dos Jogos (nome em grupo).
   folha: [pergunta, linhas] do espaço para responder na folha, se não servirem as do costume.
   criterios: quem ganha. O primeiro é o que vem escolhido. A turma pode sempre votar ('voto').
   cad: partes do Caderno ligadas (dão o tema e o botão "Recursos").
   Nos textos, {max} é o dinheiro e {total} é o dinheiro mais o que já foi gasto (gasto).
   ===================================================================== */
var DESAFIOS = [
  { id: 'maria-em-lisboa', ano: 8, nivel: 'Fácil', par: 'viagem-da-maria', grupo: 'As viagens da Maria', ic: '🚇', t: 'A Maria em Lisboa', d: 'De Alcântara ao Oceanário: metro, autocarro, Uber ou trotinete? No nível difícil, a Maria vai de Braga ao Algarve.',
    cad: ['tra-escolha', 'tra-modos', 'tra-redes'], tipo: 'escolha',
    historia: ['A Maria tem **19 anos**. Está em **Alcântara** e quer ir ao **Oceanário**.', 'Tem **{max} €** para a viagem e para o almoço.'],
    pede: 'Como é que a Maria vai?',
    regras: ['Decidam **o que é mais importante** para vocês.', 'Escolham **um transporte**.', 'O porta-voz defende a escolha à frente da turma.'],
    max: 20, passo: 5, un: '€', fig: 'lisboa', figAlt: 'Mapa simplificado de Lisboa, com o caminho do comboio, do autocarro e do metro entre Alcântara e o Oceanário',
    partes: [{ id: 'razao', n: 'O mais importante é…', razao: 1, min: 1, max: 1, ops: [
      { id: 'r-tempo', ic: '⏱️', n: 'Chegar depressa' }, { id: 'r-preco', ic: '💶', n: 'Gastar pouco' }, { id: 'r-conforto', ic: '😌', n: 'Ir com conforto' }, { id: 'r-ambiente', ic: '🌱', n: 'Poluir pouco' } ] },
      { id: 'como', n: 'Os transportes', min: 1, max: 1, ops: [
      { id: 'comboio', ic: '🚆', n: 'Comboio', sim: 'Direto e sentada.', nao: 'Só há um por hora.', t: 55, c: 2 },
      { id: 'autocarro', ic: '🚌', n: 'Autocarro 728', sim: 'Direto e com vista.', nao: 'Para muitas vezes.', t: 60, c: 2 },
      { id: 'metro', ic: '🚇', n: 'Elétrico e metro', sim: 'Passa muitas vezes.', nao: 'Muda duas vezes.', t: 50, c: 2 },
      { id: 'uber', ic: '🚗', n: 'Uber', sim: 'De porta a porta.', nao: 'Caro, e polui mais.', t: 25, c: 14 },
      { id: 'trotinete', ic: '🛴', n: 'Trotinete Lime', sim: 'Sai logo, sem esperar.', nao: 'Cansa, e se chover?', t: 45, c: 8 } ] }],
    criterios: ['voto'],
    folha: [['Escolhemos', 1], ['Porque', 3], ['O que é que esta escolha tem de mau?', 2]],
    debate: ['Que escolha poluía menos? E mais?', 'E se estivesse a chover?', 'E se a Maria tivesse 13 anos?', 'E se fossem quatro amigos?', 'Em 2026, Lisboa discutiu se devia acabar com as trotinetes partilhadas. O que acham?'],
    fonte: 'Tempos e preços aproximados, já com a espera, arredondados para o jogo. Comboio, autocarro, elétrico e metro: CP, Carris, Metropolitano de Lisboa e Rome2Rio (2026). Uber: estimativa a partir do preço dos táxis. Trotinete: estimativa a partir de preços antigos da Lime. Mapa simplificado, elaboração própria.' },

  { id: 'perdido-no-deserto', ano: 7, nivel: 'Fácil', ic: '🧭', t: 'Perdido no deserto', d: 'Com um mapa, uma bússola e pouca água, os grupos procuram os poços pelas coordenadas até chegarem à aldeia.',
    cad: ['loc-rosa', 'loc-relativa', 'loc-linhas', 'loc-latitude', 'loc-absoluta'], tipo: 'orientacao',
    historia: ['O Tomás perdeu-se de jipe no **deserto do Sara**.', 'Tem um mapa, uma bússola e só **5 garrafas de água**.'],
    pede: 'Que caminho o leva à aldeia?',
    regras: ['Só pode andar para **norte, sul, este ou oeste**.', 'Cada passo gasta **1 garrafa**. Nas dunas gasta **2**.', 'Num poço, enche as **5 garrafas**.', 'Não pode atravessar as montanhas.'],
    lon: [1, 9], lat: [20, 26], partida: [8, 21], chegada: [2, 25], garrafas: 5,
    pocos: { A: [5, 21], B: [8, 24], C: [4, 24], D: [6, 25] },
    montanhas: [[6, 22], [6, 23], [5, 23], [5, 22], [3, 22], [3, 23]], dunas: [[7, 21], [3, 25], [4, 23], [7, 24]],
    pistas: ['A aldeia fica a **noroeste** do Tomás.', 'Nenhum poço está desenhado no mapa: procurem-nos pelas coordenadas.'],
    criterios: ['agua', 'voto'],
    debate: ['Para que lado foram primeiro? Porquê?', 'E se trocassem a latitude com a longitude?', 'Sem bússola, como é que o Tomás descobria o norte?', 'Em que país está o Tomás?'],
    fonte: 'Mapa, poços e aldeia inventados, elaboração própria. As coordenadas ficam mesmo no deserto do Sara.' },

  { id: 'aldeia-facil', ano: 7, nivel: 'Fácil', par: 'aldeia-nova', grupo: 'Onde construir a aldeia?', ic: '🏘️', t: 'Um sítio para a aldeia', d: 'Cinco sítios no mapa. Os grupos escolhem um e veem o que acontece às famílias. No nível difícil há também uma obra.',
    cad: ['rel-formas', 'rel-representacao', 'rio-leitos', 'rio-acao', 'lit-gestao', 'lit-avanco'], tipo: 'escolha',
    historia: ['**100 famílias** vão construir uma aldeia nova.', 'O mapa mostra cinco sítios: **A, B, C, D e E**.'],
    pede: 'Onde vão viver?',
    regras: ['Decidam **o que é mais importante** para vocês.', 'Escolham **um sítio** e olhem bem para o mapa.', 'O porta-voz defende a escolha à frente da turma.'],
    fig: 'aldeia-facil', figAlt: 'Mapa inventado com mar a oeste, um rio a norte, uma serra a este, uma floresta, estradas e cinco sítios, de A a E',
    partes: [{ id: 'razao', n: 'O mais importante é…', razao: 1, min: 1, max: 1, ops: [
      { id: 'r-agua', ic: '💧', n: 'Ter água' }, { id: 'r-comida', ic: '🌾', n: 'Ter comida' }, { id: 'r-acesso', ic: '🛣️', n: 'Chegar depressa a outras terras' }, { id: 'r-seguranca', ic: '🛡️', n: 'Viver em segurança' } ] },
      { id: 'sitio', n: 'O sítio', min: 1, max: 1, colunas: ['Terreno', 'Água doce', 'O que há de bom'], ops: [
      { id: 'a', n: 'Sítio A', v: ['Plano, junto ao rio', 'Muito perto', 'Terra fértil'] },
      { id: 'b', n: 'Sítio B', v: ['Quase plano, na floresta', 'Perto', 'Lenha e sombra'] },
      { id: 'c', n: 'Sítio C', v: ['Encosta inclinada', 'Longe', 'Pastos e boa vista'] },
      { id: 'd', n: 'Sítio D', v: ['Plano, junto ao mar', 'Longe', 'Peixe e praia'] },
      { id: 'e', n: 'Sítio E', v: ['Plano, junto à estrada', 'Muito longe', 'Fácil de lá chegar'] } ] }],
    inicio: 100, conta: 'famílias', anos: [
      { ic: '🌧️', t: 'Chove durante semanas', d: 'O rio sobe e enche o leito de inundação.', perde: { a: 45 }, protege: {} },
      { ic: '⛰️', t: 'As terras deslizam', d: 'Na encosta, a chuva arrasta terra e pedras.', perde: { c: 35 }, protege: {} },
      { ic: '🔥', t: 'Um verão muito seco', d: 'A floresta arde. Longe do rio, falta água.', perde: { b: 35, c: 10, d: 10, e: 30 }, protege: {} },
      { ic: '🌊', t: 'Tempestade no mar', d: 'As ondas batem na arriba e a costa recua.', perde: { d: 35 }, protege: {} } ],
    criterios: ['voto', 'familias'],
    folha: [['Escolhemos o sítio', 1], ['Porque', 3], ['O que pode correr mal?', 3]],
    debate: ['Que perigo é que o mapa já mostrava?', 'Porque é bom viver perto de um rio? E porque é perigoso?', 'Agora que sabem o que aconteceu, mudavam de sítio?'],
    fonte: 'Mapa e valores inventados, elaboração própria.' },

  { id: 'bairro-facil', ano: 8, nivel: 'Fácil', par: 'melhorar-o-bairro', grupo: 'Se mandasses no bairro', ic: '🏙️', t: 'Três ideias para o bairro', d: 'Há seis projetos e só se podem fazer três. A turma vota na melhor escolha. No nível difícil há preços e contas.',
    cad: ['fix-problemas', 'fix-solucoes'], tipo: 'escolha',
    historia: ['O bairro tem **casas caras**, **trânsito**, **poucos jardins** e **idosos sozinhos**.', 'A câmara só pode fazer **três projetos**.'],
    pede: 'Que três projetos escolhem?',
    regras: ['Decidam **quem precisa mais de ajuda**.', 'Escolham **três projetos**.', 'O porta-voz explica à turma **o que ficou de fora**.'],
    partes: [{ id: 'razao', n: 'Quem precisa mais de ajuda?', razao: 1, min: 1, max: 1, ops: [
      { id: 'r-casa', ic: '🔑', n: 'Quem não consegue pagar casa' }, { id: 'r-idosos', ic: '👵', n: 'Os idosos sozinhos' }, { id: 'r-jovens', ic: '🎒', n: 'As crianças e os jovens' }, { id: 'r-longe', ic: '⏱️', n: 'Quem trabalha longe' } ] },
      { id: 'proj', n: 'Os projetos', min: 3, max: 3, ops: [
      { id: 'casas', ic: '🏠', n: 'Casas a preços baixos', sim: 'Rendas que se podem pagar.', nao: 'Ocupam o descampado.' },
      { id: 'metro', ic: '🚇', n: 'Estação de metro', sim: 'Chega-se depressa a todo o lado.', nao: 'Anos de obras e barulho.' },
      { id: 'jardim', ic: '🌳', n: 'Jardim', sim: 'Sombra e parque infantil.', nao: 'Gasta muita água.' },
      { id: 'centro', ic: '👵', n: 'Centro de dia', sim: 'Companhia e refeições.', nao: 'Só serve os mais velhos.' },
      { id: 'campo', ic: '⚽', n: 'Campo de jogos', sim: 'Desporto grátis.', nao: 'Barulho até à noite.' },
      { id: 'lixo', ic: '♻️', n: 'Mais ecopontos', sim: 'Ruas limpas.', nao: 'Tiram lugares aos carros.' } ] }],
    criterios: ['voto'],
    folha: [['Os nossos três projetos', 3], ['Porque', 5], ['O que ficou de fora? Porquê?', 4]],
    debate: ['Quem ganha com a vossa escolha? Quem fica de fora?', 'Que projeto apareceu mais vezes?', 'O que faziam primeiro no bairro onde vivem?'],
    fonte: 'Bairro e projetos inventados, elaboração própria.' },

  { id: 'viagem-da-maria', ano: 8, nivel: 'Difícil', ic: '🧳', t: 'A viagem da Maria', d: 'De Braga a Armação de Pêra, sem avião e com pouco dinheiro. Que percurso escolhem?',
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

  { id: 'aldeia-nova', ano: 7, nivel: 'Difícil', ic: '🏘️', t: 'Onde construir a aldeia?', d: 'Cem famílias procuram um sítio para viver. Leem o mapa, escolhem e veem o que acontece em 10 anos.',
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

  { id: 'melhorar-o-bairro', ano: 8, nivel: 'Difícil', ic: '🏙️', t: 'Se mandasses no bairro', d: 'O bairro tem problemas e 10 milhões de euros. Em que é que os grupos os gastam?',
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
  familias: { n: 'Mais famílias', f: 'Ganha a aldeia que tiver **mais famílias** no fim.' },
  agua: { n: 'Menos água', f: 'Ganha o grupo que chega à aldeia com **menos água gasta**.' },
  pontos: { n: 'Mais pontos', f: 'Ganha o bairro com **mais pontos** no total.' },
  iguais: { n: 'Nenhum problema esquecido', f: 'Olhamos para o **pior resultado** de cada bairro. Ganha quem o tiver mais alto.' },
  voto: { n: 'Votação da turma', f: 'No fim, cada grupo vota na **defesa mais convincente** de outro grupo. Ganha quem tiver mais votos.' }
};
var DES_MEIOS = { comboio: { n: 'Comboio', ic: '🚆', cor: '#8b1e3f' }, autocarro: { n: 'Autocarro', ic: '🚌', cor: '#2D5DA8' }, taxi: { n: 'Táxi', ic: '🚕', cor: '#C98A10' } };

/* Lisboa simplificada: margens desenhadas por pontos reais [longitude, latitude], com a mesma escala nos dois sentidos. */
var DES_LISBOA = {
  norte: [[-9.23, 38.6955], [-9.216, 38.6918], [-9.2057, 38.694], [-9.193, 38.6957], [-9.1757, 38.6992], [-9.16, 38.7028], [-9.1445, 38.7048], [-9.1363, 38.7066], [-9.1235, 38.7125], [-9.107, 38.724], [-9.0985, 38.733], [-9.0938, 38.752], [-9.092, 38.763], [-9.0905, 38.775], [-9.0915, 38.8]],
  sul: [[-9.23, 38.677], [-9.207, 38.679], [-9.18, 38.683], [-9.16, 38.6865], [-9.1475, 38.688], [-9.1445, 38.683], [-9.15, 38.66]],
  comboio: [[-9.1747, 38.7065], [-9.1700, 38.7180], [-9.1690, 38.7340], [-9.1660, 38.7405], [-9.1485, 38.7446], [-9.1360, 38.7458], [-9.1180, 38.7510], [-9.0990, 38.7680]],
  autocarro: [[-9.1735, 38.7035], [-9.1600, 38.7058], [-9.1450, 38.7068], [-9.1363, 38.7085], [-9.1240, 38.7142], [-9.1090, 38.7252], [-9.1010, 38.7345], [-9.0965, 38.7520], [-9.0950, 38.7630]],
  metro: [[-9.1450, 38.7061], [-9.1390, 38.7107], [-9.1385, 38.7139], [-9.1355, 38.7222], [-9.1340, 38.7371], [-9.1285, 38.7410], [-9.1150, 38.7480], [-9.1120, 38.7580], [-9.1040, 38.7610], [-9.0990, 38.7680]]
};
/* Mapa inventado da aldeia. 100 unidades = 1 km: as distâncias da tabela foram medidas aqui. */
var DES_FIG = {
  lisboa: (function () {
    var K = 88, P = function (p) { return [Math.round((p[0] + 9.205) * 86.87 * K) , Math.round((38.782 - p[1]) * 111.2 * K)]; }, L = DES_LISBOA;
    var lin = function (l) { return 'M' + l.map(P).join('L'); };
    var linha = function (id, c) { return '<path d="' + lin(L[id]) + '" fill="none" stroke="#fff" stroke-width="15" stroke-linejoin="round"/><path d="' + lin(L[id]) + '" fill="none" stroke="' + c + '" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"' + (id === 'autocarro' ? ' stroke-dasharray="20 13"' : '') + '/>'; };
    var nome = function (p, t, dx, dy, a, c) { p = P(p); return '<text x="' + (p[0] + dx) + '" y="' + (p[1] + dy) + '" text-anchor="' + (a || 'start') + '"' + (c ? ' class="' + c + '"' : '') + '>' + t + '</text>'; };
    var ponto = function (p, r, c) { p = P(p); return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + (c || '#fff') + '" stroke="#0B2C40" stroke-width="4"/>'; };
    return '<svg viewBox="0 0 1120 930" class="df-lx"><rect width="1120" height="930" fill="#CFE6F3"/>' +
      '<path d="' + lin(L.norte) + 'L-200,-200Z" fill="#EFEBDD"/><path d="' + lin(L.sul) + 'L-200,1100Z" fill="#EFEBDD"/>' +
      linha('comboio', '#8b1e3f') + linha('autocarro', '#2D5DA8') + linha('metro', '#1f8a4c') +
      ponto([-9.1450, 38.7061], 9) + ponto([-9.1340, 38.7371], 9) + ponto([-9.0990, 38.7680], 9) + ponto([-9.1740, 38.7052], 16, '#D8432A') + ponto([-9.0940, 38.7634], 16, '#D8432A') +
      nome([-9.174, 38.7052], 'Alcântara', -14, -30, 'end', 'g') + nome([-9.094, 38.7634], 'Oceanário', 27, 14, 'start', 'g') + nome([-9.145, 38.7061], 'Cais do Sodré', 0, 52, 'middle') + nome([-9.134, 38.7371], 'Alameda', -18, 12, 'end') + nome([-9.099, 38.768], 'Oriente', -18, -16, 'end') +
      '<text x="470" y="250" class="df-cid" text-anchor="middle">LISBOA</text><text x="730" y="800" class="df-tejo" text-anchor="middle">Rio Tejo</text>' +
      '<g transform="translate(60 80)"><path d="M0,-44L13,0H-13Z" fill="#0B2C40"/><path d="M0,44L13,0H-13Z" fill="#fff" stroke="#0B2C40" stroke-width="2"/><text y="-50" text-anchor="middle">N</text></g>' +
      '<g transform="translate(770 890)"><path d="M0,0V-10M0,0H176M176,0V-10" stroke="#0B2C40" stroke-width="5" fill="none"/><text x="88" y="-14" text-anchor="middle">2 km</text></g></svg>' +
      '<p class="df-leg"><span><i class="ln" style="background:#8b1e3f"></i>Comboio</span><span><i class="ln" style="background:repeating-linear-gradient(90deg,#2D5DA8 0 6px,transparent 6px 9px)"></i>Autocarro e elétrico</span><span><i class="ln" style="background:#1f8a4c"></i>Metro</span></p>';
  })(),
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
/* Na versão fácil, o sítio B fica dentro de uma floresta. */
DES_FIG['aldeia-facil'] = (function () {
  var arv = [[486, 262], [512, 300], [486, 330], [530, 338], [566, 334], [598, 322], [522, 258], [596, 262], [458, 296], [560, 368], [506, 370], [602, 360]].map(function (p) { return '<path d="M' + p[0] + ',' + (p[1] - 20) + 'l14,26h-28z" fill="#2f7d4f"/><path d="M' + p[0] + ',' + (p[1] + 6) + 'v9" stroke="#6b431c" stroke-width="5"/>'; }).join('');
  return DES_FIG.aldeia.replace('<g class="df-pino"', arv + '<g class="df-pino"').replace('<span><i class="ln" style="background:#2a8fd8">', '<span><i style="background:#2f7d4f;clip-path:polygon(50% 0,100% 100%,0 100%)"></i>Floresta</span><span><i class="ln" style="background:#2a8fd8">');
})();
