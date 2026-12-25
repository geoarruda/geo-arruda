/* =====================================================================
   FICHAS DE AULA: folhas A4 para imprimir, arrumadas por ano e tema.
   Para acrescentar uma ficha: uma entrada em FICHAS e os ficheiros em fichas/
     <id>.pdf             a ficha
     <id>-solucoes.pdf    as soluções (sol: false se não houver)
     <id>.docx            a versão para editar em Word (word: false se não houver)
     <id>.png             a miniatura do cartão (só a figura principal, cerca de 500 px de largura)
   onde: 7, 8, 9 ou 'sozinho' (pasta à parte, que só abre no seu botão; entradas em js/fichas-sozinho.js). Uma ficha pode estar em mais do que um sítio.
   Os casos Murdoku (js/murdoku.js) entram aqui sozinhos, no 8.º ano.
   ===================================================================== */
/* As fichas «Exercícios» podem ser em frente e verso. As outras com duas páginas são só de um lado: os alunos precisam das duas à vista (ou recortam uma). */
var FICHAS = [
  { id: 'volta-ao-mundo', onde: [7, 8], tema: 'Países e continentes', t: 'Volta ao mundo em 12 paragens', d: 'Descobrem 12 países por pistas e traçam a rota no mapa.', tempo: '30 min', modo: 'Pares' },
  { id: 'caca-ao-tesouro', onde: [7], tema: 'Localização', t: 'Caça ao tesouro com coordenadas', d: 'A latitude e a longitude dão as letras do nome de uma ilha.', tempo: '30 min', modo: 'Individual ou pares' },
  { id: 'constroi-a-tua-cidade', onde: [8], tema: 'Espaços urbanos', t: 'Constrói a tua cidade', d: 'Põem casas, lojas e fábricas numa planta, com oito regras.', tempo: '40 min', modo: 'Grupo' },
  { id: 'detetives-do-bairro', onde: [8], tema: 'Espaços urbanos', t: 'Detetives do bairro', d: 'Observam uma rua, descobrem o que é problema urbano e propõem soluções.', tempo: '35 min', modo: 'Individual ou pares' },
  { id: 'desenha-a-ilha', onde: [7], tema: 'Relevo, rios e litoral', t: 'Desenha a ilha', d: 'Desenham uma ilha passo a passo e usam a rosa dos ventos e a escala.', tempo: '40 min', modo: 'Individual' },
  { id: 'viagem-da-camisola', onde: [8], tema: 'Atividades económicas', t: 'A viagem da camisola', d: 'Põem nove desenhos por ordem e descobrem os setores de atividade.', tempo: '35 min', modo: 'Individual ou pares' },
  { id: 'portugal-a-mesa', onde: [8], tema: 'Atividades económicas', t: 'Portugal à mesa', d: 'Onze pistas para descobrir o que se produz em cada região do país.', tempo: '40 min', modo: 'Pares' },
  { id: 'ultimo-peixe', onde: [8], tema: 'Atividades económicas', t: 'O último peixe', d: 'Jogo de pesca com duas partidas: sem regras e com regras. O mar aguenta?', tempo: '45 min', modo: 'Grupo de 4' },
  { id: 'onde-pomos-a-fabrica', onde: [8], tema: 'Atividades económicas', t: 'Onde pomos a fábrica?', d: 'Escolhem o melhor lugar para três fábricas, num mapa inventado.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'apanha-o-metro', onde: [8], tema: 'Atividades económicas', t: 'Apanha o metro', d: 'Contam ligações e minutos numa rede e escolhem o transporte certo.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'grafico-do-clima', onde: [7], tema: 'Clima e vegetação', t: 'Monta o gráfico do clima', d: 'Desenham o gráfico de Lisboa e descobrem três cidades pelo clima.', tempo: '45 min', modo: 'Individual' },
  { id: 'puzzle-dos-biomas', onde: [7], tema: 'Clima e vegetação', t: 'Puzzle dos biomas', d: 'Recortam 18 peças e colam cada uma no bioma certo.', tempo: '45 min', modo: 'Individual ou pares' },
  { id: 'perfil-da-serra', onde: [7], tema: 'Relevo, rios e litoral', t: 'O perfil da serra', d: 'Pintam um mapa com curvas de nível e desenham a serra vista de lado.', tempo: '45 min', modo: 'Individual' },
  { id: 'viagem-do-rio', onde: [7], tema: 'Relevo, rios e litoral', t: 'A viagem do rio', d: 'Uma gota de água vai da nascente à foz: vales, leitos, cheias e barragem.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'palavras-cruzadas-meio-natural', onde: [7], tema: 'Relevo, rios e litoral', t: 'Palavras cruzadas: o meio natural', d: 'Uma folha de clima e biomas e outra de relevo, rios e litoral. Podem dar-se em separado.', tempo: '20 min cada', modo: 'Individual ou pares' },
  { id: 'familia-que-mudou', onde: [8], tema: 'Espaços urbanos', t: 'A família que mudou de casa', d: 'Põem uma banda desenhada por ordem: do campo a Lisboa e aos subúrbios.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'energia-para-uma-ilha', onde: [8], tema: 'Atividades económicas', t: 'Energia para uma ilha', d: 'Escolhem as centrais de uma ilha, com 100 moedas para gastar.', tempo: '45 min', modo: 'Grupo' },
  { id: 'agencia-de-viagens', onde: [8], tema: 'Atividades económicas', t: 'Agência de viagens', d: 'Encontram o destino de seis clientes e fazem um cartaz de Alcântara.', tempo: '45 min', modo: 'Individual ou pares' },
  { id: 'palavras-cruzadas-economia', onde: [8], tema: 'Atividades económicas', t: 'Palavras cruzadas: atividades económicas', d: 'Uma folha do setor primário e outra de indústria, comércio e turismo. Podem dar-se em separado.', tempo: '20 min cada', modo: 'Individual ou pares' },
  { id: 'exercicios-localizacao', onde: [7], tema: 'Localização', t: 'Exercícios: onde fica?', d: 'Rosa dos ventos, mapa de Portugal, continentes e coordenadas.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-clima', onde: [7], tema: 'Clima e vegetação', t: 'Exercícios: que tempo faz no mundo?', d: 'Zonas climáticas, temperatura, chuva e biomas.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-relevo', onde: [7], tema: 'Relevo, rios e litoral', t: 'Exercícios: montanhas, vales e planícies', d: 'Formas de relevo, altitude, curvas de nível e temperatura.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-rios', onde: [7], tema: 'Relevo, rios e litoral', t: 'Exercícios: rios de cá e de lá', d: 'Percurso do rio, tipos de foz, caudal e cheias.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-litoral', onde: [7], tema: 'Relevo, rios e litoral', t: 'Exercícios: a nossa costa', d: 'Formas do litoral, recuo da arriba e proteção da costa.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-cidades', onde: [8], tema: 'Espaços urbanos', t: 'Exercícios: viver na cidade', d: 'Rural e urbano, funções, plantas, problemas e taxa de urbanização.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-recursos-setores', onde: [8], tema: 'Atividades económicas', t: 'Exercícios: recursos e trabalho', d: 'Recursos, setores de atividade, população ativa e os 3 R.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-agricultura-pesca', onde: [8], tema: 'Atividades económicas', t: 'Exercícios: do campo e do mar', d: 'Tipos de agricultura, alimentos do mundo e pesca.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-industria-comercio', onde: [8], tema: 'Atividades económicas', t: 'Exercícios: fabricar, comprar e vender', d: 'Matérias-primas, localização da fábrica, moedas e balança comercial.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-turismo-transportes', onde: [8], tema: 'Atividades económicas', t: 'Exercícios: viajar', d: 'Meios de transporte, monumentos, tipos de turismo e redes.', tempo: '45 min', modo: 'Individual' }
];
var FICHAS_SITIOS = [[7, '7.º ano'], [8, '8.º ano'], [9, '9.º ano'], ['sozinho', '📁 NEE']];
var FIC = { onde: '' };

function fichaCartao(f) {
  var b = 'fichas/' + f.id;
  return '<article class="imp-cartao"><div class="imp-mini fic-mini"><img src="' + b + '.png" alt="" loading="lazy"></div><h3>' + esc(f.t) + '</h3><p class="fic-d">' + esc(f.d) + '</p>' +
    '<div class="meta">' + [f.tempo, f.modo].filter(Boolean).map(function (x) { return '<span class="etq">' + esc(x) + '</span>'; }).join('') + '</div>' +
    '<div class="acoes"><a class="btn p s" href="' + b + '.pdf" target="_blank" rel="noopener">Ficha</a>' + (f.sol === false ? '' : '<a class="btn o s" href="' + b + '-solucoes.pdf" target="_blank" rel="noopener">Soluções</a>') +
    (f.word === false ? '' : '<a class="fic-word" href="' + b + '.docx" download>Word</a>') + '</div></article>';
}
function murCartoes() {
  var abrir = function (s) { return '<button class="btn p s" data-mur="' + s + '">Ficha</button>'; };
  return [{ tema: FILTRO.tema === 'cidades' ? 'Espaços urbanos' : 'População', temas: ['populacao', 'cidades'], h: '<article class="imp-cartao"><div class="imp-mini mur-mini">' + murTabuleiro(MUR_EXEMPLO, 'mex') + '</div><h3>Murdoku: como se joga</h3><p class="fic-d">Regras e exemplo resolvido, para projetar antes do primeiro caso.</p><div class="acoes"><button class="btn p s" data-mur="regras">Abrir</button><button class="btn o s" data-mur="tudo">Os 4 casos</button></div></article>' }]
    .concat(MURDOKU.map(function (c, i) {
      return { tema: c.p === '1.º período' ? 'População' : 'Espaços urbanos', temas: temasLigados('murdoku', c.id), h: '<article class="imp-cartao"><div class="imp-mini mur-mini">' + murTabuleiro(c, 'm' + c.id) + '</div><h3>Murdoku ' + (i + 1) + ': ' + esc(c.t) + '</h3><p class="fic-d">Mistério de dedução sobre ' + esc(c.tema.charAt(0).toLowerCase() + c.tema.slice(1)) + '.</p><div class="meta"><span class="etq">' + c.nivel + '</span></div><div class="acoes">' + abrir(c.id) + '<button class="btn o s" data-mur="' + c.id + '" data-sol="1">Soluções</button></div></article>' };
    }));
}
function renderFichas(app) {
  if (MUR.sel) return renderMurFolha(app);
  /* Uma ficha de dois anos entra uma vez em cada ano, com os temas desse ano. */
  var nee = FIC.onde === 'sozinho', itens = [];
  FICHAS.forEach(function (f) { f.onde.forEach(function (a) { if (a !== 'sozinho') itens.push({ anos: [a], temas: temasLigados('fichas', f.id).filter(function (t) { return temaDe(t).ano === a; }), tema: f.tema, h: fichaCartao(f) }); }); });
  murCartoes().forEach(function (m) { itens.push({ anos: [8], temas: m.temas, tema: m.tema, h: m.h }); });
  var mostra = itens.filter(function (x) { return filtroPassa(x.anos, x.temas); });
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Fichas de aula</h1></div>' +
    '<p class="imp-intro">Folhas A4 para imprimir antes da aula. <b>Ficha</b> abre a folha dos alunos e <b>Soluções</b> abre a do professor. As fichas <b>Exercícios</b> podem ser impressas em frente e verso. As outras fichas com duas páginas são para imprimir <b>só de um lado</b>, em duas folhas, para os alunos as terem lado a lado.</p>' +
    filtroHtml(itens, '<button class="chip' + (nee ? ' on' : '') + '" aria-pressed="' + nee + '" data-onde="sozinho">' + FICHAS_SITIOS[3][1] + '</button>', nee) +
    (nee || mostra.length ? '' : filtroVazio('fichas')) +
    FICHAS_SITIOS.map(function (s) {
      var l = nee ? (s[0] === 'sozinho' ? FICHAS.filter(function (f) { return f.onde.indexOf('sozinho') >= 0; }).map(function (f) { return { tema: f.tema, h: fichaCartao(f) }; }) : []) : mostra.filter(function (x) { return x.anos[0] === s[0]; }), temas = [];
      if (!l.length) return '';
      l.forEach(function (x) { if (temas.indexOf(x.tema) < 0) temas.push(x.tema); });
      return '<h2 class="imp-g fic-ano">' + s[1] + '</h2>' + '<div class="fic-temas">' + temas.map(function (t) { return '<section><h3 class="fic-tema">' + esc(t) + '</h3><div class="fic-cartoes">' + l.filter(function (x) { return x.tema === t; }).map(function (x) { return x.h; }).join('') + '</div></section>'; }).join('') + '</div>';
    }).join('') + '</div>';
  $('[data-onde]', app).onclick = function () { FIC.onde = 'sozinho'; renderFichas(app); };
  filtroLigar(app, function () { FIC.onde = ''; renderFichas(app); });
  $$('[data-mur]', app).forEach(function (b) { b.onclick = function () { MUR.sel = b.dataset.mur; MUR.sol = !!b.dataset.sol; renderFichas(app); window.scrollTo(0, 0); }; });
}
