/* =====================================================================
   DESAFIOS EM GRUPO: o guia do professor (#desafios/<id>/guia), pedido pelo Nuno em 25/12/2026.
   Soluções de cada desafio ou, quando não há uma resposta certa, os bons caminhos possíveis e o contexto.
   Lê-se em dois minutos antes da aula. Abre com uma capa: as soluções só aparecem depois de um clique,
   para não irem parar ao projetor sem querer. Não tem ligação nos ecrãs que se projetam.

   certa   1 se há uma resposta certa ou claramente melhor; 0 se há várias boas
   ideia   o desafio em duas frases
   aula    o que é próprio deste desafio (os passos comuns estão em guiPassos)
   sol     as soluções: textos (com **negrito**) e tabelas { cab, l }
   erros   os erros mais prováveis e o que fazer
   debate  [pergunta, o que se espera ouvir]

   As contas foram feitas por programa, com o código do próprio jogo. Ao mudar preços, tempos ou efeitos em
   js/desafios-dados.js, voltar a fazê-las.
   ===================================================================== */
var DES_GUIA = {
  'maria-em-alvalade': {
    ideia: 'A Maria vai de Alcântara a Alvalade ver a avó e tem 20 € e 4 horas para tudo. Quanto mais depressa viaja, mais paga, mas mais tempo fica com a avó.',
    aula: ['O tempo com a avó calcula-se assim: 240 minutos menos a ida e menos a volta. Convém fazer um exemplo no quadro.'],
    sol: ['Há **24 combinações** que cumprem as regras. A melhor depende do que o grupo marcou como mais importante:',
      { cab: ['O mais importante', 'Uma boa escolha', 'Dinheiro', 'Com a avó'], l: [
        ['Tempo com a avó', 'Uber para um lado, Gira para o outro, flores', '16 €', '3 h'],
        ['Uma boa prenda', 'Gira para os dois lados, livro', '18 €', '2 h 40'],
        ['Poupar dinheiro', 'Gira para os dois lados, flores', '8 €', '2 h 40'],
        ['Poluir pouco', 'Gira, ou elétrico e metro, e qualquer prenda', '8 a 18 €', '2 h 20 a 2 h 40']] },
      '**Não cumprem as regras:** Uber nos dois lados (com a prenda passa dos 20 €), Uber com o livro (26 €) e ir e voltar a pé (só ficam 40 minutos).'],
    erros: ['Contar só a ida. A volta também gasta tempo e dinheiro.', 'Esquecer o preço da prenda na soma.', 'Escolher a Gira por ser a melhor nas contas, sem pensar nas subidas, na chuva ou no bolo. É um bom ponto para os outros grupos atacarem.'],
    debate: [['Quem pagou para ganhar tempo? Quanto custou cada 10 minutos?', 'Trocar o metro pela Uber custa mais 8 € e poupa 30 minutos: quase 3 € por cada 10 minutos.'], ['E se a avó voltasse com ela?', 'O metro passa a custar o dobro, a Uber custa o mesmo e a Gira talvez não sirva.']]
  },
  'maria-em-lisboa': {
    ideia: 'A Maria tem 50 € e 6 horas para conhecer Lisboa. Os grupos escolhem os sítios, a ordem e os transportes, e têm de somar tudo.',
    aula: ['É o desafio com mais contas. Se a turma for lenta, preencham juntos a primeira linha do quadro.', 'Lembra que na mesma zona se vai a pé: 10 minutos e 0 €.'],
    sol: ['Há mais de **3000 planos** possíveis, por isso não há uma resposta única. Nenhum passa das **7 estrelas**. Alguns bons dias:',
      { cab: ['O dia', 'Tempo', 'Dinheiro', 'Estrelas'], l: [
        ['Miradouro e Baixa, Oceanário, Jerónimos. Transportes, e Uber para voltar', '6 h', '46 €', '7'],
        ['Castelo, Miradouro e Baixa, Oceanário. Transportes, e Uber até ao Oceanário', '6 h', '48 €', '7'],
        ['Jerónimos, Pastel, Castelo, Miradouro e Baixa. A pé até Belém e depois transportes', '5 h 50', '24 €', '6'],
        ['Pastel, Miradouro e Baixa, Oceanário. Transportes', '5 h 50', '35 €', '6']] },
      'O terceiro dia é o melhor para o debate: quatro sítios e 6 estrelas por **metade do dinheiro** dos primeiros.'],
    erros: ['Esquecer a viagem de volta a Alcântara.', 'Esquecer o tempo das visitas e somar só as viagens.', 'Andar para trás e para a frente entre Belém e o Parque das Nações: são 70 minutos de transportes de cada vez.', 'Meter os seis sítios. Não é possível: só cabem quatro.'],
    debate: [['Quem gastou mais teve um dia melhor?', 'Nem sempre: há dias de 24 € com 6 estrelas e dias de 46 € com 7.'], ['Onde é que valeu a pena pagar para ganhar tempo?', 'Sobretudo na última viagem, quando falta pouco para as 16 horas.']]
  },
  'viagem-da-maria': {
    ideia: 'A Maria vai de Braga a Armação de Pêra, sem avião, com 60 € para a viagem. Os grupos ligam os troços e comparam o tempo com o preço.',
    aula: ['A pergunta fica mais clara com a regra de quem ganha à vista: por defeito, cada euro vale 1 ponto e cada hora vale 10. Ganha quem tiver menos pontos.'],
    sol: ['Só há **8 percursos** que cumprem as regras. Os melhores:',
      { cab: ['Código', 'Percurso', 'Tempo', 'Dinheiro', 'É o melhor em…'], l: [
        ['AH', 'Comboio até ao Porto, autocarro até Armação', '8 h 10', '31 €', 'Dinheiro e pontos (113)'],
        ['BK', 'Alfa Pendular até Lisboa, autocarro até Armação', '6 h 50', '51 €', 'Tempo'],
        ['CK', 'Intercidades até Lisboa, autocarro até Armação', '7 h 20', '42 €', 'Meio-termo (115 pontos)']] },
      '**Armadilha:** o mais barato de todos é DK, sempre de autocarro (30 €). Não vale, porque só usa um meio de transporte.'],
    erros: ['Esquecer os 30 minutos de espera em cada mudança.', 'Ir de comboio até Tunes e só depois ver que o táxi ou os autocarros locais fazem passar dos 60 €.', 'Usar o dinheiro da pousada: só há 60 € para a viagem.'],
    debate: [['O percurso mais rápido foi o mais barato?', 'Não. Ganhar 1 h 20 custa mais 20 €.'], ['E se a Maria tivesse muita pressa? O vencedor mudava?', 'Sim, passava a ser o BK. Muda a regra no ecrã dos resultados para a turma ver.']]
  },
  'perdido-no-deserto': {
    certa: 1,
    ideia: 'O Tomás está perdido no Sara com 5 garrafas de água. Os alunos usam os pontos cardeais e as coordenadas para passar pelos poços e chegar à aldeia.',
    aula: ['Antes de decidirem, os grupos marcam os quatro poços e a aldeia no mapa da folha. Quem os marcar bem quase tem o problema resolvido.', 'O Tomás parte de 21° N, 8° E. A aldeia fica a 25° N, 2° E.'],
    sol: ['O melhor caminho gasta **11 garrafas** e faz-se em 10 passos. Há dois:',
      { cab: ['Escreve-se', 'Caminho', 'Poços', 'Água gasta'], l: [
        ['N4 O6', '4 para norte e 6 para oeste', 'B e D', '11 garrafas'],
        ['N3 O6 N1', '3 para norte, 6 para oeste e 1 para norte', 'B e C', '11 garrafas'],
        ['O4 N3 O2 N1', '4 para oeste, 3 para norte, 2 para oeste e 1 para norte', 'A e C', '12 garrafas']] },
      'O terceiro também chega, mas gasta mais uma garrafa, porque atravessa duas dunas.'],
    erros: ['Trocar a latitude com a longitude e procurar o poço no sítio errado.', 'Não contar 2 garrafas nas dunas.', 'Trocar o este com o oeste.', 'Ir em linha reta para noroeste: há montanhas no meio e só se anda nos quatro sentidos.'],
    debate: [['E se trocassem a latitude com a longitude?', 'Iam parar a outro lugar. O mapa nem mostra 8° N, 21° E, que fica já fora do Sara.'], ['Sem bússola, como é que o Tomás descobria o norte?', 'Pelo Sol, que nasce a este e se põe a oeste, ou à noite pela Estrela Polar.'], ['Em que país está o Tomás?', 'Começa mesmo junto à fronteira entre a Argélia e o Níger. A aldeia fica na Argélia.']]
  },
  'mochila-pela-europa': {
    certa: 1,
    ideia: 'O Rui sai de Lisboa e faz quatro paragens, uma por missão, pela ordem 1, 2, 3 e 4. Em cada missão há quatro cidades: duas certas e duas erradas.',
    aula: ['Primeiro usam a matéria para tirar as duas cidades erradas. Só depois olham para o mapa, para escolher a que faz a viagem mais curta.', 'Ganha quem acertar em mais missões. Se houver empate, ganha a viagem mais curta. As distâncias são em linha reta.'],
    sol: [{ cab: ['Missão', 'Certas', 'Erradas', 'Porquê'], l: [
        ['1. Verão quente e seco, inverno suave', 'Roma, Atenas', 'Dublin, Varsóvia', 'Clima mediterrânico, como em Lisboa. Dublin tem clima marítimo e Varsóvia continental.'],
        ['2. Capital fora da União Europeia', 'Berna, Londres', 'Bruxelas, Praga', 'A Suíça nunca entrou. O Reino Unido saiu em 2020.'],
        ['3. País com montanhas dos Alpes', 'Viena, Liubliana', 'Amesterdão, Copenhaga', 'Os Alpes passam pela Áustria e pela Eslovénia. Os Países Baixos e a Dinamarca são planos.'],
        ['4. A norte dos 55° N', 'Estocolmo, Helsínquia', 'Madrid, Paris', 'Ficam perto dos 60° N. Vê-se nas linhas do mapa.']] },
      '**A melhor viagem:** Roma, Berna, Viena e Estocolmo (código **CADA**), com cerca de 4480 km.',
      'Muito perto ficam Roma, Berna, Liubliana e Estocolmo (4600 km) e Roma, Berna, Viena e Helsínquia (4680 km). A pior com tudo certo passa por Atenas e Londres e tem 8190 km.'],
    erros: ['Pensar que só há uma cidade certa e parar na primeira.', 'Escolher a cidade mais perto de Lisboa em vez da mais perto da paragem anterior.', 'Achar que a Suíça é da União Europeia por estar no meio dela.', 'Ler mal a latitude: Copenhaga também fica a norte dos 55° N, mas não está na missão 4.'],
    debate: [['Em que países da viagem se paga em euros?', 'Em Itália, na Grécia, na Áustria, na Eslovénia e na Finlândia. Na Suíça, no Reino Unido e na Suécia, não.'], ['Se o Rui fizesse a viagem em janeiro, onde teria mais frio?', 'Em Helsínquia ou em Estocolmo, por causa da latitude.']]
  },
  'joao-em-bruxelas': {
    ideia: 'O João tem de ir de Lisboa a Bruxelas em 36 horas e com 220 €, sem avião nem boleias. Os grupos juntam troços, somam tempo e dinheiro e desenham o percurso no mapa.',
    aula: ['A folha tem frente e verso: a tabela na frente, o mapa e a justificação no verso.', 'Lembra a hora de espera em cada mudança: uma viagem com quatro troços tem três esperas.'],
    sol: ['Há **13 percursos** que cumprem as regras. Os mais interessantes:',
      { cab: ['Código', 'Por onde passa', 'Tempo', 'Dinheiro'], l: [
        ['AGLQ', 'Madrid, Barcelona e Paris. É o mais barato', '32 h', '150 €'],
        ['AINOQ', 'Madrid, Irún, Hendaye e Paris. É o meio-termo', '28 h 30', '165 €'],
        ['AJNOQ', 'O mesmo, mas de carro de Madrid a Irún', '26 h 30', '185 €'],
        ['AGKQ', 'Madrid, Barcelona e Paris, com o TGV. É o mais rápido', '25 h', '190 €'],
        ['BDFNOQ', 'Elvas, Badajoz, de carro até Irún, Hendaye e Paris', '25 h', '205 €']] },
      '**Ligações que não podem usar:** C (avião), M (o carro alugado sairia de Espanha) e R (boleia).',
      '**Armadilha:** AHLQ custa só 130 €, mas é sempre de autocarro e demora 37 horas. Quebra duas regras.'],
    erros: ['Esquecer as esperas entre os troços.', 'Somar os minutos como se fossem centésimas: 1 h 30 mais 30 min são 2 h.', 'Saltar um troço, por exemplo passar de Irún a Paris sem ir a Hendaye.', 'Levar o carro alugado para França.'],
    debate: [['Quanto custou cada hora que ganharam?', 'Do mais barato para o mais rápido pagam mais 40 € e ganham 7 horas: quase 6 € por hora.'], ['Quantas fronteiras atravessou? Alguém lhe pediu o passaporte?', 'Três: Portugal e Espanha, Espanha e França, França e Bélgica. São todos do Espaço Schengen, por isso normalmente não há controlo, mas deve levar o cartão de cidadão.'], ['Que caminho poluiu menos? E se fosse de avião?', 'Os que usam mais comboio. O avião era mais rápido, mas polui muito mais.']]
  },
  'procurar-casa': {
    ideia: 'Uma família tem 1300 € por mês para a renda, os transportes e um extra. Perto do trabalho a casa é cara e pequena; longe há mais espaço, mas perde-se tempo.',
    aula: ['Explica antes o que são T2 e T3: o número diz quantos quartos há.', 'Os minutos da tabela são só para ir. No verso da folha está o espaço para juntar os dois e contar a volta.'],
    sol: ['Das 60 combinações, **44** cabem no orçamento. Gasto por mês, ainda sem o extra, e minutos de viagem por dia dos dois juntos:',
      { cab: ['Sítio', 'T2 com passes', 'T2 com carro', 'T3 com passes', 'T3 com carro', 'Passes', 'Carro'], l: [
        ['A Lisboa', '1130 €', '1350 € ✗', '1480 € ✗', '1700 € ✗', '120 min', '100 min'],
        ['B Amadora', '880 €', '1100 €', '1130 €', '1350 € ✗', '160 min', '120 min'],
        ['C Almada', '880 €', '1100 €', '1180 €', '1400 € ✗', '220 min', '160 min'],
        ['D Barreiro', '780 €', '1000 €', '1030 €', '1250 €', '240 min', '180 min'],
        ['E Sintra', '780 €', '1000 €', '980 €', '1200 €', '260 min', '200 min']] },
      '✗ passa dos 1300 €. **Boas defesas:** Lisboa num T2 para quem quer tempo, Amadora num T3 com passes para quem quer equilíbrio, Sintra ou Barreiro num T3 para quem quer espaço ou poupar, Almada pela praia.'],
    erros: ['Esquecer de contar a volta: os minutos multiplicam-se por 2.', 'Escolher Lisboa com um T3 e só depois ver que a renda sozinha já passa do orçamento.', 'Contar quatro passes. Os filhos não pagam.', 'Escolher só pela renda, sem olhar para o tempo.'],
    debate: [['Quanto se poupa na renda por viver mais longe? E quanto tempo se perde?', 'Num T2, Sintra custa menos 350 € por mês do que Lisboa. Com passes, são mais 2 h 20 de viagens por dia, para os dois.'], ['O carro compensa? Em que sítios?', 'Custa mais 220 € por mês. Em Lisboa poupa só 20 minutos por dia; em Almada, no Barreiro e em Sintra poupa 1 hora.'], ['Porque é que as casas são mais caras em Lisboa?', 'Há muita procura: emprego, serviços, transportes e turismo, para um espaço que não cresce.']]
  },
  'o-mar-e-de-todos': {
    ideia: 'Todos os grupos pescam no mesmo mar e decidem em segredo. Se cada um pensar só em si, o peixe acaba e ninguém ganha: chama-se «tragédia dos comuns».',
    aula: ['Antes de começar, cada grupo corta os cinco papéis do fim da folha.', 'Em cada ano recolhes os papéis e escreves as letras. O ecrã mostra só a soma, nunca quem pescou quanto.', 'Não digas a solução nem dês pistas nos dois primeiros anos. É normal o peixe quase acabar: é aí que a conversa dos 3 minutos vale a pena.', 'Se o peixe acabar cedo, joguem outra vez. A segunda vez costuma ser a melhor parte da aula.'],
    sol: ['O peixe que fica duplica. Por isso, o mar aguenta que se pesque **metade** em cada ano.',
      { cab: ['O que todos fazem', 'O que acontece', 'Cada grupo pesca'], l: [
        ['B em todos os anos (10)', 'O mar volta a encher todos os anos', '50 toneladas'],
        ['B em quatro anos e C no último (15)', 'No fim fica metade do peixe, que ainda conta', '55 toneladas'],
        ['C em todos os anos (15)', 'O peixe acaba no 2.º ano', '25 toneladas'],
        ['D logo no 1.º ano (20)', 'O peixe acaba logo', '20 toneladas']] },
      'O **melhor resultado para todos** é o segundo. Mas um grupo sozinho ganha mais se pescar muito enquanto os outros pescam pouco. É essa a tentação.'],
    erros: ['Pensar que «ganha quem pescar mais» e esquecer que, sem peixe no fim, ninguém ganha.', 'Combinar uma regra e não a cumprir. Não é um erro a corrigir: é o melhor assunto para o debate.', 'Dizer alto a letra que escolheram.'],
    debate: [['Porque é que é difícil pescar pouco, quando não se sabe o que os outros fazem?', 'Porque quem se poupa tem medo de que os outros fiquem com tudo.'], ['Quem devia fazer as regras do mar? E quem as fazia cumprir?', 'Na União Europeia há quotas: cada país só pode pescar uma certa quantidade de algumas espécies, e há fiscalização.'], ['Que outras coisas são de todos e se podem gastar?', 'A água, o ar, as florestas, as praias, ou até a limpeza da sala.']]
  },
  'a-quinta': {
    ideia: 'A Rita tem quatro campos, 12 mil euros e 12 depósitos de água. As culturas que dão mais lucro são as que mais sofrem num verão seco.',
    aula: ['Não digas quanto ganha cada cultura no ano seco. Isso só aparece no fim, em «E depois?», e é a surpresa do desafio.', 'O lucro é o ganho menos o gasto. Faz um exemplo: o trigo ganha 3 e gasta 1, o lucro é 2.'],
    sol: ['Lucro de cada campo, em mil euros:',
      { cab: ['Cultura', 'Ano normal', 'Ano seco'], l: [['A Trigo', '2', '1'], ['B Oliveiras', '2', '2'], ['C Vinha', '4', '2'], ['D Laranjeiras', '5', '1'], ['E Milho', '6', '0'], ['F Tomate', '7', '0'], ['G Abacate', '9', '−3']] },
      'Não há uma resposta única. Os melhores planos, conforme o objetivo:',
      { cab: ['Objetivo', 'Plano', 'Lucro normal', 'Lucro no ano seco'], l: [
        ['Ganhar muito', 'Trigo, Vinha, Tomate, Abacate', '22', '0'],
        ['Não correr riscos', 'Vinha nos quatro campos', '16', '8'],
        ['Equilíbrio', 'Vinha, Vinha, Laranjeiras, Laranjeiras', '18', '6'],
        ['Poupar água', 'Oliveiras nos quatro campos (só 4 depósitos)', '8', '8']] }],
    erros: ['Confundir o ganho com o lucro.', 'Somar o dinheiro e esquecer a água. Três campos de abacate, por exemplo, já gastam 15 depósitos.', 'Achar que a cultura que rende mais é sempre a melhor.'],
    debate: [['Quem perdeu mais com o verão seco? Porquê?', 'Quem tinha abacate, milho ou tomate: precisam de muita água no verão, quando chove menos.'], ['É boa ideia plantar o mesmo nos quatro campos?', 'É mais simples, mas uma praga ou uma descida do preço estraga tudo. É a diferença entre a monocultura e a policultura.'], ['Que culturas são mais certas para o sul de Portugal?', 'As que aguentam o verão quente e seco do clima mediterrânico: oliveira, vinha e trigo.']]
  },
  'a-expedicao': {
    ideia: 'Os grupos fazem uma mochila de 10 kg para subir dos 2000 aos 6000 m. Não cabe tudo: têm de prever o que faz falta em cada dia.',
    aula: ['As temperaturas calculam-se antes de escolher: são elas que mostram que vai haver neve.', 'No fim, em «E depois?», os dias aparecem um a um. Antes de cada um, pergunta quem acha que vai bem preparado.'],
    sol: ['**Temperaturas** (menos 6 °C em cada dia): 22 °C, 16 °C, 10 °C, 4 °C e **−2 °C**.',
      'O máximo possível é chegar com **15 de energia**. Há cinco mochilas que o conseguem, todas com 10 kg e todas com **impermeável, saco-cama e casaco**:',
      { cab: ['Impermeável, saco-cama, casaco e…', 'Códigos'], l: [['Comida, óculos e bastões (ou estojo médico, ou lanterna)', 'ABCDGH, ABCDGI, ABCDGJ'], ['Água, bastões e estojo médico (ou lanterna)', 'ABCEHI, ABCEHJ']] },
      { cab: ['Dia', 'Energia que se pode perder', 'O que ajuda (energia poupada)'], l: [['1', '4', 'Impermeável 4'], ['2', '4', 'Comida 3, bastões 2'], ['3', '5', 'Água 4, óculos 2'], ['4', '7', 'Saco-cama 4, casaco 2, fogão 2'], ['5', '7', 'Casaco 4, comida 2, estojo 2, lanterna 2']] },
      'A comida e a água pesam 3 kg cada uma. Quem leva as duas fica sem espaço para o resto.'],
    erros: ['Fazer a mochila a pensar só no frio e esquecer a chuva do primeiro dia.', 'Esquecer o sinal menos: 4 − 6 = −2 °C.', 'Levar a máquina fotográfica. Pesa e não poupa energia.'],
    debate: [['Porque é que faz mais frio no cume, se está mais perto do Sol?', 'O ar é aquecido sobretudo pelo chão e, lá em cima, há menos ar para guardar o calor. A distância ao Sol quase não muda.'], ['E se a montanha ficasse em Portugal? O que mudava?', 'A mais alta é o Pico, com 2351 m. No continente é a Serra da Estrela, com 1993 m. Nenhuma chega perto dos 6000 m.']]
  },
  'a-fabrica': {
    ideia: 'Uma fábrica de conservas vai criar 120 empregos, mas também faz barulho, fumo e água suja. Os grupos escolhem o sítio e duas medidas, e veem quem ganha e quem perde.',
    aula: ['Antes de decidirem, pergunta do que precisa uma fábrica de conservas: peixe, água, trabalhadores e estradas.', 'Todos os grupos começam com 3 pontos em cada coluna. O resultado só aparece em «E depois?».'],
    sol: ['Não há um sítio certo: quatro dos cinco sítios chegam quase aos mesmos pontos. A melhor escolha em cada um:',
      { cab: ['Sítio', 'Medidas', 'Lucro', 'Emprego', 'Ambiente', 'Moradores', 'Total'], l: [
        ['A Porto', 'Filtros e tratar a água', '6', '4', '5', '4', '19'],
        ['B Vila', 'Filtros e tratar a água', '4', '7', '7', '1', '19'],
        ['C Autoestrada', 'Filtros e árvores', '6', '4', '5', '4', '19'],
        ['D Serra', 'Tratar a água e painéis', '4', '2', '6', '5', '17'],
        ['E Outras fábricas', 'Painéis e formação', '7', '4', '5', '4', '20']] },
      '**Pontos fortes e fracos:** A tem o peixe ao lado, mas estraga o sapal. B tem os trabalhadores à porta, mas incomoda as casas e a escola. C tem a melhor estrada, mas é o terreno mais caro. D é barato e longe de tudo. E junta as fábricas no mesmo sítio, longe das casas.'],
    erros: ['Pôr a fábrica na serra por ser o terreno mais barato, sem pensar no peixe nem nos trabalhadores.', 'Gastar tudo no terreno e não ter dinheiro para as medidas: em C só sobram 3 milhões.', 'Escolher as medidas ao acaso. Devem resolver o problema daquele sítio.'],
    debate: [['Porque é que muitas fábricas de conservas nasceram junto aos portos?', 'O peixe estraga-se depressa. Chama-se proximidade da matéria-prima, e foi assim em Setúbal, Matosinhos ou Olhão.'], ['E se fosse uma fábrica de pão? O sítio era o mesmo?', 'Não. O pão vende-se fresco: convém estar perto dos clientes.'], ['Quem devia decidir: a empresa, a câmara ou os moradores?', 'Não há resposta certa. A empresa propõe, mas precisa de autorizações, e os moradores podem dar opinião.']]
  },
  'aldeia-facil': {
    ideia: '100 famílias escolhem um de cinco sítios para viver. Todos têm vantagens e todos têm um perigo que o mapa já deixa adivinhar.',
    aula: ['Deixa os grupos defenderem o sítio antes de carregares em «E depois?». Os acontecimentos aparecem um a um.'],
    sol: ['Não há um sítio sem problemas. Famílias que ficam no fim, de 100:',
      { cab: ['Sítio', 'O que tem de bom', 'O que corre mal', 'Ficam'], l: [
        ['E, junto à estrada', 'Fácil de lá chegar', 'Falta água no verão seco (−30)', '70'],
        ['B, na floresta', 'Lenha, sombra e água perto', 'Incêndio (−35)', '65'],
        ['A, junto ao rio', 'Água e terra fértil', 'Cheia (−45)', '55'],
        ['C, na encosta', 'Pastos e boa vista', 'Deslizamento (−35) e seca (−10)', '55'],
        ['D, junto ao mar', 'Peixe e praia', 'A costa recua (−35) e seca (−10)', '55']] },
      'O sítio **E** é o que perde menos, mas por pouco. Vale mais uma boa defesa do que o número.'],
    erros: ['Escolher o sítio A sem reparar na mancha do leito de inundação, que está na legenda.', 'Não ler as curvas de nível: muito juntas querem dizer encosta inclinada.', 'Achar que perderam por azar. O mapa já mostrava o perigo.'],
    debate: [['Que perigo é que o mapa já mostrava?', 'O leito de inundação em A, a encosta em C, a arriba em D, a floresta em B e a distância à água em E.'], ['Porque é bom viver perto de um rio? E porque é perigoso?', 'Há água, terra fértil e peixe, mas o rio pode encher e ocupar o leito de inundação.']]
  },
  'aldeia-nova': {
    certa: 1,
    ideia: '100 famílias escolhem um sítio e uma só obra. Em 10 anos há uma cheia, um deslizamento, uma seca, uma tempestade e o problema da distância.',
    aula: ['Deixa os grupos dizerem que perigo esperam antes de carregares em «E depois?».'],
    sol: ['A melhor resposta é o **sítio B com o depósito de água** (código B2): ficam as 100 famílias. Está perto do rio, mas fora do leito de inundação.',
      { cab: ['Sítio', 'Melhor obra', 'Ficam', 'Com outra obra'], l: [
        ['B', 'Depósito de água', '100', '95'], ['E', 'Depósito de água', '95', '65'], ['A', 'Dique', '85', '35'], ['D', 'Defesa da costa', '55', '25 a 50'], ['C', 'Muro de suporte', '50', '20 a 40']] },
      'A obra só ajuda se for a certa para o perigo daquele sítio: um dique em A salva 50 famílias, e um dique em D não salva nenhuma.'],
    erros: ['Escolher o sítio mais perto do rio sem ver o leito de inundação.', 'Escolher a obra pelo nome e não pelo perigo do sítio.', 'Esquecer a seca: quatro dos cinco sítios têm falta de água no 6.º ano.'],
    debate: [['Porque é que há tantas terras antigas perto dos rios, mas não dentro do leito de inundação?', 'As pessoas precisavam da água, mas aprenderam com as cheias a construir um pouco mais acima.'], ['Uma obra resolve sempre um mau sítio?', 'Não. Mesmo com a melhor obra, C fica com metade das famílias e D com pouco mais. Escolher bem o sítio vale mais.']]
  },
  'bairro-facil': {
    ideia: 'O bairro precisa de tudo, mas só há três projetos. O que conta é decidir quem precisa mais de ajuda e defender essa escolha.',
    aula: ['Não há pontos: ganha quem convencer a turma. Dá um minuto a cada porta-voz e pede que diga também o que ficou de fora.'],
    sol: ['**Não há resposta certa.** O que se avalia é se os três projetos combinam com quem o grupo quis ajudar:',
      { cab: ['Quem precisa mais', 'Projetos que combinam', 'O que os outros podem perguntar'], l: [
        ['Quem não consegue pagar casa', 'Casas, metro', 'Onde vão brincar as crianças, se ocupam o descampado?'],
        ['Os idosos sozinhos', 'Centro de dia, jardim', 'E os jovens, para onde vão?'],
        ['As crianças e os jovens', 'Campo de jogos, jardim', 'E o barulho à noite?'],
        ['Quem trabalha longe', 'Metro, casas', 'Quem aguenta anos de obras?']] },
      'O terceiro projeto é livre. É nele que costuma estar a melhor discussão.'],
    erros: ['Escolher três projetos de que gostam, sem ligação com quem disseram que precisava mais.', 'Dizer só o que é bom. Cada projeto tem também um problema, que está na folha.'],
    debate: [['Quem ganha com a vossa escolha? Quem fica de fora?', 'Fica sempre alguém de fora. Pede que digam quem e porquê.'], ['O que faziam primeiro no bairro onde vivem?', 'Liga o jogo à vida deles e mostra que os bairros têm problemas diferentes.']]
  },
  'melhorar-o-bairro': {
    ideia: 'Há nove projetos e 10 milhões de euros. Os grupos têm de escolher entre fazer uma coisa grande ou várias pequenas, e entre resolver bem um problema ou um pouco de todos.',
    aula: ['O bairro começa com 3 em habitação, transportes, ambiente e convívio. O máximo é 10. Os efeitos só aparecem em «E depois?».', 'Nos resultados, muda a regra de quem ganha: com «Mais pontos» e com «Nenhum problema esquecido» o vencedor costuma ser outro.'],
    sol: ['Há 195 escolhas possíveis e nenhuma resolve tudo. As melhores, conforme a regra:',
      { cab: ['Regra', 'Projetos', 'Habitação', 'Transportes', 'Ambiente', 'Convívio', 'Total'], l: [
        ['Mais pontos', 'Metro, jardim, centro de dia (AEF)', '3', '9', '9', '9', '30'],
        ['Nenhum esquecido', 'Prédios, autocarros, jardim, ciclovia, ecopontos (CDEGH)', '6', '7', '10', '6', '29'],
        ['Mais habitação', 'Casas, autocarros, jardim (BDE)', '9', '6', '7', '6', '28']] },
      'A escolha com mais pontos **não faz nada pela habitação**. É a melhor pergunta para a turma: um bairro pode ganhar e deixar para trás quem não consegue pagar casa?'],
    erros: ['Gastar 6 milhões no metro e só depois ver que já não chega para as casas (metro e casas são 11).', 'Escolher só projetos baratos e esquecer os problemas maiores.', 'Não reparar que a estrada para o centro comercial piora os transportes e o ambiente.'],
    debate: [['O bairro com mais pontos é aquele onde preferiam viver?', 'Pode não ser. Depende de quem lá vive e do que lhe faz falta.'], ['Quem ganha com a vossa escolha? Quem fica de fora?', 'Pede um exemplo de uma pessoa: um idoso, um casal novo, um estudante.']]
  }
};

function guiTxt(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
/* O que se faz na sala, igual para quase todos. */
function guiPassos(d) {
  return d.tipo === 'mar' ? ['Uma folha por grupo. Projeta o problema e os dados, e lê o exemplo com a turma.'] :
    ['Uma folha por grupo. Projeta o problema e lê as regras com a turma.', 'Os grupos debatem, escrevem a decisão nos quadrados e entregam a folha.', 'Copias os códigos no ecrã «Folhas» e mostras as soluções todas ao mesmo tempo. Cada porta-voz defende a sua.'];
}
function renderDesGuia(app, d, aberto) {
  var g = DES_GUIA[d.id], sai = '<a class="btn o s" href="#desafios">← Desafios</a>';
  if (!g) return location.replace('#desafios');
  if (!aberto) {
    app.innerHTML = '<div class="wrap sec dg-capa"><p>' + sai + '</p><h1>Guia do professor</h1><p class="dg-n">' + esc(desNivel(d)) + '</p><p>Tem as soluções. Se o projetor estiver ligado, a turma também as vê.</p><button class="btn p" id="dgAbre">Mostrar o guia</button></div>';
    $('#dgAbre').onclick = function () { renderDesGuia(app, d, true); window.scrollTo(0, 0); };
    return;
  }
  var lista = function (l) { return '<ul>' + l.map(function (x) { return '<li>' + guiTxt(x) + '</li>'; }).join('') + '</ul>'; };
  app.innerHTML = '<div class="wrap sec imp-pag"><div class="imp-barra nao-imprimir">' + sai + '<a class="btn o s" href="#desafios/' + d.id + '/folha">Folha dos alunos</a><button class="btn p" id="dgImp">Imprimir</button></div>' +
    '<article class="folha dg"><h1>' + esc(d.t) + '</h1><p class="dg-n">Guia do professor. ' + d.ano + '.º ano, nível ' + d.nivel.toLowerCase() + '. <b>' + (g.certa ? 'Tem uma resposta melhor do que as outras.' : 'Não tem uma só resposta certa.') + '</b></p>' +
    '<h2>A ideia</h2><p>' + guiTxt(g.ideia) + '</p>' +
    '<h2>Na aula</h2>' + lista(guiPassos(d).concat(g.aula)) +
    '<h2>' + (g.certa ? 'A solução' : 'Boas soluções') + '</h2>' + g.sol.map(function (x) {
      return typeof x === 'string' ? '<p>' + guiTxt(x) + '</p>' : '<div class="scroll"><table><thead><tr>' + x.cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + x.l.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + guiTxt(c) + '</td>' : '<th scope="row">' + guiTxt(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    }).join('') +
    '<h2>Erros prováveis</h2>' + lista(g.erros) +
    '<h2>Para o debate</h2><dl>' + g.debate.map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + guiTxt(x[1]) + '</dd>'; }).join('') + '</dl></article></div>';
  var pg = $('#pgImp'); if (!pg) { pg = document.createElement('style'); pg.id = 'pgImp'; document.head.appendChild(pg); }
  pg.textContent = '@page{size:A4 portrait;margin:12mm}';
  $('#dgImp').onclick = function () { window.print(); };
}
