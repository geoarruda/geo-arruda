/* =====================================================================
   DESAFIOS EM GRUPO: os conteúdos. O molde está em js/desafios.js.
   Um desafio novo é uma entrada em DESAFIOS. Há quatro tipos:

   tipo 'percurso': os grupos ligam lugares, uma ligação de cada vez.
     de, para      ids de SITIOS; max: dinheiro; meios: quantos meios de transporte diferentes, no mínimo
     espera        minutos de espera em cada mudança
     sitios        { id: { n: nome, g: [longitude, latitude], r: [x, y, alinhamento do nome], zoom: 1 se fica no quadro ampliado } }
     ligacoes      [id, de, para, meio, nome, minutos, euros, regra que quebra (se quebrar alguma)]
     limite        minutos que há; mapa: { o, n, s, w } se for na Europa (sem isto, usa o mapa de Portugal).
                   Com mapa, a folha tem frente e verso: no verso os alunos desenham o percurso; paises: os que atravessam
   tipo 'escolha': os grupos escolhem opções (um sítio, uma obra, vários projetos).
     partes        [{ id, n: pergunta, min, max: quantas se podem escolher, colunas, ops }]
     ops           { id, n, ic, d: descrição, v: [valores das colunas], c: custo, ef: efeitos }
     ops com t     minutos que demora: a tabela final mostra o tempo e o dinheiro
     limite        minutos que há, se houver hora para chegar (uma opção que demore mais regista-se, mas não ganha)
     missoes       1 se cada parte é uma missão com respostas certas (certo: 1). Convém haver duas certas em cada uma, para os
                   grupos acertarem com percursos diferentes. As opções têm g: [longitude, latitude], partida é a cidade de onde
                   saem e cada parte tem porque, a explicação que aparece no fim
     ordem         1 se o código da folha segue a ordem das partes (ida, prenda, volta). Uma parte com repete: 1 tem as
                   mesmas opções de outra: não se escreve outra vez nos dados. A folha tem um quadro para somar
     contas        { linhas, frases }: as linhas do quadro das contas na folha e as frases para completar por baixo dele
     c e t         podem depender de outra escolha: { id da outra opção: valor } (a renda de um T2 depende do sítio)
     sobra         { total, min, n }: minutos que há, os que têm de sobrar das viagens e o nome desse tempo
     max, un       dinheiro que há para gastar (só se as opções tiverem custo)
     O resultado fica escondido até se carregar em «E depois?»:
       anos        acontecimentos, um a um: { t, ic, d, perde: { opção: n }, protege: { opção: n } }, a partir de inicio
       indicadores [id, nome, valor no início], de 0 a 10, mudados pelo ef de cada opção

   tipo 'passeio': os grupos escolhem sítios, a ordem e o transporte de cada viagem, e somam (js/desafios-passeio.js).
     zonas, partida, sitios { n, ic, z: zona, t: minutos, c: euros, e: estrelas }, limite: minutos, min: quantos sítios
     viagens       [zona, zona, e [minutos, euros] de cada um dos modos, ou null se não serve]; perto: dentro da zona

     agua          depósitos de água que há; cada opção tem a (água) e g: [ganho num ano normal, num ano seco], que só se vê no fim
     largo         1 se as opções são muitas: no ecrã ficam por baixo do mapa, a toda a largura
     dias          nomes dos dias da subida: a folha tem um quadro para calcular a temperatura de cada um
     medida        o nome do que se conta em anos, se não forem famílias. base, num ano, é o que todos perdem

   tipo 'mar': um recurso de todos, ano a ano, em segredo (js/desafios-mar.js).
     cada          toneladas de peixe por grupo, no início; anos5: quantos anos; conversa: no fim de que ano podem falar
     escolhas      [nome, toneladas], de A em diante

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

   nivel: 'Fácil', 'Médio' ou 'Difícil'. par: os ids das outras versões; aparecem todas no mesmo cartão dos Jogos (nome em grupo).
   caixa: numa parte, o nome dela na folha, junto ao quadrado onde o grupo escreve a letra ou o número.
   folha: [pergunta, linhas] do espaço para responder na folha, se não servirem as do costume.
   folga: 1 se a folha tem pouco texto e se pode imprimir com letra maior.
   criterios: quem ganha. O primeiro é o que vem escolhido. A turma pode sempre votar ('voto').
   cad: partes do Caderno ligadas (dão o tema e o botão "Recursos").
   Nos textos, {max} é o dinheiro e {total} é o dinheiro mais o que já foi gasto (gasto).
   ===================================================================== */
var DESAFIOS = [
  { id: 'maria-em-alvalade', ano: 8, nivel: 'Fácil', par: ['maria-em-lisboa', 'viagem-da-maria'], grupo: 'As viagens da Maria', ic: '🚋', t: 'A Maria vai a Alvalade', d: 'Uma tarde com a avó: ida, prenda e volta com 20 €. No médio, um dia inteiro a visitar Lisboa. No difícil, de Braga ao Algarve.',
    cad: ['tra-escolha', 'tra-modos', 'tra-redes', 'tra-rede'], tipo: 'escolha', ordem: 1,
    historia: ['São **14 horas**. A Maria sai de **Alcântara** para passar a tarde com a avó, em **Alvalade**.', 'Tem **{max} €** para a ida, uma prenda e a volta. Às **18 horas** tem de estar em casa.'],
    pede: 'Como vai, o que leva e como volta?',
    regras: ['Não pode gastar mais de **{max} €**.', 'Tem de estar com a avó pelo menos **2 horas**.', 'Decidam **o que é mais importante** e só depois escolham.', 'No fim, o porta-voz diz quanto gastaram, quanto tempo ficaram e **se valeu a pena**.'],
    max: 20, passo: 1, un: '€', sobra: { total: 240, min: 120, n: 'Com a avó' }, fig: 'alvalade', figAlt: 'Mapa simplificado de Lisboa, com o caminho do elétrico e do metro entre Alcântara e Alvalade',
    partes: [{ id: 'razao', n: 'O mais importante é…', caixa: 'O mais importante', razao: 1, min: 1, max: 1, ops: [
      { id: 'r-avo', ic: '👵', n: 'Tempo com a avó' }, { id: 'r-prenda', ic: '🎁', n: 'Uma boa prenda' }, { id: 'r-poupar', ic: '💶', n: 'Poupar dinheiro' }, { id: 'r-ambiente', ic: '🌱', n: 'Poluir pouco' } ] },
      { id: 'ida', n: 'Os transportes, para ir e para voltar', caixa: 'Ida', min: 1, max: 1, ops: [
      { id: 'i-metro', ic: '🚋', n: 'Elétrico e metro', sim: 'Passam muitas vezes.', nao: 'Muda uma vez, vai cheio.', t: 50, c: 2 },
      { id: 'i-gira', ic: '🚲', n: 'Bicicleta Gira', sim: 'Não polui nem espera.', nao: 'Subidas. E se chover?', t: 40, c: 2 },
      { id: 'i-uber', ic: '🚗', n: 'Uber', sim: 'De porta a porta.', nao: 'Caro, e polui mais.', t: 20, c: 10 },
      { id: 'i-pe', ic: '🚶', n: 'A pé', sim: 'Grátis e não polui.', nao: 'São 8 km.', t: 100, c: 0 } ] },
      { id: 'prenda', n: 'A prenda', caixa: 'Prenda', tres: 1, min: 1, max: 1, ops: [
      { id: 'flores', ic: '💐', n: 'Flores', d: 'Duram poucos dias.', c: 4 },
      { id: 'bolo', ic: '🎂', n: 'Bolo', d: 'Lancham as duas.', c: 8 },
      { id: 'livro', ic: '📖', n: 'Livro', d: 'A avó adora ler.', c: 14 } ] },
      { id: 'volta', n: 'A volta', caixa: 'Volta', repete: 1, min: 1, max: 1, ops: [
      { id: 'v-metro', ic: '🚋', n: 'Metro e elétrico', t: 50, c: 2 }, { id: 'v-gira', ic: '🚲', n: 'Bicicleta Gira', t: 40, c: 2 }, { id: 'v-uber', ic: '🚗', n: 'Uber', t: 20, c: 10 }, { id: 'v-pe', ic: '🚶', n: 'A pé', t: 100, c: 0 } ] }],
    criterios: ['voto'],
    folha: [['Gastámos ______ € e ficámos ______ minutos com a avó. Valeu a pena, porque', 3]],
    debate: ['Quem pagou para ganhar tempo? Quanto custou cada 10 minutos?', 'Pode-se ir de uma maneira e voltar de outra?', 'E se estivesse a chover?', 'E se a avó voltasse com ela?'],
    fonte: 'Tempos e preços aproximados, já com a espera, arredondados para o jogo: cálculo próprio a partir de Carris, Metropolitano de Lisboa, Gira e Rome2Rio (2026). Uber: estimativa a partir do preço dos táxis. Prendas: preços inventados. Mapa simplificado, elaboração própria.' },

  { id: 'maria-em-lisboa', ano: 8, nivel: 'Médio', ic: '🗺️', t: 'Um dia em Lisboa', d: 'Seis sítios para visitar, 50 € e seis horas. Que dia preparam?',
    cad: ['tra-escolha', 'tra-modos', 'tra-redes', 'tra-rede'], tipo: 'passeio',
    historia: ['A Maria tem **19 anos** e um dia livre. Sai de **Alcântara** às **10 horas** e tem de voltar até às **16 horas**.', 'Tem **{max} €** para viagens e entradas. O almoço vai na mochila.'],
    pede: 'Que dia preparam para a Maria?',
    regras: ['Têm **6 horas (360 minutos)** e **{max} €**.', 'Visitam **pelo menos 3 sítios** e voltam a Alcântara.', 'Na mesma zona vai-se a pé: **10 minutos, 0 €**.', 'As estrelas dizem quanto a Maria gosta de cada sítio.', 'No fim, o porta-voz diz quanto gastaram, quanto demoraram e **se valeu a pena**.'],
    max: 50, passo: 5, un: '€', limite: 360, min: 3, partida: 'alc', fig: 'lisboa', figAlt: 'Mapa simplificado de Lisboa com quatro zonas: Belém, Alcântara, Centro e Parque das Nações',
    zonas: { alc: 'Alcântara', bel: 'Belém', cen: 'Centro', par: 'Parque das Nações' },
    modos: [['🚶', 'A pé'], ['🚌', 'Transportes'], ['🚗', 'Uber']], perto: [10, 0],
    sitios: [
      { n: 'Mosteiro dos Jerónimos', ic: '⛪', z: 'bel', t: 60, c: 9, e: 2 },
      { n: 'Pastel de Belém no jardim', ic: '🥧', z: 'bel', t: 30, c: 2, e: 1 },
      { n: 'Castelo de São Jorge', ic: '🏰', z: 'cen', t: 90, c: 9, e: 2 },
      { n: 'Miradouro e Baixa', ic: '🌇', z: 'cen', t: 30, c: 0, e: 1 },
      { n: 'Oceanário', ic: '🐠', z: 'par', t: 120, c: 25, e: 4 },
      { n: 'Teleférico', ic: '🚡', z: 'par', t: 30, c: 8, e: 1 } ],
    viagens: [
      ['alc', 'bel', [50, 0], [30, 2], [10, 6]], ['alc', 'cen', [60, 0], [30, 2], [20, 8]], ['bel', 'cen', null, [40, 2], [20, 10]],
      ['cen', 'par', null, [40, 2], [20, 10]], ['alc', 'par', null, [60, 2], [30, 14]], ['bel', 'par', null, [70, 2], [30, 16]] ],
    criterios: ['voto', 'estrelas'],
    folha: [['Gastámos ______ €, demorámos ______ minutos e juntámos ______ estrelas.', 0], ['Valeu a pena? Onde pagaram para poupar tempo, ou gastaram tempo para poupar dinheiro?', 3]],
    debate: ['Quem gastou mais teve um dia melhor?', 'Onde é que valeu a pena pagar para ganhar tempo?', 'O que mudavam se tivessem só 30 €? E se tivessem mais uma hora?', 'Que dia poluiu menos?'],
    fonte: 'Entradas para jovens de 19 anos, arredondadas: Museus e Monumentos de Portugal, Castelo de São Jorge e Oceanário (2026). Teleférico e pastel: aproximados. Tempos e transportes: cálculo próprio a partir de Carris, Metropolitano de Lisboa e Rome2Rio (2026). Uber: estimativa a partir do preço dos táxis. Mapa simplificado, elaboração própria.' },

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

  { id: 'mochila-pela-europa', folga: 1, ano: 7, nivel: 'Fácil', ic: '🎒', t: 'De mochila pela Europa', d: 'O Rui sai de Lisboa de comboio e tem quatro missões. Clima, relevo, latitude e União Europeia: o que aprenderam diz-lhe para onde ir.',
    cad: ['loc-ue', 'loc-conhecer', 'loc-latitude', 'bio-temperados', 'rel-mundo'], tipo: 'escolha', missoes: 1,
    historia: ['O Rui tem **18 anos** e vai viajar pela **Europa** de comboio, a partir de Lisboa.', 'Tem **quatro missões**, por ordem: 1, 2, 3 e 4. Em cada uma visita uma cidade.'],
    pede: 'Por onde passa o Rui?',
    regras: ['Em cada missão há **duas cidades certas** e duas erradas. Risquem as erradas.', 'Das duas certas, escolham **uma**. Olhem para o mapa: a viagem deve ser **a mais curta** possível.', 'Exemplo: na missão «uma cidade de Espanha», Sevilha e Barcelona estavam certas. Para quem vem de Lisboa e segue para Marselha, Barcelona fica no caminho.'],
    fig: 'europa', figAlt: 'Mapa da Europa com 16 cidades e as linhas de latitude de 40° a 60° norte', partida: [-9.14, 38.72],
    partes: [
      { id: 'm1', n: '1. Uma cidade com verão quente e seco e inverno suave', min: 1, max: 1, curta: 1, porque: 'Roma e Atenas têm clima mediterrânico, como Lisboa.', ops: [
        { id: 'atenas', n: 'Atenas', g: [23.73, 37.98], certo: 1 }, { id: 'dublin', n: 'Dublin', g: [-6.26, 53.35] }, { id: 'roma', n: 'Roma', g: [12.5, 41.9], certo: 1 }, { id: 'varsovia', n: 'Varsóvia', g: [21.01, 52.23] } ] },
      { id: 'm2', n: '2. A capital de um país fora da União Europeia', min: 1, max: 1, curta: 1, porque: 'A Suíça (Berna) nunca entrou na União Europeia. O Reino Unido (Londres) saiu em 2020.', ops: [
        { id: 'berna', n: 'Berna', g: [7.45, 46.95], certo: 1 }, { id: 'bruxelas', n: 'Bruxelas', g: [4.35, 50.85] }, { id: 'londres', n: 'Londres', g: [-0.13, 51.51], certo: 1 }, { id: 'praga', n: 'Praga', g: [14.42, 50.09] } ] },
      { id: 'm3', n: '3. A capital de um país com montanhas dos Alpes', min: 1, max: 1, curta: 1, porque: 'Os Alpes passam pela Áustria (Viena) e pela Eslovénia (Liubliana). Os Países Baixos e a Dinamarca são planos.', ops: [
        { id: 'amesterdao', n: 'Amesterdão', g: [4.9, 52.37] }, { id: 'copenhaga', n: 'Copenhaga', g: [12.57, 55.68] }, { id: 'liubliana', n: 'Liubliana', g: [14.51, 46.05], certo: 1 }, { id: 'viena', n: 'Viena', g: [16.37, 48.21], certo: 1 } ] },
      { id: 'm4', n: '4. Uma cidade a norte dos 55° N, onde no verão anoitece muito tarde', min: 1, max: 1, curta: 1, porque: 'Estocolmo e Helsínquia ficam perto dos 60° N. Quanto maior a latitude, mais compridos são os dias de verão.', ops: [
        { id: 'estocolmo', n: 'Estocolmo', g: [18.07, 59.33], certo: 1 }, { id: 'helsinquia', n: 'Helsínquia', g: [24.94, 60.17], certo: 1 }, { id: 'madrid', n: 'Madrid', g: [-3.7, 40.42] }, { id: 'paris', n: 'Paris', g: [2.35, 48.86] } ] } ],
    criterios: ['missoes', 'voto'],
    folha: [['Como sabiam a resposta de cada missão?', 3]],
    debate: ['Que missão foi a mais difícil?', 'Em que países da viagem se paga em euros?', 'Se o Rui fizesse a viagem em janeiro, onde teria mais frio?'],
    fonte: 'Mapa: Natural Earth. Distâncias em linha reta, cálculo próprio.' },

  { id: 'joao-em-bruxelas', ano: 8, nivel: 'Médio', ic: '🧳', t: 'O João vai a Bruxelas', d: 'De Lisboa a Bruxelas sem avião nem boleias, com 220 € e 36 horas. Comboio, autocarro ou carro alugado?',
    cad: ['tra-escolha', 'tra-modos', 'tra-redes', 'tra-impactes'], tipo: 'percurso', mapa: { o: -15.5, n: 53.5, w: 860, s: 36 },
    historia: ['O João está em **Lisboa**. O irmão faz anos em **Bruxelas** e o jantar é na **terça-feira às 20 horas**.', 'Sai na **segunda-feira às 8 horas**, com **{max} €**.'],
    pede: 'Que caminho faz o João?',
    regras: ['Tem **36 horas** e **{max} €**. Se chegar cedo, vê a cidade.', 'Tem **medo de andar de avião** e **não anda de boleia** com estranhos.', 'Pode alugar carro, mas **o carro não pode sair de Espanha**.', 'Usa pelo menos **2 transportes diferentes** e, em cada mudança, espera **1 hora**.'],
    de: 'lisboa', para: 'bruxelas', max: 220, passo: 10, un: '€', meios: 2, espera: 60, limite: 2160,
    /* no: o nome no mapa, quando dois lugares estão colados ('' é o que fica sem nome). */
    sitios: { lisboa: { n: 'Lisboa', g: [-9.14, 38.72] }, elvas: { n: 'Elvas', g: [-7.16, 38.88], no: 'Elvas e Badajoz' }, badajoz: { n: 'Badajoz', g: [-6.97, 38.88], no: '' }, madrid: { n: 'Madrid', g: [-3.7, 40.42] }, barcelona: { n: 'Barcelona', g: [2.17, 41.39] },
      irun: { n: 'Irún', g: [-1.79, 43.34], no: 'Irún e Hendaye' }, hendaye: { n: 'Hendaye', g: [-1.77, 43.36], no: '' }, paris: { n: 'Paris', g: [2.35, 48.86] }, bruxelas: { n: 'Bruxelas', g: [4.35, 50.85] } },
    /* O último valor é a regra que a ligação quebra: estão lá de propósito, para os alunos darem por elas. */
    ligacoes: [
      ['lm', 'lisboa', 'madrid', 'autocarro', 'FlixBus', 480, 30],
      ['le', 'lisboa', 'elvas', 'autocarro', 'Rede Expressos', 180, 20],
      ['lb', 'lisboa', 'bruxelas', 'aviao', 'Avião', 180, 90, 'O João tem medo de andar de avião.'],
      ['eb', 'elvas', 'badajoz', 'taxi', 'Táxi', 30, 20],
      ['bm', 'badajoz', 'madrid', 'comboio', 'Comboio', 300, 30],
      ['bi', 'badajoz', 'irun', 'carro', 'Carro alugado', 420, 80],
      ['mb1', 'madrid', 'barcelona', 'comboio', 'Comboio AVE', 180, 50],
      ['mb2', 'madrid', 'barcelona', 'autocarro', 'Autocarro', 480, 30],
      ['mi1', 'madrid', 'irun', 'comboio', 'Comboio', 420, 50],
      ['mi2', 'madrid', 'irun', 'carro', 'Carro alugado', 300, 70],
      ['bp1', 'barcelona', 'paris', 'comboio', 'Comboio TGV', 420, 90],
      ['bp2', 'barcelona', 'paris', 'autocarro', 'FlixBus', 840, 50],
      ['bp3', 'barcelona', 'paris', 'carro', 'Carro alugado', 600, 130, 'O carro alugado não pode sair de Espanha.'],
      ['ih', 'irun', 'hendaye', 'comboio', 'Comboio local', 30, 5],
      ['hp', 'hendaye', 'paris', 'comboio', 'Comboio TGV', 300, 60],
      ['pb1', 'paris', 'bruxelas', 'comboio', 'Eurostar', 90, 60],
      ['pb2', 'paris', 'bruxelas', 'autocarro', 'FlixBus', 240, 20],
      ['pb3', 'paris', 'bruxelas', 'boleia', 'Boleia', 180, 15, 'O João não anda de boleia com estranhos.']
    ],
    criterios: ['voto', 'rapido', 'barato'],
    folha: [['Gastámos ______ € e demorámos ______ horas. Valeu a pena, porque', 4], ['Que ligações não podiam usar? Porquê?', 3]], paises: 'Portugal, Espanha, França e Bélgica',
    debate: ['Quanto custou cada hora que ganharam?', 'O caminho mais barato cumpria as regras todas?', 'Quantas fronteiras atravessou? Alguém lhe pediu o passaporte?', 'Que caminho poluiu menos? E se fosse de avião?'],
    fonte: 'Tempos e preços aproximados e arredondados para o jogo, a partir de Rome2Rio, Omio, SNCF, Eurostar, CheckMyBus e guias de viagem (2026). Os preços mudam todos os dias. Carro e boleia: estimativas. Mapa: Natural Earth.' },

  { id: 'procurar-casa', ano: 8, nivel: 'Médio', ic: '🏠', t: 'Procurar casa', d: 'Uma família, 1300 € por mês e cinco sítios para viver. Perto e apertado, ou longe e com espaço?',
    cad: ['fix-aml', 'fix-problemas', 'fix-urbanizacao', 'tra-escolha'], tipo: 'escolha', ordem: 1,
    historia: ['A **Sara** trabalha no centro de Lisboa. O **Miguel** trabalha no Parque das Nações. Têm dois filhos, de 8 e de 14 anos.', 'Podem gastar **{max} € por mês** na renda, nos transportes e num extra.'],
    pede: 'Onde vai viver esta família?',
    regras: ['Não podem gastar mais de **{max} €** por mês.', 'Nas viagens, os minutos são **só para ir**. Contem também a volta.', 'Decidam **o que é mais importante** e só depois escolham.', 'No fim, o porta-voz diz quanto gastam, quanto tempo perdem em viagens e **se vale a pena**.'],
    max: 1300, passo: 50, un: '€', fig: 'casas', figAlt: 'Mapa de Lisboa e arredores com os cinco sítios para viver e os dois sítios de trabalho',
    contas: { linhas: ['Renda', 'Transportes', 'Extra'], frases: ['Sobram: {max} − ______ = ______ € por mês.', 'Viagens: Sara ______ + Miguel ______ = ______ minutos. Com a volta (× 2): ______ minutos por dia.'] },
    partes: [{ id: 'razao', n: 'O mais importante é…', caixa: 'O mais importante', razao: 1, min: 1, max: 1, ops: [
      { id: 'r-tempo', ic: '⏰', n: 'Perder pouco tempo' }, { id: 'r-espaco', ic: '🛏️', n: 'Um quarto para cada filho' }, { id: 'r-poupar', ic: '💶', n: 'Poupar dinheiro' }, { id: 'r-lazer', ic: '🌳', n: 'Ter praia ou natureza' } ] },
      { id: 'casa', n: 'O sítio', caixa: 'Sítio', letra: 1, min: 1, max: 1, colunas: ['Renda do T2', 'Renda do T3', 'Com passe: Sara e Miguel (min)', 'De carro: Sara e Miguel (min)', 'Ali perto há…'], ops: [
      { id: 'lis', n: 'Lisboa', v: ['1050 €', '1400 €', '20 e 40', '20 e 30', 'Museus e o rio'] },
      { id: 'ama', n: 'Amadora', v: ['800 €', '1050 €', '30 e 50', '30 e 30', 'Muitas lojas'] },
      { id: 'alm', n: 'Almada', v: ['800 €', '1100 €', '40 e 70', '40 e 40', 'Praias grandes'] },
      { id: 'bar', n: 'Barreiro', v: ['700 €', '950 €', '50 e 70', '50 e 40', 'O rio e o barco'] },
      { id: 'sin', n: 'Sintra', v: ['700 €', '900 €', '60 e 70', '50 e 50', 'Serra e floresta'] } ] },
      { id: 'tam', n: 'O tamanho da casa', caixa: 'Tamanho', min: 1, max: 1, ops: [
      { id: 't2', ic: '🛏️', n: 'T2', d: 'Os irmãos dormem no mesmo quarto.', c: { lis: 1050, ama: 800, alm: 800, bar: 700, sin: 700 } },
      { id: 't3', ic: '🛋️', n: 'T3', d: 'Um quarto para cada irmão.', c: { lis: 1400, ama: 1050, alm: 1100, bar: 950, sin: 900 } } ] },
      { id: 'transp', n: 'Os transportes', caixa: 'Transportes', min: 1, max: 1, ops: [
      { id: 'passe', ic: '🚆', n: 'Dois passes', sim: 'Os filhos não pagam.', nao: 'Demora mais.', c: 80, t: { lis: 120, ama: 160, alm: 220, bar: 240, sin: 260 } },
      { id: 'carro', ic: '🚗', n: 'Carro', sim: 'Também serve ao domingo.', nao: 'Polui mais.', c: 300, t: { lis: 100, ama: 120, alm: 160, bar: 180, sin: 200 } } ] },
      { id: 'extra', n: 'O extra', caixa: 'Extra', tres: 1, min: 1, max: 1, ops: [
      { id: 'nada', ic: '🐖', n: 'Nada', d: 'Guardam o que sobra.', c: 0 },
      { id: 'desporto', ic: '🏊', n: 'Desporto', d: 'Para os dois filhos.', c: 50 },
      { id: 'ferias', ic: '🏖️', n: 'Férias', d: 'Guardar para o verão.', c: 100 } ] }],
    criterios: ['voto'],
    folha: [['Gastamos ______ € por mês e as viagens levam ______ minutos por dia. Vale a pena, porque', 5], ['Do que é que a família teve de desistir?', 4], ['Que outra solução discutiram? Porque não a escolheram?', 4]],
    debate: ['Quanto se poupa na renda por viver mais longe? E quanto tempo se perde?', 'O carro compensa? Em que sítios?', 'Porque é que as casas são mais caras em Lisboa?', 'E se um deles pudesse trabalhar em casa?'],
    fonte: 'Rendas: INE, valor mediano por m² dos novos contratos, julho de 2025 a junho de 2026, para casas de 60 m² (T2) e 80 m² (T3), arredondado a 50 €. Cada valor é o de todo o município. Passes: Navegante metropolitano (2026), grátis até aos 23 anos. Tempos e custo do carro: estimativas para o jogo. Mapa: CAOP (DGT), simplificado.' },

  { id: 'o-mar-e-de-todos', ano: 8, nivel: 'Fácil', ic: '🐟', t: 'O mar é de todos', d: 'Cada grupo tem um barco e decide em segredo quanto pesca. Será que o peixe chega para cinco anos?',
    cad: ['pes-impactes', 'pes-sustentavel', 'pes-fatores'], tipo: 'mar', cada: 20, anos5: 5, conversa: 2,
    historia: ['Cada grupo tem **um barco de pesca**. Todos pescam no **mesmo mar**.', 'O jogo dura **5 anos**. Em cada ano, cada grupo decide **em segredo** quanto pesca.'],
    pede: 'Quanto pescam este ano?',
    regras: ['No início há **20 toneladas de peixe por grupo**.', 'O peixe que fica no mar tem crias: no ano seguinte há **o dobro**. Nunca há mais do que no início.', 'Se quiserem pescar mais do que há, repartem o que houver e o **peixe acaba**.', 'No fim do 2.º ano, os grupos têm **3 minutos** para falarem todos.'],
    escolhas: [['Pescar pouco', 5], ['Pescar algum', 10], ['Pescar bastante', 15], ['Pescar muito', 20]],
    criterios: ['mar'],
    folha: [['O que combinaram no fim do 2.º ano? Todos cumpriram?', 2], ['Se jogassem outra vez, o que faziam de outra maneira? Porquê?', 3]],
    debate: ['Porque é que é difícil pescar pouco, quando não se sabe o que os outros fazem?', 'O que mudou depois de falarem?', 'Quem devia fazer as regras do mar? E quem as fazia cumprir?', 'Que outras coisas são de todos e se podem gastar?'],
    fonte: 'Jogo com números inventados, elaboração própria, a partir da ideia da «tragédia dos comuns» (G. Hardin, 1968).' },

  { id: 'a-quinta', ano: 8, nivel: 'Fácil', ic: '🚜', t: 'A quinta', d: 'Quatro campos, pouca água e pouco dinheiro. O que plantam os grupos? E se o verão for seco?',
    cad: ['agr-fatores', 'agr-culturas', 'agr-portugal', 'agr-sustentavel'], tipo: 'escolha', ordem: 1,
    historia: ['A **Rita** tem uma quinta no sul do país, com **4 campos** iguais.', 'Tem **{max} mil euros** para gastar e **12 depósitos de água** para a rega.'],
    pede: 'O que planta a Rita em cada campo?',
    regras: ['Escolham **uma cultura para cada campo**. Podem repetir.', 'Não podem gastar mais de **{max} mil euros** nem de **12 depósitos de água**.', 'O lucro é o que ganham **menos** o que gastam.', 'Pensem também num **verão seco**. No fim vão ver o que acontece.', 'No fim, o porta-voz explica as contas e a escolha.'],
    max: 12, passo: 1, un: 'mil €', agua: 12,
    partes: [{ id: 'razao', n: 'O mais importante é…', caixa: 'O mais importante', razao: 1, min: 1, max: 1, ops: [
      { id: 'r-lucro', ic: '💶', n: 'Ganhar muito' }, { id: 'r-seguro', ic: '🛡️', n: 'Não correr riscos' }, { id: 'r-agua', ic: '💧', n: 'Poupar água' }, { id: 'r-varias', ic: '🌈', n: 'Ter várias culturas' } ] },
      { id: 'c1', n: 'Campo 1', caixa: 'Campo 1', nd: 'As culturas', letra: 1, min: 1, max: 1, colunas: ['Gasto (mil €)', 'Água (depósitos)', 'Ganho num ano normal (mil €)', 'O que se sabe'], ops: [
      { id: 'c1-trigo', ic: '🌾', n: 'Trigo', v: ['1', '1', '3', 'Vive da chuva.'], c: 1, a: 1, g: [3, 2] },
      { id: 'c1-oliv', ic: '🫒', n: 'Oliveiras', v: ['2', '1', '4', 'Aguentam o calor.'], c: 2, a: 1, g: [4, 4] },
      { id: 'c1-vinha', ic: '🍇', n: 'Vinha', v: ['3', '2', '7', 'Dá-se bem no verão seco.'], c: 3, a: 2, g: [7, 5] },
      { id: 'c1-laranja', ic: '🍊', n: 'Laranjeiras', v: ['3', '3', '8', 'Precisam de rega.'], c: 3, a: 3, g: [8, 4] },
      { id: 'c1-milho', ic: '🌽', n: 'Milho', v: ['2', '4', '8', 'Bebe muito no verão.'], c: 2, a: 4, g: [8, 2] },
      { id: 'c1-tomate', ic: '🍅', n: 'Tomate', v: ['4', '4', '11', 'Vende-se à fábrica.'], c: 4, a: 4, g: [11, 4] },
      { id: 'c1-abacate', ic: '🥑', n: 'Abacate', v: ['4', '5', '13', 'Vem de climas húmidos.'], c: 4, a: 5, g: [13, 1] } ] },
      { id: 'c2', n: 'Campo 2', caixa: 'Campo 2', repete: 1, letra: 1, colunas: [], min: 1, max: 1, ops: [
      { id: 'c2-trigo', ic: '🌾', n: 'Trigo', c: 1, a: 1, g: [3, 2] },
      { id: 'c2-oliv', ic: '🫒', n: 'Oliveiras', c: 2, a: 1, g: [4, 4] },
      { id: 'c2-vinha', ic: '🍇', n: 'Vinha', c: 3, a: 2, g: [7, 5] },
      { id: 'c2-laranja', ic: '🍊', n: 'Laranjeiras', c: 3, a: 3, g: [8, 4] },
      { id: 'c2-milho', ic: '🌽', n: 'Milho', c: 2, a: 4, g: [8, 2] },
      { id: 'c2-tomate', ic: '🍅', n: 'Tomate', c: 4, a: 4, g: [11, 4] },
      { id: 'c2-abacate', ic: '🥑', n: 'Abacate', c: 4, a: 5, g: [13, 1] } ] },
      { id: 'c3', n: 'Campo 3', caixa: 'Campo 3', repete: 1, letra: 1, colunas: [], min: 1, max: 1, ops: [
      { id: 'c3-trigo', ic: '🌾', n: 'Trigo', c: 1, a: 1, g: [3, 2] },
      { id: 'c3-oliv', ic: '🫒', n: 'Oliveiras', c: 2, a: 1, g: [4, 4] },
      { id: 'c3-vinha', ic: '🍇', n: 'Vinha', c: 3, a: 2, g: [7, 5] },
      { id: 'c3-laranja', ic: '🍊', n: 'Laranjeiras', c: 3, a: 3, g: [8, 4] },
      { id: 'c3-milho', ic: '🌽', n: 'Milho', c: 2, a: 4, g: [8, 2] },
      { id: 'c3-tomate', ic: '🍅', n: 'Tomate', c: 4, a: 4, g: [11, 4] },
      { id: 'c3-abacate', ic: '🥑', n: 'Abacate', c: 4, a: 5, g: [13, 1] } ] },
      { id: 'c4', n: 'Campo 4', caixa: 'Campo 4', repete: 1, letra: 1, colunas: [], min: 1, max: 1, ops: [
      { id: 'c4-trigo', ic: '🌾', n: 'Trigo', c: 1, a: 1, g: [3, 2] },
      { id: 'c4-oliv', ic: '🫒', n: 'Oliveiras', c: 2, a: 1, g: [4, 4] },
      { id: 'c4-vinha', ic: '🍇', n: 'Vinha', c: 3, a: 2, g: [7, 5] },
      { id: 'c4-laranja', ic: '🍊', n: 'Laranjeiras', c: 3, a: 3, g: [8, 4] },
      { id: 'c4-milho', ic: '🌽', n: 'Milho', c: 2, a: 4, g: [8, 2] },
      { id: 'c4-tomate', ic: '🍅', n: 'Tomate', c: 4, a: 4, g: [11, 4] },
      { id: 'c4-abacate', ic: '🥑', n: 'Abacate', c: 4, a: 5, g: [13, 1] } ] }],
    criterios: ['voto', 'normal', 'seco'],
    folha: [['O nosso lucro é ______ mil €. Escolhemos estas culturas, porque', 3], ['E se quase não chover no verão? O que acontece à quinta?', 2]],
    debate: ['Quem perdeu mais com o verão seco? Porquê?', 'É boa ideia plantar o mesmo nos quatro campos?', 'Que culturas são mais certas para o sul de Portugal?', 'De onde vem a água da rega? Quem mais precisa dela?'],
    fonte: 'Valores inventados para o jogo, elaboração própria.' },

  { id: 'a-expedicao', ano: 7, nivel: 'Médio', ic: '🏔️', t: 'A expedição', d: 'Da floresta quente ao cume com neve, em cinco dias. O que levam numa mochila de 10 kg?',
    cad: ['rel-formas', 'rel-perfil', 'cli-elementos'], tipo: 'escolha',
    historia: ['Um grupo de amigos vai subir uma montanha, dos **2000 m** aos **6000 m**. A viagem dura **5 dias**.', 'No sopé estão **22 °C**. A temperatura desce **6 °C por cada 1000 m**.'],
    pede: 'O que levam na mochila?',
    regras: ['A mochila só pode ter **{max} kg**.', 'Calculem a **temperatura de cada dia** e escrevam-na na folha.', 'Leiam o que se sabe de cada dia e pensem no que faz falta.', 'Começam com **20 de energia**. Quem não vai preparado perde energia.'],
    max: 10, passo: 1, un: 'kg', largo: 1, fig: 'montanha', figAlt: 'Perfil de uma montanha com cinco dias de subida: 2000, 3000, 4000, 5000 e 6000 metros',
    partes: [{ id: 'mochila', n: 'As coisas para levar', caixa: 'Na mochila', tres: 1, min: 1, max: 11, ops: [
      { id: 'imp', ic: '🧥', n: 'Impermeável', c: 1 }, { id: 'saco', ic: '🛌', n: 'Saco-cama quente', c: 2 }, { id: 'casaco', ic: '🧤', n: 'Casaco e luvas', c: 2 },
      { id: 'comida', ic: '🍫', n: 'Comida extra', c: 3 }, { id: 'agua', ic: '💧', n: 'Água extra', c: 3 }, { id: 'fogao', ic: '🔥', n: 'Fogão', c: 2 },
      { id: 'oculos', ic: '🕶️', n: 'Óculos e protetor', c: 1 }, { id: 'bastoes', ic: '🥢', n: 'Bastões', c: 1 }, { id: 'farmacia', ic: '🩹', n: 'Estojo médico', c: 1 },
      { id: 'lanterna', ic: '🔦', n: 'Lanterna', c: 1 }, { id: 'foto', ic: '📷', n: 'Máquina fotográfica', c: 1 } ] }],
    inicio: 20, medida: 'Energia', anos: [
      { ic: '🌧️', t: 'Dia 1, 2000 m: 22 °C na floresta', d: 'Está quente, mas chove o dia todo. O impermeável salva a roupa.', base: 4, perde: {}, protege: { imp: 4 } },
      { ic: '🥾', t: 'Dia 2, 3000 m: 16 °C e muita lama', d: 'A subida é longa. Quem levou comida e bastões cansa-se menos.', base: 4, perde: {}, protege: { comida: 3, bastoes: 2 } },
      { ic: '☀️', t: 'Dia 3, 4000 m: 10 °C e nenhuma sombra', d: 'Não há nascentes e o sol queima. Valem a água, os óculos e o protetor.', base: 5, perde: {}, protege: { agua: 4, oculos: 2 } },
      { ic: '🌙', t: 'Dia 4, 5000 m: 4 °C de dia, muito menos à noite', d: 'Gela durante a noite. O saco-cama aquece mais do que o casaco ou o fogão.', base: 7, perde: {}, protege: { saco: 4, casaco: 2, fogao: 2 } },
      { ic: '❄️', t: 'Dia 5, 6000 m: 2 °C negativos no cume', d: 'Saem de noite, com vento e neve. O casaco é o que mais conta. A lanterna, a comida e o estojo médico ajudam.', base: 7, perde: {}, protege: { casaco: 4, farmacia: 2, lanterna: 2, comida: 2 } } ],
    criterios: ['energia', 'voto'],
    dias: ['Floresta, chuva', 'Subida, lama', 'Sem água nem sombra', 'Noite gelada', 'Cume, vento e neve'],
    folha: [['Levamos ______ kg. O que é que não pode faltar? Porquê?', 3], ['O que deixaram para trás? O que pode correr mal?', 2]],
    debate: ['Porque é que faz mais frio no cume, se está mais perto do Sol?', 'O que levaram que não serviu para nada?', 'E se a montanha ficasse em Portugal? O que mudava?'],
    fonte: 'Montanha e valores inventados, elaboração própria. A descida de cerca de 6 °C por cada 1000 m é a média habitual.' },

  { id: 'a-fabrica', ano: 8, nivel: 'Médio', ic: '🏭', t: 'Onde pôr a fábrica?', d: 'Uma fábrica de conservas, cinco sítios e 8 milhões de euros. Quem ganha e quem perde com cada escolha?',
    cad: ['ind-localizacao', 'ind-impactes', 'ind-sustentavel'], tipo: 'escolha',
    historia: ['Uma empresa vai abrir uma **fábrica de conservas de peixe**, com 120 empregos.', 'Tem **{max} milhões de euros** para o terreno e para **duas medidas**.'],
    pede: 'Onde fica a fábrica? E que duas medidas tomam?',
    regras: ['Escolham **um sítio** e **duas medidas**.', 'Não podem gastar mais de **{max} milhões de euros**.', 'Uma fábrica precisa de peixe, água, trabalhadores e boas estradas.', 'Pensem em quem lá trabalha **e em quem mora ao lado**.'],
    max: 8, passo: 1, un: 'M€', largo: 1, fig: 'fabrica', figAlt: 'Mapa inventado com mar e porto a oeste, um rio, uma vila, uma autoestrada, uma serra e cinco sítios, de A a E',
    partes: [{ id: 'sitio', n: 'O sítio', min: 1, max: 1, colunas: ['Terreno', 'Porto', 'Trabalhadores', 'O que há ao lado'], ops: [
      { id: 'a', n: 'Sítio A', v: ['4 M€', 'Ao lado', 'A 5 km', 'Um sapal com aves'], c: 4, ef: { luc: 3, emp: 1, amb: -3 } },
      { id: 'b', n: 'Sítio B', v: ['4 M€', 'A 5 km', 'Ao lado', 'Casas e uma escola'], c: 4, ef: { luc: 1, emp: 4, amb: -1, mor: -3 } },
      { id: 'c', n: 'Sítio C', v: ['5 M€', 'A 8 km', 'A 3 km', 'A autoestrada'], c: 5, ef: { luc: 3, emp: 1, amb: -1, mor: -1 } },
      { id: 'd', n: 'Sítio D', v: ['2 M€', 'A 14 km', 'A 9 km', 'Floresta e serra'], c: 2, ef: { luc: -1, emp: -1, amb: -2, mor: 2 } },
      { id: 'e', n: 'Sítio E', v: ['3 M€', 'A 9 km', 'A 7 km', 'Outras fábricas'], c: 3, ef: { luc: 1, emp: -1, mor: 1 } } ] },
      { id: 'med', n: 'As medidas', caixa: 'Medidas', tres: 1, min: 2, max: 2, ops: [
      { id: 'filt', ic: '💨', n: 'Filtros nas chaminés', d: 'Menos fumo e cheiro.', c: 2, ef: { amb: 2, mor: 1 } },
      { id: 'etar', ic: '🚰', n: 'Tratar a água suja', d: 'Rio e mar limpos.', c: 2, ef: { amb: 3 } },
      { id: 'arv', ic: '🌳', n: 'Barreira de árvores', d: 'Abafa o barulho.', c: 1, ef: { amb: 1, mor: 1 } },
      { id: 'bus', ic: '🚌', n: 'Autocarro da fábrica', d: 'Traz gente de longe.', c: 1, ef: { emp: 2 } },
      { id: 'sol', ic: '☀️', n: 'Painéis solares', d: 'Energia limpa e barata.', c: 3, ef: { luc: 2, amb: 2 } },
      { id: 'form', ic: '🎓', n: 'Cursos de formação', d: 'Trabalham melhor.', c: 2, ef: { luc: 1, emp: 2 } } ] }],
    indicadores: [['luc', 'Lucro', 3], ['emp', 'Emprego', 3], ['amb', 'Ambiente', 3], ['mor', 'Moradores', 3]],
    criterios: ['voto', 'pontos', 'iguais'],
    folha: [['Gastamos ______ M€. Escolhemos este sítio, porque', 2], ['Porque escolheram estas duas medidas?', 2], ['Quem pode não gostar da vossa escolha? O que lhe diziam?', 1]],
    debate: ['Quem ganha e quem perde com a vossa escolha?', 'Porque é que muitas fábricas de conservas nasceram junto aos portos?', 'E se fosse uma fábrica de pão? O sítio era o mesmo?', 'Quem devia decidir: a empresa, a câmara ou os moradores?'],
    fonte: 'Mapa, preços e efeitos inventados, elaboração própria.' },

  { id: 'aldeia-facil', ano: 7, nivel: 'Fácil', par: ['aldeia-nova'], grupo: 'Onde construir a aldeia?', ic: '🏘️', t: 'Um sítio para a aldeia', d: 'Cinco sítios no mapa. Os grupos escolhem um e veem o que acontece às famílias. No nível difícil há também uma obra.',
    cad: ['rel-formas', 'rel-representacao', 'rio-leitos', 'rio-acao', 'lit-gestao', 'lit-avanco'], tipo: 'escolha',
    historia: ['**100 famílias** vão construir uma aldeia nova.', 'O mapa mostra cinco sítios: **A, B, C, D e E**.'],
    pede: 'Onde vão viver?',
    regras: ['Decidam **o que é mais importante** para vocês.', 'Escolham **um sítio** e olhem bem para o mapa.', 'No fim, o porta-voz defende a escolha à frente da turma.'],
    fig: 'aldeia-facil', figAlt: 'Mapa inventado com mar a oeste, um rio a norte, uma serra a este, uma floresta, estradas e cinco sítios, de A a E',
    partes: [{ id: 'razao', n: 'O mais importante é…', caixa: 'O mais importante', razao: 1, min: 1, max: 1, ops: [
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
    folha: [['Porque escolheram este sítio?', 4], ['O que pode correr mal?', 3]],
    debate: ['Que perigo é que o mapa já mostrava?', 'Porque é bom viver perto de um rio? E porque é perigoso?', 'Agora que sabem o que aconteceu, mudavam de sítio?'],
    fonte: 'Mapa e valores inventados, elaboração própria.' },

  { id: 'bairro-facil', folga: 1, ano: 8, nivel: 'Fácil', par: ['melhorar-o-bairro'], grupo: 'Se mandasses no bairro', ic: '🏙️', t: 'Três ideias para o bairro', d: 'Há seis projetos e só se podem fazer três. A turma vota na melhor escolha. No nível difícil há preços e contas.',
    cad: ['fix-problemas', 'fix-solucoes'], tipo: 'escolha',
    historia: ['O bairro tem **casas caras**, **trânsito**, **poucos jardins** e **idosos sozinhos**.', 'A câmara só pode fazer **três projetos**.'],
    pede: 'Que três projetos escolhem?',
    regras: ['Decidam **quem precisa mais de ajuda**.', 'Escolham **três projetos**.', 'O porta-voz explica à turma **o que ficou de fora**.'],
    partes: [{ id: 'razao', n: 'Quem precisa mais de ajuda?', caixa: 'Quem precisa mais', razao: 1, min: 1, max: 1, ops: [
      { id: 'r-casa', ic: '🔑', n: 'Quem não consegue pagar casa' }, { id: 'r-idosos', ic: '👵', n: 'Os idosos sozinhos' }, { id: 'r-jovens', ic: '🎒', n: 'As crianças e os jovens' }, { id: 'r-longe', ic: '⏱️', n: 'Quem trabalha longe' } ] },
      { id: 'proj', n: 'Os projetos', min: 3, max: 3, ops: [
      { id: 'casas', ic: '🏠', n: 'Casas a preços baixos', sim: 'Rendas que se podem pagar.', nao: 'Ocupam o descampado.' },
      { id: 'metro', ic: '🚇', n: 'Estação de metro', sim: 'Chega-se depressa a todo o lado.', nao: 'Anos de obras e barulho.' },
      { id: 'jardim', ic: '🌳', n: 'Jardim', sim: 'Sombra e parque infantil.', nao: 'Gasta muita água.' },
      { id: 'centro', ic: '👵', n: 'Centro de dia', sim: 'Companhia e refeições.', nao: 'Só serve os mais velhos.' },
      { id: 'campo', ic: '⚽', n: 'Campo de jogos', sim: 'Desporto grátis.', nao: 'Barulho até à noite.' },
      { id: 'lixo', ic: '♻️', n: 'Mais ecopontos', sim: 'Ruas limpas.', nao: 'Tiram lugares aos carros.' } ] }],
    criterios: ['voto'],
    folha: [['Porque escolheram estes três?', 6], ['O que ficou de fora? Porquê?', 4]],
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

  { id: 'aldeia-nova', folha: [['Porque escolheram este sítio e esta obra?', 3], ['O que pode correr mal?', 2]], ano: 7, nivel: 'Difícil', ic: '🏘️', t: 'Onde construir a aldeia?', d: 'Cem famílias procuram um sítio para viver. Leem o mapa, escolhem e veem o que acontece em 10 anos.',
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

  { id: 'melhorar-o-bairro', folga: 1, folha: [['Porque escolheram estes projetos?', 5], ['O que ficou de fora? Porquê?', 4]], ano: 8, nivel: 'Difícil', ic: '🏙️', t: 'Se mandasses no bairro', d: 'O bairro tem problemas e 10 milhões de euros. Em que é que os grupos os gastam?',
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
  estrelas: { n: 'Mais estrelas', f: 'Ganha o dia com **mais estrelas**. Se houver empate, ganha quem **gastou menos**.' },
  missoes: { n: 'Mais missões', f: 'Ganha quem acertar em **mais missões**. Se houver empate, ganha a **viagem mais curta**.' },
  agua: { n: 'Menos água', f: 'Ganha o grupo que chega à aldeia com **menos água gasta**.' },
  pontos: { n: 'Mais pontos', f: 'Ganha o bairro com **mais pontos** no total.' },
  iguais: { n: 'Nenhum problema esquecido', f: 'Olhamos para o **pior resultado** de cada bairro. Ganha quem o tiver mais alto.' },
  normal: { n: 'Lucro num ano normal', f: 'Ganha quem tiver **mais lucro** num ano normal.' },
  seco: { n: 'Lucro num ano seco', f: 'Ganha quem tiver **mais lucro** no ano do verão seco.' },
  energia: { n: 'Mais energia', f: 'Ganha quem chegar ao cume com **mais energia**.' },
  mar: { n: 'Mais peixe', f: 'Ganha quem pescar **mais peixe** nos 5 anos. Mas, se no fim houver menos de **metade** do peixe do início, **ninguém ganha**.' },
  voto: { n: 'Votação da turma', f: 'No fim, cada grupo vota na **defesa mais convincente** de outro grupo. Ganha quem tiver mais votos.' }
};
var DES_MEIOS = { comboio: { n: 'Comboio', ic: '🚆', cor: '#8b1e3f' }, autocarro: { n: 'Autocarro', ic: '🚌', cor: '#2D5DA8' }, taxi: { n: 'Táxi', ic: '🚕', cor: '#C98A10' }, carro: { n: 'Carro', ic: '🚗', cor: '#C98A10' }, aviao: { n: 'Avião', ic: '✈️', cor: '#5b6b75' }, boleia: { n: 'Boleia', ic: '👍', cor: '#5b6b75' } };

/* Lisboa simplificada: margens desenhadas por pontos reais [longitude, latitude], com a mesma escala nos dois sentidos. */
var DES_LISBOA = {
  norte: [[-9.23, 38.6955], [-9.216, 38.6918], [-9.2057, 38.694], [-9.193, 38.6957], [-9.1757, 38.6992], [-9.16, 38.7028], [-9.1445, 38.7048], [-9.1363, 38.7066], [-9.1235, 38.7125], [-9.107, 38.724], [-9.0985, 38.733], [-9.0938, 38.752], [-9.092, 38.763], [-9.0905, 38.775], [-9.0915, 38.8]],
  sul: [[-9.23, 38.677], [-9.207, 38.679], [-9.18, 38.683], [-9.16, 38.6865], [-9.1475, 38.688], [-9.1445, 38.683], [-9.15, 38.66]],
  autocarro: [[-9.1735, 38.7035], [-9.1600, 38.7058], [-9.1450, 38.7068], [-9.1363, 38.7085], [-9.1240, 38.7142], [-9.1090, 38.7252], [-9.1010, 38.7345], [-9.0965, 38.7520], [-9.0950, 38.7630]]
};
DES_LISBOA.verde = [[-9.1450, 38.7061], [-9.1390, 38.7107], [-9.1385, 38.7139], [-9.1355, 38.7222], [-9.1340, 38.7371], [-9.1335, 38.7426], [-9.1415, 38.7486], [-9.1439, 38.7530]];
DES_LISBOA.marginal = DES_LISBOA.autocarro.slice(0, 3);
/* linhas: [id, cor, tipo]; nomes: [lugar, texto, dx, dy, alinhamento, 1 se é partida ou chegada, 2 se é outro nome grande]; legenda: [cor, texto, tipo]. tipo: tr (traços), pt (pontos) ou dp (linha dupla), para se distinguirem a preto e branco; o = { vb, cid, tejo, norte, esc } */
function desLisboa(linhas, nomes, legenda, o) {
  var K = 88, L = DES_LISBOA, P = function (p) { return [Math.round((p[0] + 9.205) * 86.87 * K), Math.round((38.782 - p[1]) * 111.2 * K)]; }, lin = function (l) { return 'M' + l.map(P).join('L'); }, tr = { tr: '20 13', pt: '2 14' };
  return '<svg viewBox="' + o.vb + '" class="df-lx"><rect x="-200" y="-100" width="1400" height="1200" fill="#CFE6F3"/><path d="' + lin(L.norte) + 'L-200,-200Z" fill="#EFEBDD"/><path d="' + lin(L.sul) + 'L-200,1100Z" fill="#EFEBDD"/>' +
    linhas.map(function (l) { var d = lin(L[l[0]]); return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="15" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + l[1] + '" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"' + (tr[l[2]] ? ' stroke-dasharray="' + tr[l[2]] + '"' : '') + '/>' + (l[2] === 'dp' ? '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>' : ''); }).join('') +
    nomes.map(function (n) { var p = P(n[0]); return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (n[5] === 1 ? 16 : n[5] ? 12 : 9) + '" fill="' + (n[5] === 1 ? '#D8432A' : '#fff') + '" stroke="#0B2C40" stroke-width="4"/><text x="' + (p[0] + n[2]) + '" y="' + (p[1] + n[3]) + '" text-anchor="' + n[4] + '"' + (n[5] ? ' class="g"' : '') + '>' + n[1] + '</text>'; }).join('') +
    '<text x="' + o.cid[0] + '" y="' + o.cid[1] + '" class="df-cid" text-anchor="middle">LISBOA</text><text x="' + o.tejo[0] + '" y="' + o.tejo[1] + '" class="df-tejo" text-anchor="middle">Rio Tejo</text>' +
    '<g transform="translate(' + o.norte + ')"><path d="M0,-44L13,0H-13Z" fill="#0B2C40"/><path d="M0,44L13,0H-13Z" fill="#fff" stroke="#0B2C40" stroke-width="2"/><text y="-50" text-anchor="middle">N</text></g>' +
    '<g transform="translate(' + o.esc + ')"><path d="M0,0V-10M0,0H176M176,0V-10" stroke="#0B2C40" stroke-width="5" fill="none"/><text x="88" y="-14" text-anchor="middle">2 km</text></g></svg>' +
    '<p class="df-leg">' + legenda.map(function (l) { return '<span><i class="ln" style="background:' + (l[2] === 'dp' ? 'linear-gradient(' + l[0] + ' 35%,#fff 35% 65%,' + l[0] + ' 65%)' : l[2] ? 'repeating-linear-gradient(90deg,' + l[0] + ' 0 6px,transparent 6px 9px)' : l[0]) + '"></i>' + l[1] + '</span>'; }).join('') + '</p>';
}
/* A Europa, com o percurso que o grupo já escolheu. As linhas de latitude são horizontais nesta projeção (Natural Earth). */
var DES_EUR = { atenas: [0, 34, 'middle'], dublin: [0, -18, 'middle'], roma: [-16, 9, 'end'], varsovia: [16, 9], berna: [-16, 14, 'end'], bruxelas: [18, 12], londres: [-16, 4, 'end'], praga: [16, -6], amesterdao: [14, -12], copenhaga: [18, 9], liubliana: [16, 24], viena: [18, 9], estocolmo: [-16, 4, 'end'], helsinquia: [0, -18, 'middle'], madrid: [0, 32, 'middle'], barcelona: [14, 24], irun: [-14, -12, 'end'], elvas: [6, 32], paris: [-16, 14, 'end'] };
/* Serve a escolha de cidades e os percursos (d.mapa: o, n, s em graus e w, a largura do desenho). extra: linhas a pôr por baixo dos nomes. */
function desEuropa(d, dec, extra) {
  var per = d.tipo === 'percurso', m = d.mapa || { o: -13, n: 63.5, s: 35, w: 1180 }, K = per ? 11 : 7.5, O = window.geoProj(m.o, m.n), P = function (g) { var p = window.geoProj(g[0], g[1]); return [Math.round((p[0] - O[0]) * K), Math.round((p[1] - O[1]) * K)]; };
  var sit = function (id) { return { id: id, n: d.sitios[id].no == null ? d.sitios[id].n : d.sitios[id].no, g: d.sitios[id].g }; };
  var W = m.w, H = Math.round((window.geoProj(0, m.s)[1] - O[1]) * K), ops = per ? Object.keys(d.sitios).filter(function (s) { return s !== d.de; }).map(sit) : desOps(d);
  var via = per ? desConta(d, dec).lig.map(function (x) { return ops.filter(function (o) { return o.id === x[2]; })[0]; }) : ops.filter(function (o) { return dec.indexOf(o.id) >= 0; }), lx = P(per ? d.sitios[d.de].g : d.partida);
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="df-eu"><rect width="' + W + '" height="' + H + '" class="m"/><g class="t" transform="scale(' + K + ') translate(' + -O[0] + ' ' + -O[1] + ')">' + window.GEO_MAPA.countries.map(function (c) { return '<path d="' + c.d + '"/>'; }).join('') + '</g>' +
    [40, 45, 50, 55, 60].map(function (l) { var y = P([0, l])[1]; return '<path class="l" d="M0,' + y + 'H' + W + '"/><text class="lt" x="8" y="' + (y - 7) + '">' + l + '° N</text>'; }).join('') +
    (extra || '') + (via.length ? '<path class="v" d="M' + [lx].concat(via.map(function (o) { return P(o.g); })).join('L') + '"/>' : '') +
    '<circle class="p" cx="' + lx[0] + '" cy="' + lx[1] + '" r="13"/><text class="g" x="' + (lx[0] + (per ? -20 : 8)) + '" y="' + (lx[1] + (per ? 11 : 40)) + '"' + (per ? ' text-anchor="end"' : '') + '>Lisboa</text>' +
    ops.filter(function (o) { return o.n; }).map(function (o) { var p = P(o.g), r = DES_EUR[o.id]; return '<circle class="' + (via.indexOf(o) >= 0 ? 'on' : '') + '" cx="' + p[0] + '" cy="' + p[1] + '" r="9"/><text x="' + (p[0] + r[0]) + '" y="' + (p[1] + r[1]) + '"' + (r[2] ? ' text-anchor="' + r[2] + '"' : '') + '>' + o.n + '</text>'; }).join('') + '</svg>';
}
/* Mapa inventado da aldeia. 100 unidades = 1 km: as distâncias da tabela foram medidas aqui. */
var DES_FIG = {
  europa: desEuropa,
  lisboa: desLisboa([],
    [[[-9.174, 38.7052], 'Alcântara', 10, 56, 'middle', 1], [[-9.204, 38.6985], 'Belém (A, B)', -22, -30, 'middle', 2], [[-9.1355, 38.7115], 'Centro (C, D)', -30, -30, 'middle', 2], [[-9.0965, 38.7655], 'Parque das Nações (E, F)', 30, -34, 'end', 2]],
    [], { vb: '-170 50 1140 850', cid: [440, 380], tejo: [700, 780], norte: '-110 130', esc: '720 860' }),
  alvalade: desLisboa([['marginal', '#C98A10'], ['verde', '#1f8a4c', 'dp']],
    [[[-9.145, 38.7061], 'Cais do Sodré', 0, 52, 'middle'], [[-9.174, 38.7052], 'Alcântara', -14, -30, 'middle', 1], [[-9.1439, 38.753], 'Alvalade', -10, -30, 'middle', 1]],
    [['#C98A10', 'Elétrico'], ['#1f8a4c', 'Metro', 'dp']], { vb: '0 170 880 760', cid: [330, 560], tejo: [690, 850], norte: '60 270', esc: '650 905' }),
  /* Lisboa e arredores, sem divisões administrativas. Usa o mapa da área metropolitana, ampliado por igual nos dois sentidos. */
  casas: function () {
    var K = 2.5, X = 75, Y = 210, P = function (g) { var p = window.geoProjBase('aml', g[0], g[1]); return [(p[0] - X) * K, (p[1] - Y) * K]; };
    var l = [['A', 'Lisboa', -9.178, 38.707, -22, -20, 'end'], ['B', 'Amadora', -9.235, 38.759, -28, 10, 'end'], ['C', 'Almada', -9.158, 38.677, -26, 34, 'end'], ['D', 'Barreiro', -9.07, 38.66, 0, 58, 'middle'], ['E', 'Sintra', -9.385, 38.8, 0, -34, 'middle']];
    var t = [['Sara', -9.137, 38.713, 24, 12, 'start'], ['Miguel', -9.097, 38.766, 24, 0, 'start']];
    return '<svg viewBox="100 120 960 530" class="df-lx df-casas"><rect width="1240" height="690" fill="#CFE6F3"/><g transform="scale(' + K + ') translate(' + -X + ' ' + -Y + ')" fill="#EFEBDD" stroke="#EFEBDD" stroke-width="1">' + window.GEO_PT.aml.viz.concat(window.GEO_PT.aml.regioes).map(function (r) { return '<path d="' + r.d + '"/>'; }).join('') + '</g>' +
      t.map(function (x) { var p = P([x[1], x[2]]); return '<rect x="' + (p[0] - 13) + '" y="' + (p[1] - 13) + '" width="26" height="26" fill="#0B2C40"/><text x="' + (p[0] + x[3]) + '" y="' + (p[1] + x[4]) + '">' + x[0] + '</text>'; }).join('') +
      l.map(function (x) { var p = P([x[2], x[3]]); return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="#fff" stroke="#0B2C40" stroke-width="4"/><text x="' + p[0] + '" y="' + (p[1] + 11) + '" text-anchor="middle" class="df-l">' + x[0] + '</text><text x="' + (p[0] + x[4]) + '" y="' + (p[1] + x[5]) + '" text-anchor="' + x[6] + '" class="g">' + x[1] + '</text>'; }).join('') +
      '<text x="960" y="430" class="df-tejo" text-anchor="middle">Rio Tejo</text></svg><p class="df-leg"><span><i style="background:#fff;border:2px solid #0B2C40;border-radius:50%"></i>Casa</span><span><i style="background:#0B2C40"></i>Trabalho</span></p>';
  },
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
      '<p class="df-leg"><span><i style="background:#8fc3e6"></i>Leito de inundação</span><span><i class="ln" style="background:#2a8fd8"></i>Rio</span><span><i class="ln" style="height:11px;box-sizing:border-box;border:solid #555;border-width:3px 0;border-radius:0;background:#fff"></i>Estrada</span><span><i style="border:2px solid #8a5a2b;background:none"></i>Curva de nível (altitude em metros)</span></p>';
  })()
};
DES_FIG.montanha = (function () {
  var e = [['2000', 'Dia 1', 110, 460], ['3000', 'Dia 2', 290, 365], ['4000', 'Dia 3', 450, 270], ['5000', 'Dia 4', 600, 175], ['6000', 'Dia 5', 740, 80]];
  return '<svg viewBox="0 0 1000 560" class="df-aldeia df-mont"><rect width="1000" height="560" fill="#DCEBF5"/><path d="M0,480L110,460L290,365L450,270L600,175L740,80L830,190L900,300L1000,400V560H0Z" fill="#b9a88c"/><path d="M0,480L110,460L290,365L350,330L300,560H0Z" fill="#6fa274"/><path d="M640,148L740,80L795,147L760,170L738,150L705,178L680,150Z" fill="#fff" stroke="#8aa" stroke-width="2"/>' +
    '<path d="M' + e.map(function (x) { return x[2] + ',' + x[3]; }).join('L') + '" fill="none" stroke="#0B2C40" stroke-width="5" stroke-dasharray="14 9"/>' + e.map(function (x) { return '<circle cx="' + x[2] + '" cy="' + x[3] + '" r="11" fill="#fff" stroke="#0B2C40" stroke-width="5"/><text x="' + (x[2] - 20) + '" y="' + (x[3] - 56) + '" text-anchor="' + (x[2] < 200 ? 'middle' : 'end') + '"><tspan>' + x[1] + '</tspan><tspan x="' + (x[2] - 20) + '" dy="32">' + x[0] + ' m</tspan></text>'; }).join('') + '</svg>';
})();
/* 100 unidades = 2 km. As distâncias da tabela são por estrada, aproximadas. */
DES_FIG.fabrica = (function () {
  var pino = function (l, x, y) { return '<g class="df-pino" transform="translate(' + x + ' ' + y + ')"><circle r="24"/><text y="11">' + l + '</text></g>'; }, txt = function (t, x, y, c) { return '<text x="' + x + '" y="' + y + '"' + (c ? ' class="' + c + '"' : '') + '>' + t + '</text>'; };
  var casas = [[395, 300], [430, 285], [465, 305], [410, 340], [450, 345], [490, 335], [385, 370], [430, 385], [475, 375]].map(function (p) { return '<path d="M' + p[0] + ',' + p[1] + 'v-14l12,-11l12,11v14z" fill="#a4553a" stroke="#fff" stroke-width="2"/>'; }).join('');
  var arv = [[800, 110], [840, 90], [880, 120], [830, 140], [900, 170], [860, 190], [790, 160], [930, 100]].map(function (p) { return '<path d="M' + p[0] + ',' + (p[1] - 20) + 'l14,26h-28z" fill="#2f7d4f"/>'; }).join('');
  return '<svg viewBox="0 0 1000 560" class="df-aldeia df-fab"><rect width="1000" height="560" fill="#E9F1DC"/><path d="M0,0H150C170,90 130,170 160,240C185,310 140,420 170,560H0Z" fill="#BFDDEE"/>' +
    '<path d="M1000,60C860,240 760,200 640,180C500,155 400,210 160,215" fill="none" stroke="#2a8fd8" stroke-width="13"/><path d="M158,225L260,222C290,260 270,300 176,300Z" fill="#8fbf9a"/><path d="M600,560V0" stroke="#555" stroke-width="16"/><path d="M600,560V0" stroke="#fff" stroke-width="4" stroke-dasharray="16 12"/><path d="M165,390L380,350L600,400L870,470M600,120L820,60" fill="none" stroke="#777" stroke-width="6"/>' + casas + arv +
    '<rect x="100" y="378" width="70" height="16" fill="#5b4636"/>' + txt('MAR', 60, 200, 'df-mar') + txt('Porto', 100, 432) + txt('Sapal', 235, 190) + txt('Vila', 440, 425) + txt('Serra', 870, 240) + txt('Rio', 690, 172, 'df-rio') + txt('Autoestrada', 690, 545) + txt('Fábricas', 900, 440) +
    pino('A', 225, 345) + pino('B', 530, 320) + pino('C', 645, 350) + pino('D', 760, 95) + pino('E', 830, 500) +
    '<g transform="translate(60 500)"><path d="M0,-40L12,0H-12Z" fill="#0B2C40"/><path d="M0,40L12,0H-12Z" fill="#fff" stroke="#0B2C40" stroke-width="2"/><text y="-44" class="df-n">N</text></g></svg>';
})();
/* Na versão fácil, o sítio B fica dentro de uma floresta. */
DES_FIG['aldeia-facil'] = (function () {
  var arv = [[486, 262], [512, 300], [486, 330], [530, 338], [566, 334], [598, 322], [522, 258], [596, 262], [458, 296], [560, 368], [506, 370], [602, 360]].map(function (p) { return '<path d="M' + p[0] + ',' + (p[1] - 20) + 'l14,26h-28z" fill="#2f7d4f"/><path d="M' + p[0] + ',' + (p[1] + 6) + 'v9" stroke="#6b431c" stroke-width="5"/>'; }).join('');
  return DES_FIG.aldeia.replace('<g class="df-pino"', arv + '<g class="df-pino"').replace('<span><i class="ln" style="background:#2a8fd8">', '<span><i style="background:#2f7d4f;clip-path:polygon(50% 0,100% 100%,0 100%)"></i>Floresta</span><span><i class="ln" style="background:#2a8fd8">');
})();
