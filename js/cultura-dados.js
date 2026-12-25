/* =====================================================================
   CULTURA GERAL: perguntas de geografia do dia a dia para os jogos de equipa contra equipa
   (js/duelo.js). Pedido pelo Nuno em 25/12/2026: a matéria é a base e a cultura geral vai
   aparecendo pelo meio, sem proporção fixa nem escolhas para o professor
   (dueMistura, em js/duelo.js). Os alunos têm pouca cultura geral e isto
   é-lhes mais útil do que alguns pormenores da matéria.
   Também entram algumas nos quizzes projetados (juntarCultura, em js/sessao.js). Não estão no banco de perguntas.

   Para acrescentar uma: uma linha em CULT_LINHAS
     [id, nível, pergunta, 'certa|errada|errada|errada', explicação curta, contorno (opcional)]
   Três ou quatro opções, uma só certa, e nada que mude de um ano para o outro.
   Nível: 1 muitos sabem; 2 é preciso ter ouvido falar; 3 poucos sabem.
   contorno: código do país de js/mapa.js, para mostrar a forma dele.
   Não mudar os ids: as perguntas que já saíram ficam guardadas por turma. Se duas perguntas forem
   quase iguais, ou uma der a resposta da outra, juntá-las em CULT_IGUAIS (também com ids do banco).

   Os pares do «Mais ou menos?» (js/mais-dados.js) entram sozinhos: ver CULT_MAIS.
   ===================================================================== */
var CULT_LINHAS = {
  'Lisboa': [
    ['k001', 1, 'Em que freguesia de Lisboa fica a Escola Francisco de Arruda?', 'Alcântara|Belém|Benfica|Alvalade', 'Alcântara fica junto ao Tejo, na parte ocidental da cidade.'],
    ['k002', 1, 'Que ponte liga Alcântara a Almada?', 'Ponte 25 de Abril|Ponte Vasco da Gama|Ponte da Arrábida', 'Passam lá carros em cima e comboios em baixo.'],
    ['k003', 1, 'Que cidade se vê do outro lado do Tejo, em frente a Alcântara?', 'Almada|Cascais|Setúbal|Sintra', 'É lá que fica a estátua do Cristo Rei.'],
    ['k004', 2, 'Qual é a ponte mais comprida de Portugal?', 'Ponte Vasco da Gama|Ponte 25 de Abril|Ponte da Arrábida|Ponte D. Luís I', 'Com os acessos, tem cerca de 17 km. Atravessa o Tejo.'],
    ['k005', 2, 'Que monumento de Lisboa foi desenhado por Francisco de Arruda?', 'Torre de Belém|Castelo de São Jorge|Cristo Rei|Padrão dos Descobrimentos', 'Tem cerca de 500 anos e defendia a entrada do Tejo.'],
    ['k006', 1, 'Que grande parque com muitas árvores fica perto de Alcântara?', 'Monsanto|Gerês|Buçaco|Peneda', 'O Parque Florestal de Monsanto é o maior espaço verde de Lisboa.'],
    ['k007', 2, 'Que catástrofe destruiu grande parte de Lisboa em 1755?', 'Um terramoto|Um vulcão|Uma seca|Um furacão', 'A seguir vieram um maremoto e incêndios.'],
    ['k008', 2, 'Como se chama o aeroporto de Lisboa?', 'Humberto Delgado|Francisco Sá Carneiro|Gago Coutinho|Cristiano Ronaldo', 'O do Porto é o Sá Carneiro e o da Madeira é o Cristiano Ronaldo.'],
    ['k009', 1, 'Que santo se festeja em Lisboa na noite de 12 para 13 de junho?', 'Santo António|São Martinho|São Valentim|São Nicolau', 'Há marchas populares e sardinhas. No Porto, a grande festa é o São João.']
  ],
  'Portugal': [
    ['k010', 1, 'Quantas regiões autónomas tem Portugal?', '2|1|5|9', 'São os Açores e a Madeira.'],
    ['k011', 1, 'Quais são as regiões autónomas de Portugal?', 'Açores e Madeira|Algarve e Alentejo|Lisboa e Porto|Minho e Beira', 'São dois arquipélagos no oceano Atlântico.'],
    ['k012', 2, 'Quantas ilhas têm os Açores?', '9|2|5|20', 'A maior é São Miguel.'],
    ['k013', 2, 'Qual é a maior cidade da Madeira?', 'Funchal|Ponta Delgada|Faro|Horta', 'O Funchal é a capital da Região Autónoma da Madeira.'],
    ['k014', 2, 'Em que arquipélago fica a ilha de São Miguel?', 'Açores|Madeira|Cabo Verde|Canárias', 'É a maior ilha dos Açores.'],
    ['k015', 1, 'Com quantos países Portugal tem fronteira em terra?', '1|2|3|4', 'Só com a Espanha.'],
    ['k016', 1, 'Que oceano banha Portugal?', 'Atlântico|Pacífico|Índico|Ártico', 'O Atlântico separa a Europa da América.'],
    ['k017', 1, 'Qual é a segunda maior cidade de Portugal?', 'Porto|Faro|Évora|Beja', 'A maior é Lisboa.'],
    ['k018', 1, 'Qual é a serra mais alta de Portugal continental?', 'Serra da Estrela|Serra de Sintra|Serra da Arrábida|Serra de Monchique', 'Tem quase 2000 metros. No inverno costuma ter neve.'],
    ['k019', 1, 'Que rio passa no Porto?', 'Douro|Tejo|Guadiana|Sado', 'O Douro nasce em Espanha, tal como o Tejo.'],
    ['k020', 2, 'Que rio passa em Coimbra?', 'Mondego|Douro|Tejo|Minho', 'O Mondego nasce na Serra da Estrela.'],
    ['k021', 3, 'Que rio separa o Algarve de Espanha?', 'Guadiana|Sado|Mondego|Lima', 'O Guadiana chega ao mar em Vila Real de Santo António.'],
    ['k022', 1, 'Em que parte de Portugal fica o Algarve?', 'No sul|No norte|No centro|Nas ilhas', 'É conhecido pelas praias. A cidade mais importante é Faro.'],
    ['k023', 2, 'Como se chama o ponto mais ocidental de Portugal continental?', 'Cabo da Roca|Cabo Espichel|Cabo de São Vicente|Cabo Carvoeiro', 'Fica perto de Sintra. É também o ponto mais ocidental do continente europeu.'],
    ['k024', 2, 'Que cidade portuguesa tem canais e barcos moliceiros?', 'Aveiro|Braga|Évora|Viseu', 'Fica junto à Ria de Aveiro.'],
    ['k025', 2, 'Em que parte de Portugal há vulcões ativos?', 'Nos Açores|No Alentejo|No Algarve|Em Trás-os-Montes', 'Nas Furnas, em São Miguel, até se cozinha com o calor da terra.'],
    ['k026', 1, 'Portugal é o país do mundo que produz mais…', 'cortiça|petróleo|café|arroz', 'A cortiça é a casca do sobreiro, uma árvore do Alentejo.'],
    ['k027', 2, 'Que cidade é conhecida como o berço de Portugal?', 'Guimarães|Lisboa|Faro|Setúbal', 'Está ligada a D. Afonso Henriques, o primeiro rei.'],
    ['k028', 2, 'Em que cidade do Alentejo há um templo romano?', 'Évora|Braga|Aveiro|Leiria', 'Tem cerca de 2000 anos.'],
    ['k029', 2, 'Em Lisboa são 12 horas. Que horas são nos Açores?', '11 horas|12 horas|13 horas|10 horas', 'Os Açores ficam a oeste: têm uma hora a menos.'],
    ['k030', 1, 'Que terra portuguesa é famosa pelas ondas gigantes?', 'Nazaré|Évora|Fátima|Bragança', 'Há surfistas de todo o mundo a ir lá no inverno.'],
    ['k031', 3, 'Que língua, além do português, é oficial numa zona de Portugal?', 'Mirandês|Galego|Catalão|Crioulo', 'Fala-se em Miranda do Douro, no nordeste do país.'],
    ['k032', 3, 'As ilhas Berlengas ficam perto de…', 'Peniche|Lagos|Aveiro|Sines', 'São uma reserva natural, com muitas aves.'],
    ['k033', 3, 'Como se chama o maior lago artificial de Portugal?', 'Alqueva|Castelo do Bode|Aguieira|Alto Lindoso', 'Fica no Alentejo, no rio Guadiana.'],
    ['k034', 3, 'A ilha de Porto Santo pertence…', 'à Madeira|aos Açores|ao Algarve|a Cabo Verde', 'Fica perto da ilha da Madeira e tem uma praia com 9 km.']
  ],
  'Europa': [
    ['k040', 2, 'Que cidade é considerada a capital da União Europeia?', 'Bruxelas|Paris|Berlim|Londres', 'Fica na Bélgica. É lá que estão as principais instituições.'],
    ['k041', 2, 'Quantos países tem a União Europeia?', '27|12|50|100', 'Portugal entrou em 1986, ao mesmo tempo que a Espanha.'],
    ['k042', 1, 'Que moeda se usa em Portugal e em Espanha?', 'Euro|Dólar|Libra|Real', 'Antes do euro, em Portugal usava-se o escudo.'],
    ['k043', 2, 'Que país saiu da União Europeia em 2020?', 'Reino Unido|Itália|Portugal|Grécia', 'Essa saída ficou conhecida por Brexit.'],
    ['k044', 3, 'Quantas estrelas tem a bandeira da União Europeia?', '12|27|10|50', 'São sempre 12. Não têm a ver com o número de países.'],
    ['k045', 2, 'Qual é o país mais pequeno do mundo?', 'Vaticano|Luxemburgo|Portugal|Malta', 'Fica dentro da cidade de Roma. É lá que vive o Papa.'],
    ['k046', 1, 'Que país tem a forma de uma bota?', 'Itália|França|Grécia|Suécia', 'Parece uma bota a dar um pontapé à ilha da Sicília.'],
    ['k047', 1, 'Em que cidade fica a Torre Eiffel?', 'Paris|Londres|Roma|Madrid', 'Tem 330 metros de altura.'],
    ['k048', 1, 'Em que cidade fica o Coliseu?', 'Roma|Paris|Atenas|Londres', 'Foi construído pelos romanos, há quase 2000 anos.'],
    ['k049', 1, 'Em que cidade fica o Big Ben?', 'Londres|Paris|Berlim|Bruxelas', 'É a torre do relógio, junto ao rio Tamisa.'],
    ['k050', 2, 'Em que cidade fica a Sagrada Família?', 'Barcelona|Madrid|Sevilha|Lisboa', 'É uma igreja desenhada por Gaudí. Começou a ser feita em 1882.'],
    ['k051', 2, 'Que rio passa em Paris?', 'Sena|Tamisa|Danúbio|Tejo', 'O Tamisa passa em Londres.'],
    ['k052', 2, 'Que montanhas separam a Espanha da França?', 'Pirenéus|Alpes|Andes|Himalaias', 'Entre os dois países fica ainda Andorra, muito pequena.'],
    ['k053', 1, 'Que mar fica entre a Europa e a África?', 'Mediterrâneo|Báltico|Vermelho|Negro', 'Banha a Espanha, a Itália, Marrocos e o Egito, entre outros.'],
    ['k054', 3, 'Que estreito separa a Espanha de Marrocos?', 'Gibraltar|Bósforo|Magalhães|Bering', 'No sítio mais estreito, são só 14 km de mar.'],
    ['k055', 1, 'Que país é famoso pelas tulipas e pelos moinhos?', 'Países Baixos|Grécia|Itália|Polónia', 'Muita gente chama-lhe Holanda. Uma parte fica abaixo do nível do mar.'],
    ['k056', 1, 'Que cidade tem canais em vez de ruas e barcos chamados gôndolas?', 'Veneza|Milão|Viena|Berlim', 'Fica em Itália, sobre muitas ilhas pequenas.'],
    ['k057', 2, 'Que ilha da Europa tem muitos vulcões e glaciares?', 'Islândia|Irlanda|Malta|Chipre', 'Fica no norte do Atlântico. A capital é Reiquiavique.'],
    ['k058', 3, 'Qual é a maior ilha do mar Mediterrâneo?', 'Sicília|Malta|Creta|Maiorca', 'Pertence à Itália e tem um vulcão ativo, o Etna.'],
    ['k059', 3, 'Que países estão ligados por um túnel por baixo do mar?', 'França e Reino Unido|Espanha e Marrocos|Portugal e Espanha|Itália e Grécia', 'O túnel da Mancha tem 50 km. Passam lá comboios.'],
    ['k060', 3, 'Que grande cidade fica em dois continentes?', 'Istambul|Moscovo|Cairo|Atenas', 'Tem uma parte na Europa e outra na Ásia.']
  ],
  'Capitais': [
    ['k070', 1, 'Qual é a capital de Itália?', 'Roma|Milão|Veneza|Nápoles', 'É a maior cidade do país.'],
    ['k071', 1, 'Qual é a capital de França?', 'Paris|Lyon|Marselha|Nice', 'Vivem lá e à volta muitos portugueses.'],
    ['k072', 1, 'Qual é a capital de Espanha?', 'Madrid|Barcelona|Sevilha|Valência', 'Fica quase no centro do país.'],
    ['k073', 1, 'Qual é a capital do Reino Unido?', 'Londres|Liverpool|Manchester|Dublin', 'Dublin é a capital da Irlanda, que é outro país.'],
    ['k074', 2, 'Qual é a capital da Alemanha?', 'Berlim|Munique|Hamburgo|Frankfurt', 'Durante 28 anos, a cidade esteve dividida por um muro.'],
    ['k075', 2, 'Qual é a capital da Grécia?', 'Atenas|Roma|Istambul|Sófia', 'Foi lá que se fizeram os primeiros Jogos Olímpicos modernos.'],
    ['k076', 3, 'Qual é a capital da Suíça?', 'Berna|Zurique|Genebra|Basileia', 'Zurique é a maior cidade, mas a capital é Berna.'],
    ['k077', 3, 'Qual é a capital da Polónia?', 'Varsóvia|Praga|Budapeste|Cracóvia', 'Praga é a capital da Chéquia e Budapeste é a da Hungria.'],
    ['k078', 2, 'Qual é a capital da Ucrânia?', 'Kiev|Moscovo|Varsóvia|Minsk', 'É a maior cidade do país e fica junto ao rio Dniepre.'],
    ['k079', 2, 'Qual é a capital do Brasil?', 'Brasília|Rio de Janeiro|São Paulo|Salvador', 'Foi construída de propósito para ser a capital, em 1960.'],
    ['k080', 1, 'Qual é a capital de Angola?', 'Luanda|Maputo|Praia|Bissau', 'É a maior cidade do país e fica junto ao mar.'],
    ['k081', 2, 'Qual é a capital de Cabo Verde?', 'Praia|Mindelo|Luanda|Bissau', 'Fica na ilha de Santiago.'],
    ['k082', 2, 'Qual é a capital de Moçambique?', 'Maputo|Beira|Luanda|Nampula', 'Fica no sul do país, junto ao oceano Índico.'],
    ['k083', 3, 'Qual é a capital da Austrália?', 'Camberra|Sydney|Melbourne|Perth', 'Sydney é a maior cidade, mas não é a capital.'],
    ['k084', 3, 'Qual é a capital do Canadá?', 'Otava|Toronto|Montreal|Vancouver', 'Toronto é a maior cidade, mas não é a capital.'],
    ['k085', 2, 'Qual é a capital dos Estados Unidos?', 'Washington|Nova Iorque|Los Angeles|Miami', 'É lá que fica a Casa Branca.'],
    ['k086', 1, 'Qual é a capital do Japão?', 'Tóquio|Pequim|Seul|Osaka', 'É uma das maiores cidades do mundo.'],
    ['k087', 2, 'Qual é a capital da China?', 'Pequim|Xangai|Hong Kong|Tóquio', 'Xangai é maior, mas a capital é Pequim.'],
    ['k088', 1, 'Qual é a capital da Rússia?', 'Moscovo|São Petersburgo|Kiev|Varsóvia', 'É a maior cidade do país. Fica na parte europeia.'],
    ['k089', 3, 'Qual é a capital de Marrocos?', 'Rabat|Casablanca|Marraquexe|Tânger', 'Casablanca é a maior cidade, mas a capital é Rabat.'],
    ['k090', 2, 'Qual é a capital da Argentina?', 'Buenos Aires|Santiago|Lima|Montevideu', 'Fica junto ao rio da Prata.'],
    ['k091', 2, 'Qual é a capital da Índia?', 'Nova Deli|Bombaim|Daca|Catmandu', 'Bombaim é também uma cidade enorme, junto ao mar.']
  ],
  'Países de língua portuguesa': [
    ['k100', 1, 'Em qual destes países o português é língua oficial?', 'Angola|Marrocos|Egito|África do Sul', 'Também é em Cabo Verde, na Guiné-Bissau, em Moçambique e em São Tomé e Príncipe.'],
    ['k101', 1, 'Qual é o maior país onde se fala português?', 'Brasil|Portugal|Angola|Moçambique', 'O Brasil é cerca de 92 vezes maior do que Portugal.'],
    ['k102', 1, 'Que língua se fala no Brasil?', 'Português|Espanhol|Brasileiro|Inglês', 'O português do Brasil tem outro sotaque e algumas palavras diferentes.'],
    ['k103', 1, 'Cabo Verde é…', 'um conjunto de ilhas|uma cidade de Angola|uma serra|um rio', 'É um arquipélago com dez ilhas, no oceano Atlântico.'],
    ['k104', 1, 'Que língua se fala no dia a dia em Cabo Verde, além do português?', 'Crioulo|Espanhol|Árabe|Francês', 'Em Lisboa também há muita gente que fala crioulo.'],
    ['k105', 3, 'Em que continente fica Timor-Leste?', 'Ásia|África|América|Europa', 'O português é uma das línguas oficiais deste país.'],
    ['k106', 3, 'Macau já foi governado por Portugal. A que país pertence hoje?', 'China|Japão|Índia|Brasil', 'Passou para a China em 1999.'],
    ['k107', 2, 'A morna é uma música de que país?', 'Cabo Verde|Brasil|Moçambique|Espanha', 'A cantora Cesária Évora tornou-a famosa em todo o mundo.'],
    ['k108', 2, 'De que país vem a kizomba?', 'Angola|Brasil|Portugal|Índia', 'Hoje dança-se em muitos países.'],
    ['k109', 1, 'De que país é a cachupa?', 'Cabo Verde|Itália|Japão|México', 'É um prato de milho e feijão, com carne ou peixe.'],
    ['k110', 2, 'Que oceano banha Moçambique?', 'Índico|Atlântico|Pacífico|Ártico', 'Moçambique fica na costa oriental de África.'],
    ['k111', 3, 'Que país africano de língua portuguesa fica quase em cima do Equador?', 'São Tomé e Príncipe|Cabo Verde|Moçambique|Guiné-Bissau', 'São duas ilhas pequenas, quentes e com muita chuva.']
  ],
  'Mundo': [
    ['k120', 2, 'Qual é o maior oceano do mundo?', 'Pacífico|Atlântico|Índico|Ártico', 'É maior do que todos os continentes juntos.'],
    ['k121', 2, 'Qual é o maior continente?', 'Ásia|África|América|Europa', 'É também o que tem mais gente.'],
    ['k122', 2, 'Qual é o continente mais pequeno?', 'Oceânia|Europa|Antártida|África', 'O maior país da Oceânia é a Austrália.'],
    ['k123', 1, 'Qual é o continente mais frio?', 'Antártida|Europa|América|Ásia', 'Está quase todo coberto de gelo.'],
    ['k124', 1, 'Qual é o maior país do mundo?', 'Rússia|China|Brasil|Estados Unidos', 'Tem uma parte na Europa e outra na Ásia.'],
    ['k125', 2, 'Que país tem mais gente?', 'Índia|Estados Unidos|Rússia|Brasil', 'Tem mais de 1400 milhões de habitantes. Já passou a China.'],
    ['k126', 1, 'Qual é a montanha mais alta do mundo?', 'Evereste|Pico|Monte Branco|Kilimanjaro', 'Tem quase 9000 metros. Fica nos Himalaias.'],
    ['k127', 1, 'Como se chama o maior deserto quente do mundo?', 'Sara|Gobi|Atacama|Namibe', 'Fica no norte de África. É quase do tamanho da China.'],
    ['k128', 1, 'Qual é a maior floresta tropical do mundo?', 'Amazónia|Monsanto|Gerês|Floresta Negra', 'A maior parte fica no Brasil.'],
    ['k129', 1, 'Em que país ficam as pirâmides de Gizé?', 'Egito|Grécia|China|Brasil', 'Têm cerca de 4500 anos.'],
    ['k130', 2, 'Que rio atravessa o Egito?', 'Nilo|Amazonas|Congo|Danúbio', 'Quase toda a gente do Egito vive perto dele.'],
    ['k131', 1, 'Em que cidade fica a Estátua da Liberdade?', 'Nova Iorque|Paris|Washington|Londres', 'Foi oferecida pela França aos Estados Unidos.'],
    ['k132', 1, 'Em que cidade fica o Cristo Redentor?', 'Rio de Janeiro|São Paulo|Brasília|Almada', 'O Cristo Rei, em Almada, foi inspirado nele.'],
    ['k133', 2, 'Em que país fica o Taj Mahal?', 'Índia|China|Turquia|Egito', 'É um túmulo de mármore branco, com quase 400 anos.'],
    ['k134', 3, 'Em que país fica Machu Picchu?', 'Peru|México|Brasil|Chile', 'É uma cidade dos Incas, no alto dos Andes.'],
    ['k135', 1, 'De que país vêm os cangurus?', 'Austrália|Brasil|Índia|África do Sul', 'Os coalas também vêm de lá.'],
    ['k136', 2, 'Que canal liga o Atlântico ao Pacífico?', 'Canal do Panamá|Canal de Suez|Canal da Mancha', 'Assim, os navios não têm de dar a volta à América do Sul.'],
    ['k137', 3, 'Que canal liga o Mediterrâneo ao mar Vermelho?', 'Canal de Suez|Canal do Panamá|Canal da Mancha', 'Fica no Egito. Poupa aos navios a volta a África.'],
    ['k138', 2, 'Quantos estados têm os Estados Unidos?', '50|27|12|100', 'A bandeira tem 50 estrelas, uma por cada estado.'],
    ['k139', 1, 'O que ocupa a maior parte da superfície da Terra?', 'Água|Florestas|Desertos|Cidades', 'Quase três quartos da Terra são oceanos.'],
    ['k140', 2, 'Onde vivem os ursos polares?', 'No Ártico|Na Antártida|Nos Alpes|Nos Andes', 'Os pinguins vivem no hemisfério sul: nunca se encontram.'],
    ['k141', 2, 'Qual é a maior ilha do mundo?', 'Gronelândia|Madagáscar|Islândia|Sicília', 'Está quase toda coberta de gelo.'],
    ['k142', 2, 'Que cordilheira atravessa a América do Sul de norte a sul?', 'Andes|Alpes|Himalaias|Pirenéus', 'É a cordilheira mais comprida em terra: cerca de 7000 km.'],
    ['k143', 2, 'Em que continente fica o Egito?', 'África|Europa|América|Oceânia', 'Só uma parte pequena, o Sinai, fica na Ásia.'],
    ['k144', 1, 'Em que continente fica Marrocos?', 'África|Europa|Ásia|América', 'Fica muito perto de Portugal, do outro lado do mar.'],
    ['k145', 3, 'Que continente tem mais países?', 'África|Europa|Ásia|Oceânia', 'Tem mais de 50 países.'],
    ['k146', 3, 'Em que cidade fica a sede das Nações Unidas (ONU)?', 'Nova Iorque|Washington|Paris|Bruxelas', 'Quase todos os países do mundo fazem parte da ONU.'],
    ['k147', 2, 'É verão em Portugal. Que estação é na Austrália?', 'Inverno|Verão|Primavera|Outono', 'No hemisfério sul, as estações são ao contrário.'],
    ['k148', 1, 'Um arquipélago é um conjunto de…', 'ilhas|montanhas|rios|cidades', 'Os Açores e Cabo Verde são arquipélagos.'],
    ['k149', 3, 'Em que cordilheira fica a montanha mais alta do mundo?', 'Himalaias|Andes|Alpes|Pirenéus', 'É o Evereste, entre o Nepal e a China.'],
    ['k150', 1, 'De que país é a bandeira branca com um círculo vermelho?', 'Japão|China|Itália|Brasil', 'O círculo é o Sol. Chama-se ao Japão a terra do sol nascente.'],
    ['k151', 1, 'De que país é a bandeira com uma folha vermelha?', 'Canadá|Japão|Suíça|Marrocos', 'É uma folha de ácer, uma árvore muito comum no Canadá.'],
    ['k152', 2, 'De que país é a bandeira vermelha com uma cruz branca no meio?', 'Suíça|Inglaterra|Polónia|Japão', 'É uma bandeira quadrada, o que é muito raro.'],
    ['k153', 1, 'De que país vem o sushi?', 'Japão|Itália|México|Índia', 'O Japão são ilhas: come-se muito peixe.'],
    ['k154', 1, 'De que país vêm os tacos?', 'México|China|França|Egito', 'São feitos com uma massa fina de milho.'],
    ['k155', 1, 'Que muralha com milhares de quilómetros fica na Ásia?', 'Muralha da China|Muralha de Óbidos|Muro de Berlim|Muralha de Ávila', 'Foi construída ao longo de muitos séculos.'],
    ['k156', 3, 'Que país é muito comprido e estreito, junto ao Pacífico?', 'Chile|Brasil|Argentina|Colômbia', 'Tem mais de 4000 km de norte a sul.']
  ],
  'Contornos': [
    ['k170', 1, 'Que país tem este contorno?', 'Itália|Espanha|Grécia|Noruega', 'Parece uma bota.', 'IT'],
    ['k171', 1, 'Que país tem este contorno?', 'Portugal|Espanha|Itália|Alemanha', 'É Portugal continental: um retângulo comprido, junto ao mar.', 'PT'],
    ['k172', 1, 'Que país tem este contorno?', 'Brasil|Angola|China|Portugal', 'Ocupa quase metade da América do Sul.', 'BR'],
    ['k173', 1, 'Que país tem este contorno?', 'Austrália|Brasil|Índia|Estados Unidos', 'É o maior país da Oceânia.', 'AU'],
    ['k174', 2, 'Que país tem este contorno?', 'Índia|China|Egito|Brasil', 'Faz um bico para sul, dentro do oceano Índico.', 'IN'],
    ['k175', 2, 'Que país tem este contorno?', 'Reino Unido|Japão|Itália|Portugal', 'É a Grã-Bretanha e o norte da ilha da Irlanda.', 'GB'],
    ['k176', 3, 'Que país tem este contorno?', 'Madagáscar|Portugal|Cuba|Japão', 'É uma grande ilha em frente a Moçambique.', 'MG'],
    ['k177', 2, 'Que país tem este contorno?', 'Espanha|França|Alemanha|Brasil', 'Falta-lhe um bocado do lado esquerdo: é onde encaixa Portugal.', 'ES'],
    ['k178', 2, 'Que país tem este contorno?', 'Japão|Reino Unido|Grécia|Cabo Verde', 'O Japão é feito de ilhas.', 'JP'],
    ['k179', 3, 'Que país tem este contorno?', 'Chile|Portugal|Itália|Vietname', 'É muito comprido e estreito, entre os Andes e o oceano Pacífico.', 'CL']
  ]
};

/* Dos temas do «Mais ou menos?», só os de curiosidade. «Vida» e «trabalho» são matéria do 8.º ano. */
var CULT_MAIS = ['tamanho', 'calor', 'chuva', 'relevo', 'gente', 'cidades'];
/* Pares que enganam: nível 2. Os outros são de nível 1. */
var CULT_MAIS_2 = ['area-MZ-ES', 'area-JP-GB', 'area-CD-DE', 'area-MG-GB', 'ano-quito-praia', 'jan-lisboa-novaiorque', 'jul-sydney-lisboa',
  'chuva-porto-londres', 'chuva-lima-madrid', 'chuva-mumbai-londres', 'chuva-novaiorque-lisboa', 'chuva-praia-porto', 'alt-estrela-pico', 'alt-kilimanjaro-teide', 'alt-estrela-vesuvio',
  'alt-fogo-teide', 'alt-aconcagua-branco', 'rio-amazonas-danubio', 'rio-tejo-tamisa', 'rio-volga-tejo', 'pop-JP-AU', 'pop-NG-RU', 'pop-PT-MZ', 'pop-BD-DE', 'densidade-NL-PT', 'densidade-BD-BR',
  'hab-braga-coimbra', 'hab-amadora-setubal', 'areamet-londres-madrid', 'areamet-luanda-lisboa', 'areamet-istambul-roma'];

/* Numa turma, só sai uma de cada grupo. */
var CULT_IGUAIS = ['k002 k003', 'k007 c34', 'k010 k011', 'k012 k014', 'k017 m-hab-lisboa-porto', 'k018 n39 m-alt-estrela-pico', 'k020 m-rio-tejo-mondego', 'k046 k170', 'k051 m-rio-tejo-tamisa',
  'k060 m-areamet-istambul-roma', 'k101 m-pop-PT-BR m-area-PT-BR k172', 'k103 k148', 'k122 k173', 'k124 m-area-RU-CN m-pop-NG-RU', 'k125 m-pop-IN-US', 'k126 k149 m-alt-evereste-branco', 'k127 b23',
  'k128 m-chuva-manaus-lisboa', 'k130 m-rio-tejo-nilo m-areamet-cairo-londres', 'k142 m-alt-aconcagua-branco', 'k147 m-jan-lisboa-rio m-jul-sydney-lisboa', 'k156 k179', 'k016 k120', 'k131 k146', 'k040 k041', 'k071 k047', 'k048 k070'];

/* Que cultura geral combina com cada tema (ids de TEMAS, em js/temas.js). Também se pode pôr o nome de
   um grupo de CULT_LINHAS ou, com «m-», uma medida do «Mais ou menos?». */
var CULT_TEMAS = {
  terra: 'Contornos m-area k005 k046 k129 k131 k132 k133 k134 k139 k155',
  localizacao: 'Capitais k001 k002 k003 k010 k011 k014 k015 k016 k022 k023 k029 k034 k040 k041 k053 k054 k060 k105 k110 k111 k120 k121 k122 k143 k144 k145 k148',
  clima: 'm-chuva m-ano m-jan m-jul k018 k026 k057 k111 k123 k127 k128 k135 k140 k141 k147',
  relevo: 'm-alt m-rio k018 k019 k020 k021 k023 k024 k025 k030 k032 k033 k051 k052 k054 k057 k058 k126 k130 k142 k148 k149',
  populacao: 'm-pop m-densidade k017 k041 k101 k121 k125 k130',
  migracoes: 'Países k009 k031 k042 k071 k076 k146 k150 k151 k152 k153 k154',
  cidades: 'Lisboa m-hab m-areamet k013 k017 k024 k027 k028 k047 k048 k049 k050 k056 k060 k074 k079 k083 k086 k087',
  recursos: 'k026 k033 k127 k128 k130 k139 k141',
  primario: 'k009 k026 k055 k109 k128 k153 k154',
  industria: 'k026 k042 k085 k086 k087 k091',
  comercio: 'k005 k022 k024 k028 k030 k042 k045 k047 k048 k049 k050 k055 k056 k129 k131 k132 k133 k134 k155',
  transportes: 'k002 k004 k008 k029 k054 k059 k136 k137',
  desenvolvimento: 'Países m-pop k040 k041 k125 k145 k146',
  riscos: 'm-chuva k007 k025 k030 k057 k127 k128 k139 k140 k141'
};
var CULT_TEMAS_L = {};
Object.keys(CULT_TEMAS).forEach(function (t) { CULT_TEMAS_L[t] = CULT_TEMAS[t].split(' '); });
function cultLigada(q, tema) {
  var l = CULT_TEMAS_L[tema] || [];
  return l.indexOf(q.id) >= 0 || l.indexOf(q.mais ? 'm-' + q.mais[0] : q.conteudo.split(' ')[0]) >= 0;
}

/* id -> pergunta, no formato do banco. As do «Mais ou menos?» levam também mais: [medida, um, outro, porquê]. */
var CULTURA = (function () {
  var m = {};
  Object.keys(CULT_LINHAS).forEach(function (tema) {
    CULT_LINHAS[tema].forEach(function (l) { m[l[0]] = { id: l[0], tipo: 'escolha', cultura: 1, conteudo: tema, dificuldade: l[1], enunciado: l[2], opcoes: l[3].split('|'), correta: 0, explicacao: l[4], imagem: l[5] ? { forma: l[5] } : undefined }; });
  });
  CULT_MAIS.forEach(function (tema) {
    MAIS_PARES[tema].forEach(function (p) {
      var k = p.slice(0, 3).join('-');
      m['m-' + k] = { id: 'm-' + k, tipo: 'escolha', cultura: 1, conteudo: MAIS_MEDE[p[0]].q, dificuldade: CULT_MAIS_2.indexOf(k) >= 0 ? 2 : 1, enunciado: MAIS_MEDE[p[0]].q,
        opcoes: [maisNome(p[1]), maisNome(p[2])], correta: maisValor(p[0], p[1]) > maisValor(p[0], p[2]) ? 0 : 1, explicacao: p[3], mais: p };
    });
  });
  return m;
})();
/* A mesma pergunta para um quiz: com o conteúdo «Cultura geral» e, nas do «Mais ou menos?», os números na explicação. */
function cultSessao(id) {
  var q = CULTURA[id]; if (!q) return undefined;
  q = Object.assign({}, q, { conteudo: 'Cultura geral' });
  if (q.mais) {
    var m = MAIS_MEDE[q.mais[0]], v = function (i) { return maisNome(q.mais[i]) + ': ' + maisTexto(q.mais[0], maisValor(q.mais[0], q.mais[i])).replace(/milhões$/, 'milhões de') + (m.graus ? ', ' : ' ') + m.u + '. '; };
    q.explicacao = q.explicacao + ' ' + v(1) + v(2) + 'Fonte: ' + m.fonte + '.';
  }
  return q;
}
