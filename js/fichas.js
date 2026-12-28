/* =====================================================================
   FICHAS DE AULA: folhas A4 para imprimir, em cinco grupos: Bases, 7.º ano, 8.º ano, NEE e Autoavaliação.
   Para acrescentar uma ficha: uma entrada em FICHAS, o id no sítio certo de FIC_GRUPOS e os ficheiros em fichas/
     <id>.pdf             a ficha
     <id>-solucoes.pdf    as soluções (sol: false se não houver)
     <id>.docx            a versão para editar em Word (word: false se não houver)
     <id>.png             a miniatura (só a figura principal, cerca de 500 px de largura)
   Dentro de cada grupo, as fichas seguem a ordem em que a matéria é dada (FIC_GRUPOS).
   nee: o ano, numa ficha só NEE (js/fichas-sozinho.js).
   ===================================================================== */
/* As fichas «Exercícios», «Bases» e «Autoavaliação» podem ser em frente e verso. As outras com duas páginas são só de um lado: os alunos precisam das duas à vista (ou recortam uma). */
var FICHAS = [
  { id: 'bases-rosa-dos-ventos', t: 'A rosa dos ventos', d: 'Pontos cardeais e colaterais, o Sol, a bússola e caminhos num bairro.', tempo: '45 min', modo: 'Individual' },
  { id: 'bases-continentes', t: 'Continentes e oceanos', d: 'Nomes no mapa, animais, tamanho dos continentes e países onde se fala português.', tempo: '45 min', modo: 'Individual' },
  { id: 'bases-europa', t: 'Os países da Europa', d: 'Vinte países no mapa, sete capitais e a União Europeia.', tempo: '45 min', modo: 'Individual' },
  { id: 'bases-portugal', t: 'Conhecer Portugal', d: 'Fronteiras, rios, distritos, Açores e Madeira.', tempo: '45 min', modo: 'Individual' },
  { id: 'bases-linhas-da-terra', t: 'As linhas da Terra', d: 'Equador, trópicos, Greenwich, latitude e longitude.', tempo: '45 min', modo: 'Individual' },
  { id: 'bases-paises-do-mundo', t: 'Países do mundo', d: 'Catorze países no mapa, capitais, continentes e população.', tempo: '45 min', modo: 'Individual' },
  { id: 'bases-ler-um-mapa', t: 'Ler um mapa', d: 'Título, legenda, escala, orientação e fonte. É preciso uma régua.', tempo: '45 min', modo: 'Individual' },
  { id: 'bases-ler-graficos', t: 'Ler gráficos', d: 'Gráficos de barras, de linha e circulares: ler, completar e escolher.', tempo: '45 min', modo: 'Individual' },
  { id: 'volta-ao-mundo', t: 'Volta ao mundo em 12 paragens', d: 'Descobrem 12 países por pistas e traçam a rota no mapa.', tempo: '30 min', modo: 'Pares' },
  { id: 'caca-ao-tesouro', t: 'Caça ao tesouro com coordenadas', d: 'A latitude e a longitude dão as letras do nome de uma ilha.', tempo: '30 min', modo: 'Individual ou pares' },
  { id: 'cofre-secreto', t: 'O cofre secreto', d: 'Seguem pistas nos mapas de Lisboa e de Portugal e descobrem o código de dois cofres.', tempo: '35 min', modo: 'Individual ou pares' },
  { id: 'batalha-naval', t: 'Batalha naval no mapa-mundo', d: 'Procuram os barcos do colega com a latitude e a longitude. Tem exercícios no fim.', tempo: '45 min', modo: 'Pares' },
  { id: 'grandes-cidades', t: 'Mais ou menos? As grandes cidades do mundo', d: 'Apostam qual tem mais gente, procuram dez cidades no mapa e confirmam num gráfico.', tempo: '45 min', modo: 'Individual ou pares' },
  { id: 'intruso-7', t: 'Qual é o intruso? Paisagem, mapas e localização', d: 'Riscam o que não pertence ao grupo, explicam porquê e inventam intrusos.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'intruso-8', t: 'Qual é o intruso? População e cidades', d: 'Riscam o que não pertence ao grupo, explicam porquê e inventam intrusos.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'constroi-a-tua-cidade', t: 'Constrói a tua cidade', d: 'Põem casas, lojas e fábricas numa planta, com oito regras.', tempo: '40 min', modo: 'Grupo' },
  { id: 'detetives-do-bairro', t: 'Detetives do bairro', d: 'Observam uma rua, descobrem o que é problema urbano e propõem soluções.', tempo: '35 min', modo: 'Individual ou pares' },
  { id: 'desenha-a-ilha', t: 'Desenha a ilha', d: 'Desenham uma ilha passo a passo e usam a rosa dos ventos e a escala.', tempo: '40 min', modo: 'Individual' },
  { id: 'viagem-da-camisola', t: 'A viagem da camisola', d: 'Põem nove desenhos por ordem e descobrem os setores de atividade.', tempo: '35 min', modo: 'Individual ou pares' },
  { id: 'portugal-a-mesa', t: 'Portugal à mesa', d: 'Onze pistas para descobrir o que se produz em cada região do país.', tempo: '40 min', modo: 'Pares' },
  { id: 'ultimo-peixe', t: 'O último peixe', d: 'Jogo de pesca com duas partidas: sem regras e com regras. O mar aguenta?', tempo: '45 min', modo: 'Grupo de 4' },
  { id: 'onde-pomos-a-fabrica', t: 'Onde pomos a fábrica?', d: 'Escolhem o melhor lugar para três fábricas, num mapa inventado.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'apanha-o-metro', t: 'Apanha o metro', d: 'Contam ligações e minutos numa rede e escolhem o transporte certo.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'grafico-do-clima', t: 'Monta o gráfico do clima', d: 'Desenham o gráfico de Lisboa e descobrem três cidades pelo clima.', tempo: '45 min', modo: 'Individual' },
  { id: 'puzzle-dos-biomas', t: 'Puzzle dos biomas', d: 'Recortam 18 peças e colam cada uma no bioma certo.', tempo: '45 min', modo: 'Individual ou pares' },
  { id: 'perfil-da-serra', t: 'O perfil da serra', d: 'Pintam um mapa com curvas de nível e desenham a serra vista de lado.', tempo: '45 min', modo: 'Individual' },
  { id: 'viagem-do-rio', t: 'A viagem do rio', d: 'Uma gota de água vai da nascente à foz: vales, leitos, cheias e barragem.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'palavras-cruzadas-meio-natural', t: 'Palavras cruzadas: o meio natural', d: 'Uma folha de clima e biomas e outra de relevo, rios e litoral. Podem dar-se em separado.', tempo: '20 min cada', modo: 'Individual ou pares' },
  { id: 'familia-que-mudou', t: 'A família que mudou de casa', d: 'Põem uma banda desenhada por ordem: do campo a Lisboa e aos subúrbios.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'energia-para-uma-ilha', t: 'Energia para uma ilha', d: 'Escolhem as centrais de uma ilha, com 100 moedas para gastar.', tempo: '45 min', modo: 'Grupo' },
  { id: 'agencia-de-viagens', t: 'Agência de viagens', d: 'Encontram o destino de seis clientes e fazem um cartaz de Alcântara.', tempo: '45 min', modo: 'Individual ou pares' },
  { id: 'palavras-cruzadas-economia', t: 'Palavras cruzadas: atividades económicas', d: 'Uma folha do setor primário e outra de indústria, comércio e turismo. Podem dar-se em separado.', tempo: '20 min cada', modo: 'Individual ou pares' },
  { id: 'exercicios-localizacao', t: 'Exercícios: onde fica?', d: 'Rosa dos ventos, mapa de Portugal, continentes e coordenadas.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-clima', t: 'Exercícios: que tempo faz no mundo?', d: 'Zonas climáticas, temperatura, chuva e biomas.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-relevo', t: 'Exercícios: montanhas, vales e planícies', d: 'Formas de relevo, altitude, curvas de nível e temperatura.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-rios', t: 'Exercícios: rios de cá e de lá', d: 'Percurso do rio, tipos de foz, caudal e cheias.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-litoral', t: 'Exercícios: a nossa costa', d: 'Formas do litoral, recuo da arriba e proteção da costa.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-cidades', t: 'Exercícios: viver na cidade', d: 'Rural e urbano, funções, plantas, problemas e taxa de urbanização.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-recursos-setores', t: 'Exercícios: recursos e trabalho', d: 'Recursos, setores de atividade, população ativa e os 3 R.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-agricultura-pesca', t: 'Exercícios: do campo e do mar', d: 'Tipos de agricultura, alimentos do mundo e pesca.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-industria-comercio', t: 'Exercícios: fabricar, comprar e vender', d: 'Matérias-primas, localização da fábrica, moedas e balança comercial.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-turismo-transportes', t: 'Exercícios: viajar', d: 'Meios de transporte, monumentos, tipos de turismo e redes.', tempo: '45 min', modo: 'Individual' },
  { id: 'autoavaliacao', t: 'Como correu o meu trabalho?', d: 'Para a última aula: cruzes, pontos fortes e fracos, aspetos a melhorar e o nível que acham que merecem.', tempo: '45 min', modo: 'Individual', sol: false }
];
/* Os grupos da página. A ordem dos ids é a ordem em que a matéria é dada no ano (a do índice do manual e do Caderno).
   Uma ficha nova só aparece depois de entrar aqui. mur:<id> é um caso Murdoku; mur:regras, a folha «como se joga». */
var FIC_GRUPOS = [
  { id: 'bases', b: 'Bases', n: 'Bases da Geografia', l: ['bases-ler-um-mapa', 'bases-rosa-dos-ventos', 'bases-linhas-da-terra', 'bases-continentes', 'bases-paises-do-mundo', 'bases-portugal', 'bases-europa', 'bases-ler-graficos'] },
  { id: '7', b: '7.º ano', n: '7.º ano', l: [
    /* localização */ 'desenha-a-ilha', 'cofre-secreto', 'caca-ao-tesouro', 'batalha-naval', 'exercicios-localizacao', 'intruso-7', 'volta-ao-mundo',
    /* clima e biomas */ 'grafico-do-clima', 'exercicios-clima', 'puzzle-dos-biomas',
    /* relevo, rios e litoral */ 'exercicios-relevo', 'perfil-da-serra', 'viagem-do-rio', 'exercicios-rios', 'exercicios-litoral', 'palavras-cruzadas-meio-natural'] },
  { id: '8', b: '8.º ano', n: '8.º ano', l: [
    /* população e migrações */ 'mur:regras', 'mur:populacao', 'volta-ao-mundo', 'mur:distribuicao',
    /* cidades */ 'grandes-cidades', 'familia-que-mudou', 'constroi-a-tua-cidade', 'mur:funcoes', 'mur:cidade', 'detetives-do-bairro', 'exercicios-cidades', 'intruso-8',
    /* recursos e setores */ 'viagem-da-camisola', 'exercicios-recursos-setores', 'energia-para-uma-ilha',
    /* agricultura e pesca */ 'portugal-a-mesa', 'exercicios-agricultura-pesca', 'ultimo-peixe',
    /* indústria, comércio e turismo */ 'onde-pomos-a-fabrica', 'exercicios-industria-comercio', 'agencia-de-viagens', 'palavras-cruzadas-economia',
    /* transportes */ 'apanha-o-metro', 'exercicios-turismo-transportes'] },
  { id: 'nee', b: 'NEE', n: 'NEE', l: [
    /* localização */ 'sozinho-rosa-pintar', 'sozinho-rosa-escrever', 'sozinho-tracar-pontos', 'sozinho-setas', 'sozinho-mapa-terra-mar', 'sozinho-mapa-continentes',
    /* clima */ 'sozinho-ligar-tempo', 'sozinho-quente-frio', 'sozinho-ligar-animais', 'sozinho-labirinto-oasis',
    /* relevo e paisagens */ 'sozinho-ligar-relevo', 'sozinho-com-casas', 'sozinho-pintar-numeros', 'sozinho-contar', 'sozinho-diferencas-montanha', 'sozinho-diferencas-campo', 'sozinho-copiar',
    /* rio e litoral */ 'sozinho-diferencas-praia', 'sozinho-limpar-praia', 'sozinho-labirinto-mar', 'sozinho-pontos-cacilheiro', 'sozinho-tracar-lugares', 'sozinho-todas',
    /* 8.º ano */ 'simples-volta-ao-mundo', 'simples-constroi-a-tua-cidade', 'simples-detetives-do-bairro'] },
  { id: 'auto', b: 'Autoavaliação', n: 'Autoavaliação', l: ['autoavaliacao'] }
];
var FIC = { grupo: '' };

function ficCartao(mini, t, d, meta, botoes) {
  return '<article class="imp-cartao"><div class="imp-mini fic-mini">' + mini + '</div><h3>' + esc(t) + '</h3><p class="fic-d">' + esc(d) + '</p>' +
    '<div class="meta">' + meta.filter(Boolean).map(function (x) { return '<span class="etq">' + esc(x) + '</span>'; }).join('') + '</div><div class="acoes">' + botoes + '</div></article>';
}
function fichaCartao(id) {
  var f = FICHAS.filter(function (x) { return x.id === id; })[0], b = 'fichas/' + id;
  return ficCartao('<img src="' + b + '.png" alt="" loading="lazy">', f.t, f.d, [f.nee, f.tempo, f.modo],
    '<a class="btn p s" href="' + b + '.pdf" target="_blank" rel="noopener">Ficha</a>' + (f.sol === false ? '' : '<a class="btn o s" href="' + b + '-solucoes.pdf" target="_blank" rel="noopener">Soluções</a>') +
    (f.word === false ? '' : '<a class="fic-word" href="' + b + '.docx" download>Word</a>'));
}
function murCartao(id) {
  if (id === 'regras') return ficCartao(murTabuleiro(MUR_EXEMPLO, 'mex'), 'Murdoku: como se joga', 'Regras e exemplo resolvido, para projetar antes do primeiro caso.', [], '<button class="btn p s" data-mur="regras">Abrir</button><button class="btn o s" data-mur="tudo">Os 4 casos</button>');
  var c = MURDOKU.filter(function (x) { return x.id === id; })[0];
  return ficCartao(murTabuleiro(c, 'm' + id), 'Murdoku ' + (MURDOKU.indexOf(c) + 1) + ': ' + c.t, 'Mistério de dedução sobre ' + c.tema.charAt(0).toLowerCase() + c.tema.slice(1) + '.', [c.nivel],
    '<button class="btn p s" data-mur="' + id + '">Ficha</button><button class="btn o s" data-mur="' + id + '" data-sol="1">Soluções</button>');
}
function renderFichas(app) {
  if (MUR.sel) return renderMurFolha(app);
  var chip = function (id, n) { var on = FIC.grupo === id; return '<button class="chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-grupo="' + id + '">' + n + '</button>'; };
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Fichas de aula</h1></div>' +
    '<p class="imp-intro">Folhas A4 para imprimir antes da aula. <b>Ficha</b> abre a folha dos alunos e <b>Soluções</b> abre a do professor. As fichas <b>Exercícios</b>, as <b>Bases da Geografia</b> e a <b>Autoavaliação</b> podem ser impressas em frente e verso. As outras fichas com duas páginas são para imprimir <b>só de um lado</b>, em duas folhas, para os alunos as terem lado a lado.</p>' +
    '<div class="filtro"><div class="filtro-l">' + chip('', 'Tudo') + FIC_GRUPOS.map(function (g) { return chip(g.id, g.b); }).join('') + '</div></div>' +
    FIC_GRUPOS.filter(function (g) { return !FIC.grupo || FIC.grupo === g.id; }).map(function (g) {
      return '<h2 class="imp-g fic-ano">' + g.n + '</h2><div class="fic-cartoes">' + g.l.map(function (id) { return id.indexOf('mur:') === 0 ? murCartao(id.slice(4)) : fichaCartao(id); }).join('') + '</div>';
    }).join('') + '</div>';
  $$('[data-grupo]', app).forEach(function (b) { b.onclick = function () { FIC.grupo = b.dataset.grupo; renderFichas(app); $('[data-grupo="' + FIC.grupo + '"]', app).focus({ preventScroll: true }); }; });
  $$('[data-mur]', app).forEach(function (b) { b.onclick = function () { MUR.sel = b.dataset.mur; MUR.sol = !!b.dataset.sol; renderFichas(app); window.scrollTo(0, 0); }; });
}
