/* =====================================================================
   FICHAS DE AULA: folhas A4 para imprimir, arrumadas por ano e tema.
   Para acrescentar uma ficha: uma entrada em FICHAS e os ficheiros em fichas/
     <id>.pdf             a ficha
     <id>-solucoes.pdf    as soluções (sol: false se não houver)
     <id>.docx            a versão para editar em Word (word: false se não houver)
     <id>.png             a miniatura (só a figura principal, cerca de 500 px de largura)
   A página é uma lista por tema, com uma linha por ficha e os botões à vista, como nos instrumentos de avaliação.
   onde: 7, 8 ou 9; uma ficha pode estar em mais do que um ano.
   tema: o id do tema em js/temas.js (a lista onde a ficha aparece) ou 'varios'; se mudar com o ano, { 7: '…', 8: '…' }.
   nee: 1 numa ficha que é só NEE (js/fichas-sozinho.js); { 8: 'id' } quando a ficha da turma tem uma versão mais simples nesse ano.
   Os casos Murdoku (js/murdoku.js) entram aqui sozinhos, no 8.º ano.
   ===================================================================== */
/* As fichas «Exercícios» podem ser em frente e verso. As outras com duas páginas são só de um lado: os alunos precisam das duas à vista (ou recortam uma). */
var FICHAS = [
  { id: 'volta-ao-mundo', onde: [7, 8], tema: { 7: 'localizacao', 8: 'migracoes' }, nee: { 8: 'simples-volta-ao-mundo' }, t: 'Volta ao mundo em 12 paragens', d: 'Descobrem 12 países por pistas e traçam a rota no mapa.', tempo: '30 min', modo: 'Pares' },
  { id: 'caca-ao-tesouro', onde: [7], tema: 'localizacao', t: 'Caça ao tesouro com coordenadas', d: 'A latitude e a longitude dão as letras do nome de uma ilha.', tempo: '30 min', modo: 'Individual ou pares' },
  { id: 'constroi-a-tua-cidade', onde: [8], tema: 'cidades', nee: { 8: 'simples-constroi-a-tua-cidade' }, t: 'Constrói a tua cidade', d: 'Põem casas, lojas e fábricas numa planta, com oito regras.', tempo: '40 min', modo: 'Grupo' },
  { id: 'detetives-do-bairro', onde: [8], tema: 'cidades', nee: { 8: 'simples-detetives-do-bairro' }, t: 'Detetives do bairro', d: 'Observam uma rua, descobrem o que é problema urbano e propõem soluções.', tempo: '35 min', modo: 'Individual ou pares' },
  { id: 'desenha-a-ilha', onde: [7], tema: 'relevo', t: 'Desenha a ilha', d: 'Desenham uma ilha passo a passo e usam a rosa dos ventos e a escala.', tempo: '40 min', modo: 'Individual' },
  { id: 'viagem-da-camisola', onde: [8], tema: 'recursos', t: 'A viagem da camisola', d: 'Põem nove desenhos por ordem e descobrem os setores de atividade.', tempo: '35 min', modo: 'Individual ou pares' },
  { id: 'portugal-a-mesa', onde: [8], tema: 'primario', t: 'Portugal à mesa', d: 'Onze pistas para descobrir o que se produz em cada região do país.', tempo: '40 min', modo: 'Pares' },
  { id: 'ultimo-peixe', onde: [8], tema: 'primario', t: 'O último peixe', d: 'Jogo de pesca com duas partidas: sem regras e com regras. O mar aguenta?', tempo: '45 min', modo: 'Grupo de 4' },
  { id: 'onde-pomos-a-fabrica', onde: [8], tema: 'industria', t: 'Onde pomos a fábrica?', d: 'Escolhem o melhor lugar para três fábricas, num mapa inventado.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'apanha-o-metro', onde: [8], tema: 'transportes', t: 'Apanha o metro', d: 'Contam ligações e minutos numa rede e escolhem o transporte certo.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'grafico-do-clima', onde: [7], tema: 'clima', t: 'Monta o gráfico do clima', d: 'Desenham o gráfico de Lisboa e descobrem três cidades pelo clima.', tempo: '45 min', modo: 'Individual' },
  { id: 'puzzle-dos-biomas', onde: [7], tema: 'clima', t: 'Puzzle dos biomas', d: 'Recortam 18 peças e colam cada uma no bioma certo.', tempo: '45 min', modo: 'Individual ou pares' },
  { id: 'perfil-da-serra', onde: [7], tema: 'relevo', t: 'O perfil da serra', d: 'Pintam um mapa com curvas de nível e desenham a serra vista de lado.', tempo: '45 min', modo: 'Individual' },
  { id: 'viagem-do-rio', onde: [7], tema: 'relevo', t: 'A viagem do rio', d: 'Uma gota de água vai da nascente à foz: vales, leitos, cheias e barragem.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'palavras-cruzadas-meio-natural', onde: [7], tema: 'varios', t: 'Palavras cruzadas: o meio natural', d: 'Uma folha de clima e biomas e outra de relevo, rios e litoral. Podem dar-se em separado.', tempo: '20 min cada', modo: 'Individual ou pares' },
  { id: 'familia-que-mudou', onde: [8], tema: 'cidades', t: 'A família que mudou de casa', d: 'Põem uma banda desenhada por ordem: do campo a Lisboa e aos subúrbios.', tempo: '40 min', modo: 'Individual ou pares' },
  { id: 'energia-para-uma-ilha', onde: [8], tema: 'recursos', t: 'Energia para uma ilha', d: 'Escolhem as centrais de uma ilha, com 100 moedas para gastar.', tempo: '45 min', modo: 'Grupo' },
  { id: 'agencia-de-viagens', onde: [8], tema: 'comercio', t: 'Agência de viagens', d: 'Encontram o destino de seis clientes e fazem um cartaz de Alcântara.', tempo: '45 min', modo: 'Individual ou pares' },
  { id: 'palavras-cruzadas-economia', onde: [8], tema: 'varios', t: 'Palavras cruzadas: atividades económicas', d: 'Uma folha do setor primário e outra de indústria, comércio e turismo. Podem dar-se em separado.', tempo: '20 min cada', modo: 'Individual ou pares' },
  { id: 'exercicios-localizacao', onde: [7], tema: 'localizacao', t: 'Exercícios: onde fica?', d: 'Rosa dos ventos, mapa de Portugal, continentes e coordenadas.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-clima', onde: [7], tema: 'clima', t: 'Exercícios: que tempo faz no mundo?', d: 'Zonas climáticas, temperatura, chuva e biomas.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-relevo', onde: [7], tema: 'relevo', t: 'Exercícios: montanhas, vales e planícies', d: 'Formas de relevo, altitude, curvas de nível e temperatura.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-rios', onde: [7], tema: 'relevo', t: 'Exercícios: rios de cá e de lá', d: 'Percurso do rio, tipos de foz, caudal e cheias.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-litoral', onde: [7], tema: 'relevo', t: 'Exercícios: a nossa costa', d: 'Formas do litoral, recuo da arriba e proteção da costa.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-cidades', onde: [8], tema: 'cidades', t: 'Exercícios: viver na cidade', d: 'Rural e urbano, funções, plantas, problemas e taxa de urbanização.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-recursos-setores', onde: [8], tema: 'recursos', t: 'Exercícios: recursos e trabalho', d: 'Recursos, setores de atividade, população ativa e os 3 R.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-agricultura-pesca', onde: [8], tema: 'primario', t: 'Exercícios: do campo e do mar', d: 'Tipos de agricultura, alimentos do mundo e pesca.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-industria-comercio', onde: [8], tema: 'industria', t: 'Exercícios: fabricar, comprar e vender', d: 'Matérias-primas, localização da fábrica, moedas e balança comercial.', tempo: '45 min', modo: 'Individual' },
  { id: 'exercicios-turismo-transportes', onde: [8], tema: 'comercio', t: 'Exercícios: viajar', d: 'Meios de transporte, monumentos, tipos de turismo e redes.', tempo: '45 min', modo: 'Individual' }
];
var FIC = { nee: false };

function ficBotoes(rotulo, nome, botoes) {
  return '<span class="ava-g fic-g" role="group" aria-label="' + rotulo + ': ' + esc(nome) + '"><b>' + rotulo + '</b>' + botoes + '</span>';
}
/* Os três botões ficam sempre no mesmo sítio; o que não existe fica vazio. */
function ficGrupo(rotulo, id, nome, f) {
  var b = 'fichas/' + id, r = ' de ' + esc(nome) + '"';
  return ficBotoes(rotulo, nome, '<a href="' + b + '.pdf" target="_blank" rel="noopener" aria-label="Ficha' + r + '>Ficha</a>' +
    (f.word === false ? '<i></i>' : '<a href="' + b + '.docx" download aria-label="Word' + r + '>Word</a>') +
    (f.sol === false ? '<i></i>' : '<a class="cor" href="' + b + '-solucoes.pdf" target="_blank" rel="noopener" aria-label="Soluções' + r + '>Soluções</a>'));
}
function ficLinha(mini, t, d, meta, turma, nee) {
  var vago = '<span class="fic-g vago"></span>';
  return '<li class="ava-p fic-p"><div class="fic-mini">' + mini + '</div><div class="ava-n"><b>' + esc(t) + '</b><small>' + esc(meta.some(Boolean) ? [d.replace(/\.$/, '')].concat(meta.filter(Boolean)).join(' · ') : d) + '</small></div><div class="ava-gs">' + (turma || vago) + (nee || vago) + '</div></li>';
}
/* Uma linha da lista: { ano, tema, temas, turma, nee, h(soNee) } */
function ficItens() {
  var l = [];
  FICHAS.forEach(function (f) {
    f.onde.forEach(function (a) {
      var tema = typeof f.tema === 'string' ? f.tema : f.tema[a], so = f.nee === 1, simples = !so && f.nee && f.nee[a];
      l.push({ ano: a, tema: tema, turma: !so, nee: so || !!simples,
        temas: temasLigados('fichas', f.id).filter(function (t) { return temaDe(t).ano === a; }).concat(tema === 'varios' ? [] : tema),
        h: function (soNee) {
          return ficLinha('<img src="fichas/' + (soNee && simples || f.id) + '.png" alt="" loading="lazy">', f.t, f.d, [f.tempo, f.modo],
            so || soNee ? '' : ficGrupo('Turma', f.id, f.t, f),
            so ? ficGrupo('NEE', f.id, f.t, f) : simples ? ficGrupo('NEE', simples, f.t + ' (mais simples)', {}) : '');
        } });
    });
  });
  var mur = function (tema, temas, mini, t, d, meta, b) {
    l.push({ ano: 8, tema: tema, temas: temas, turma: true, nee: false, h: function () { return ficLinha(mini, t, d, meta, ficBotoes('Turma', t, b), ''); } });
  };
  mur('populacao', ['populacao', 'cidades'], murTabuleiro(MUR_EXEMPLO, 'mex'), 'Murdoku: como se joga', 'Regras e exemplo resolvido, para projetar antes do primeiro caso.', [], '<button data-mur="regras">Abrir</button><button class="dois" data-mur="tudo">Os 4 casos</button>');
  MURDOKU.forEach(function (c, i) {
    mur(c.p === '1.º período' ? 'populacao' : 'cidades', temasLigados('murdoku', c.id), murTabuleiro(c, 'm' + c.id), 'Murdoku ' + (i + 1) + ': ' + c.t, 'Mistério de dedução sobre ' + c.tema.charAt(0).toLowerCase() + c.tema.slice(1) + '.', [c.nivel],
      '<button data-mur="' + c.id + '">Ficha</button><i></i><button class="cor" data-mur="' + c.id + '" data-sol="1">Soluções</button>');
  });
  return l;
}
function renderFichas(app) {
  if (MUR.sel) return renderMurFolha(app);
  var itens = ficItens(), mostra = itens.filter(function (x) { return FIC.nee ? x.nee : filtroPassa([x.ano], x.temas); });
  var um = !FIC.nee && FILTRO.tema;                            // com um tema escolhido, tudo o que passa no filtro fica nesse tema
  app.innerHTML = '<div class="wrap sec"><div class="mapas-topo"><h1>Fichas de aula</h1></div>' +
    '<p class="imp-intro">Folhas A4 para imprimir antes da aula. As fichas <b>Exercícios</b> podem ser impressas em frente e verso. As outras fichas com duas páginas são para imprimir <b>só de um lado</b>, em duas folhas, para os alunos as terem lado a lado.</p>' +
    filtroHtml(itens.map(function (x) { return { anos: [x.ano], temas: x.temas }; }), '<button class="chip' + (FIC.nee ? ' on' : '') + '" aria-pressed="' + FIC.nee + '" data-nee>NEE</button>', FIC.nee) +
    (mostra.length ? '' : filtroVazio('fichas')) +
    ANOS.map(function (a) {
      var doAno = mostra.filter(function (x) { return x.ano === a; });
      if (!doAno.length) return '';
      return '<section class="fic-ano"><h2>' + a + '.º ano</h2>' + TEMAS.filter(function (t) { return t.ano === a; }).concat({ id: 'varios', n: 'Juntam vários temas' }).map(function (t) {
        var l = doAno.filter(function (x) { return um ? t.id === um : x.tema === t.id; });
        l = l.filter(function (x) { return x.turma; }).concat(l.filter(function (x) { return !x.turma; }));      // primeiro as da turma, depois as que são só NEE
        return l.length ? '<h3>' + esc(t.n) + '</h3><ul class="ava-l">' + l.map(function (x) { return x.h(FIC.nee); }).join('') + '</ul>' : '';
      }).join('') + '</section>';
    }).join('') + '</div>';
  $('[data-nee]', app).onclick = function () { FIC.nee = true; renderFichas(app); $('[data-nee]', app).focus({ preventScroll: true }); };
  filtroLigar(app, function () { FIC.nee = false; renderFichas(app); });
  $$('[data-mur]', app).forEach(function (b) { b.onclick = function () { MUR.sel = b.dataset.mur; MUR.sol = !!b.dataset.sol; renderFichas(app); window.scrollTo(0, 0); }; });
}
