/* =====================================================================
   «DE QUE LADO ESTÁS?»: as frases do debate (js/lado.js), para o 7.º e o 8.º ano.
   Para acrescentar uma, basta uma entrada em LADO_FRASES:
     id     não mudar depois de publicada (as aulas preparadas guardam-na)
     tema   id de js/temas.js; é dele que sai o ano
     cad    partes do Caderno onde aparece, no botão "Recursos" ('pes-' serve para todas as da pesca)
     f      a frase ou a pergunta, curta
     lados  de 2 a 4: [nome, uma razão para ajudar as ilhas que estão paradas]
     e      a pergunta «E se…?» do fim, para ver se alguém muda de ideias
   Regras: todos os lados têm de se poder defender (não há resposta certa); nada de política
   partidária, nem de perguntas que exponham a vida de um aluno (família, dinheiro, origem).
   ===================================================================== */
var LADO_CD = function (sim, nao) { return [['Concordo', sim], ['Discordo', nao]]; };
var LADO_FRASES = [
  /* 7.º ano */
  { id: 'onde-viver', tema: 'terra', cad: ['ter-paisagem', 'ter-tipos'], f: 'Onde gostavam mais de viver?',
    lados: [['Na montanha', 'O ar é limpo e a vista é bonita.'], ['Na praia', 'Podemos ir ao mar todos os dias.'], ['Na cidade', 'Há de tudo perto de casa.'], ['No campo', 'Há sossego e muito espaço.']],
    e: 'E se tivessem de ir a pé para a escola todos os dias?' },
  { id: 'predios-altos', tema: 'terra', cad: ['ter-mudanca'], f: 'Lisboa ficava melhor com mais prédios altos.',
    lados: LADO_CD('Cabem mais casas em menos terreno.', 'Tapam o sol e a vista do rio.'), e: 'E se o prédio alto fosse mesmo à frente da vossa janela?' },
  { id: 'mapa-telemovel', tema: 'terra', cad: ['map-'], f: 'Com o telemóvel, já não é preciso saber ler mapas.',
    lados: LADO_CD('O telemóvel diz o caminho todo.', 'Sem bateria ou sem rede, ficamos perdidos.'), e: 'E se o telemóvel se enganar no caminho?' },
  { id: 'ilha-deserta', tema: 'localizacao', cad: ['loc-rosa', 'loc-relativa', 'loc-absoluta'], f: 'Estão perdidos numa ilha. Só podem levar uma coisa. Qual?',
    lados: [['Um mapa da ilha', 'Mostra onde há água e caminhos.'], ['Uma bússola', 'Diz sempre onde é o norte.'], ['Um GPS com pouca bateria', 'Diz o sítio certo onde estamos.']],
    e: 'E se viesse um nevoeiro e não se visse nada à volta?' },
  { id: 'uniao-europeia', tema: 'localizacao', cad: ['loc-ue', 'loc-adesao'], f: 'O que é mais útil na União Europeia?',
    lados: [['Viajar com facilidade', 'Vamos a muitos países sem passaporte.'], ['Ter a mesma moeda', 'Em muitos países pagamos com euros.'], ['Estudar noutro país', 'Aprendemos línguas e fazemos amigos.'], ['Receber dinheiro para obras', 'Ajuda a fazer estradas e escolas.']],
    e: 'E se nunca saíssem de Portugal?' },
  { id: 'sempre-calor', tema: 'clima', cad: ['cli-'], f: 'É melhor viver onde faz sempre calor.',
    lados: LADO_CD('Podemos andar na rua o ano todo.', 'Com muito calor, dorme-se mal.'), e: 'E se chovesse quase todos os dias, como na floresta equatorial?' },
  { id: 'um-mes-fora', tema: 'clima', cad: ['bio-quentes', 'bio-frios'], f: 'Têm de passar um mês num destes sítios. Qual?',
    lados: [['Deserto do Saara', 'À noite, o céu está cheio de estrelas.'], ['Floresta da Amazónia', 'Há água, sombra e muitos animais.'], ['Gronelândia', 'Vemos glaciares e icebergues.'], ['Savana africana', 'Vemos leões, zebras e elefantes.']],
    e: 'E se só pudessem levar uma mochila pequena?' },
  { id: 'cortar-floresta', tema: 'clima', cad: ['bio-destruicao'], f: 'Cortar floresta para fazer campos é sempre errado.',
    lados: LADO_CD('Os animais ficam sem casa.', 'As pessoas precisam de campos para ter comida.'), e: 'E se plantassem uma árvore nova por cada árvore cortada?' },
  { id: 'casas-praia', tema: 'relevo', cad: ['lit-gestao', 'lit-avanco'], f: 'Devia ser proibido ter casas mesmo à beira do mar.',
    lados: LADO_CD('O mar avança e as casas podem cair.', 'Há quem viva ali há muitos anos.'), e: 'E se fosse uma aldeia de pescadores com cem anos?' },
  { id: 'barragem', tema: 'relevo', cad: ['rio-barragens'], f: 'Vale a pena mudar uma aldeia de sítio para fazer uma barragem.',
    lados: LADO_CD('A barragem dá água e luz a muita gente.', 'As pessoas perdem a terra onde cresceram.'), e: 'E se fosse a vossa rua a ficar debaixo de água?' },
  { id: 'rio-ou-monte', tema: 'relevo', cad: ['rio-leitos', 'rio-caudal', 'rel-formas'], f: 'Onde faziam a vossa casa?',
    lados: [['Ao pé do rio', 'Há água e terra boa para cultivar.'], ['No alto do monte', 'Não há cheias e vemos ao longe.']], e: 'E se chovesse sem parar durante uma semana?' },
  /* 8.º ano */
  { id: 'cem-anos', tema: 'populacao', cad: ['pop-mortalidade', 'pop-etaria'], f: 'Viver até aos 100 anos é bom.',
    lados: LADO_CD('Podemos conhecer os bisnetos.', 'Só é bom com saúde e com companhia.'), e: 'E se quase toda a gente vivesse até aos 100 anos?' },
  { id: 'mais-bebes', tema: 'populacao', cad: ['pop-politicas', 'pop-portugal'], f: 'Em Portugal nascem poucos bebés. O que ajudava mais?',
    lados: [['Mais creches', 'Os pais têm onde deixar os filhos.'], ['Casas mais baratas', 'Os jovens podem ter a sua casa.'], ['Melhores empregos', 'Quem ganha bem não precisa de sair do país.'], ['Mais tempo livre', 'Os pais podem estar com os filhos.']],
    e: 'E se vivessem numa aldeia onde já quase não há crianças?' },
  { id: 'ganhar-o-dobro', tema: 'migracoes', cad: ['mob-'], f: 'Oferecem-vos o dobro do dinheiro para trabalhar noutro país. O que fazem?',
    lados: [['Vamos', 'Ganhamos mais e conhecemos um país novo.'], ['Ficamos', 'Aqui temos os amigos e a família.']], e: 'E se não soubessem falar a língua desse país?' },
  { id: 'conhecer-cultura', tema: 'migracoes', cad: ['div-'], f: 'Qual é a melhor maneira de conhecer outra cultura?',
    lados: [['Provar a comida', 'Cada prato conta uma história.'], ['Ouvir a música', 'Sentimos a alegria sem saber a língua.'], ['Aprender a língua', 'Podemos falar com as pessoas.'], ['Viajar até lá', 'Vemos tudo com os nossos olhos.']],
    e: 'E se só tivessem uma tarde, aqui na escola?' },
  { id: 'cidade-campo', tema: 'cidades', cad: ['fix-rural-urbano', 'fix-atrativas'], f: 'É melhor viver na cidade do que no campo.',
    lados: LADO_CD('Há hospitais, lojas e transportes perto.', 'No campo há sossego e mais espaço.'), e: 'E se tivessem 80 anos?' },
  { id: 'centro-sem-carros', tema: 'cidades', cad: ['fix-problemas', 'fix-solucoes', 'tra-impactes'], f: 'No centro de Lisboa não deviam entrar carros.',
    lados: LADO_CD('Há menos barulho e menos fumo.', 'Há pessoas que precisam do carro.'), e: 'E se tivessem de ir buscar uma pessoa que anda mal?' },
  { id: 'terreno-alcantara', tema: 'cidades', cad: ['fix-funcoes', 'fix-solucoes'], f: 'Há um terreno vazio em Alcântara. O que fazemos lá?',
    lados: [['Casas', 'Há muita gente à procura de casa.'], ['Um jardim', 'Faz sombra e junta os vizinhos.'], ['Um campo de jogos', 'Os jovens têm onde jogar.'], ['Um centro de saúde', 'As consultas ficam mais perto.']],
    e: 'E se o terreno fosse mesmo ao lado da vossa casa?' },
  { id: 'mina-aldeia', tema: 'recursos', cad: ['min-', 'rec-naturais'], f: 'Abrir uma mina perto de uma aldeia é boa ideia.',
    lados: LADO_CD('Dá trabalho a quem lá vive.', 'Faz pó e barulho e pode sujar a água.'), e: 'E se a mina tivesse os metais de que são feitos os telemóveis?' },
  { id: 'garrafas-plastico', tema: 'recursos', cad: ['rec-consumo'], f: 'As garrafas de plástico deviam acabar.',
    lados: LADO_CD('Muitas vão parar ao mar.', 'São leves e não se partem.'), e: 'E se houvesse falta de água na torneira durante uma semana?' },
  { id: 'fruta-da-epoca', tema: 'primario', cad: ['agr-'], f: 'Devíamos comer só fruta da época, produzida em Portugal.',
    lados: LADO_CD('Vem de perto e tem mais sabor.', 'Há fruta de que gostamos e que vem de longe.'), e: 'E se a fruta de fora fosse mais barata?' },
  { id: 'peixe-mar-viveiro', tema: 'primario', cad: ['pes-tipos', 'pes-impactes', 'pes-sustentavel'], f: 'Que peixe compravam?',
    lados: [['Pescado no mar', 'Dá trabalho aos nossos pescadores.'], ['Criado em viveiro', 'Assim pesca-se menos no mar.']], e: 'E se já houvesse muito pouco peixe no mar?' },
  { id: 'fabrica-bairro', tema: 'industria', cad: ['ind-localizacao', 'ind-impactes', 'ind-portugal'], f: 'Uma fábrica nova no bairro é uma boa notícia.',
    lados: LADO_CD('Há mais empregos perto de casa.', 'Traz camiões, barulho e fumo.'), e: 'E se a fábrica trabalhasse também de noite?' },
  { id: 'roupa-portugal', tema: 'industria', cad: ['ind-mundo', 'ind-transformadora'], f: 'Vale a pena pagar mais por roupa feita em Portugal.',
    lados: LADO_CD('Ajuda as fábricas e os empregos de cá.', 'Com o mesmo dinheiro compramos mais roupa.'), e: 'E se só tivessem 20 € para gastar?' },
  { id: 'turistas-lisboa', tema: 'comercio', cad: ['tur-'], f: 'Lisboa tem turistas a mais.',
    lados: LADO_CD('Os elétricos vão cheios e as casas ficam caras.', 'Os turistas dão trabalho a muita gente.'), e: 'E se tivessem um café em Belém?' },
  { id: 'loja-internet', tema: 'comercio', cad: ['com-'], f: 'É melhor comprar na loja do bairro do que na internet.',
    lados: LADO_CD('Vemos o produto e falamos com alguém.', 'Há mais escolha e entregam em casa.'), e: 'E se a loja do bairro fosse fechar?' },
  { id: 'ir-para-escola', tema: 'transportes', cad: ['tra-modos', 'tra-escolha', 'tra-sustentavel'], f: 'Qual é a melhor maneira de ir para a escola?',
    lados: [['A pé', 'É grátis e faz bem à saúde.'], ['De transportes públicos', 'Leva muita gente de uma vez.'], ['De bicicleta', 'É rápida e não deita fumo.'], ['De carro', 'Não apanhamos chuva.']],
    e: 'E se a escola ficasse a 10 quilómetros de casa?' },
  { id: 'dia-sem-internet', tema: 'transportes', cad: ['tel-'], f: 'Um dia inteiro sem internet fazia-nos bem.',
    lados: LADO_CD('Falamos mais uns com os outros.', 'Precisamos dela para estudar e falar.'), e: 'E se nesse dia precisassem de avisar alguém com urgência?' }
];
