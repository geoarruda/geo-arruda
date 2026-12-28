/* =====================================================================
   CADERNO COM ESPAÇOS (#espacos): folhas A4 com a matéria do Caderno, para
   completar com as palavras de uma caixa. Serve para quem faltou ou demora a copiar.
   As palavras das definições (blocos 'd') ficam sempre em branco. LACUNAS junta
   outras palavras de cada parte: em cada uma tapa-se a primeira vez que aparece.
   ===================================================================== */
var LACUNAS = {
  /* 8.º ano */
  'pop-evolucao': ['devagar', 'depressa', 'higiene', 'Vacinas'], 'pop-natural': ['positivo', 'negativo', 'nulo'], 'pop-natalidade': ['2,1', 'África', 'Portugal'],
  'pop-mortalidade': ['água potável', 'idosos'], 'pop-etaria': ['Jovens', 'Adultos', 'Idosos', 'homens', 'mulheres'], 'pop-piramides': ['larga', 'estreita', 'Níger', 'Portugal'],
  'pop-politicas': ['Antinatalista', 'Natalista', 'Abonos'], 'pop-portugal': ['envelhecida', 'crianças', 'idosos', 'interior', 'Creches', 'imigrantes'],
  'mob-tipos': ['Interna', 'Externa', 'Temporária', 'Definitiva', 'Voluntária', 'Forçada'], 'mob-saldo': ['CN + SM'], 'mob-fluxos': ['Económicas', 'Políticas', 'Naturais'],
  'mob-portugal': ['França', 'Alemanha', 'pobreza', 'Brasil', 'salários'], 'mob-consequencias': ['desemprego', 'dinheiro', 'trabalhadores', 'envelhece', 'casas', 'Racismo'],
  'div-cultura': ['Língua', 'tradições'], 'div-globalizacao': ['tradições'], 'fix-distribuicao': ['Ásia Oriental', 'Índia'], 'fix-repulsivas': ['água', 'gelo', 'Montanhas', 'Floresta'],
  'fix-atrativas': ['Clima', 'Solo fértil', 'Emprego', 'Paz'], 'fix-portugal': ['jovens', 'idosos'], 'fix-rural-urbano': ['Poucos habitantes', 'Prédios', 'agricultura', 'comércio', 'urbano'],
  'fix-urbanizacao': ['metade'], 'fix-aml': ['subúrbios', '18'], 'fix-plantas': ['Alfama', 'Moscovo'], 'fix-funcoes': ['Residencial', 'Comercial', 'Industrial', 'Portuária', 'Lazer'],
  'fix-problemas': ['Ambiente', 'Transportes', 'Habitação', 'Pessoas'], 'fix-solucoes': ['ciclovias', 'ecopontos', 'árvores', 'preços baixos', 'edifícios antigos', 'Centros de dia'],
  'rec-naturais': ['Sol', 'Petróleo'], 'rec-consumo': ['Reduzir', 'Reutilizar', 'Reciclar', 'luzes', 'torneira'], 'rec-setores': ['Primário', 'Secundário', 'Terciário', 'Agricultura', 'Fábricas'],
  'rec-ativa': ['reformados'], 'min-extracao': ['Cobre', 'Mármore', 'Combustíveis'], 'min-sustentavel': ['água', 'paisagem', 'poeira', 'metais', 'emprego'], 'min-petroleo': ['não renováveis', 'Rússia', 'China', 'sol', 'vento'],
  'agr-fatores': ['Clima', 'Relevo', 'Máquinas', 'planos'], 'agr-tipos': ['todo o ano', 'adubos', 'estufa', 'trigo'], 'agr-mundo': ['subsistência', 'mercado', 'animais', 'Máquinas', 'desenvolvidos'],
  'agr-portugal': ['vinho verde', 'Vinha', 'Arroz', 'azeite', 'Laranjas', 'vacas', 'Bananas'], 'agr-impactes': ['água', 'abelhas', 'rega', 'florestas'], 'agr-sustentavel': ['saúde', 'cara', 'gota a gota', 'época'],
  'gado-criacao': ['estábulos', 'ar livre', 'ração', 'erva'], 'gado-sustentavel': ['gases', 'carne', 'água', 'florestas', 'espaço'], 'silv-floresta': ['Cortiça', 'Papel', 'resina', 'oxigénio'],
  'silv-sustentavel': ['Incêndios', 'eucalipto', 'matas', 'papel'], 'pes-tipos': ['Local', 'Costeira', 'Do alto', 'Longínqua'], 'pes-fatores': ['frias', 'verão'], 'pes-mundo': ['China', 'Açores', 'sardinha', 'Peniche'],
  'pes-impactes': ['fundo', 'golfinhos', 'plástico', 'pescadores'], 'pes-sustentavel': ['malha', 'protegidas'], 'ind-transformadora': ['algodão', 'camisola', 'Aço', 'calçado'],
  'ind-localizacao': ['floresta', 'autoestrada', 'clientes', 'Eletricidade', 'Plano'], 'ind-mundo': ['Japão', 'salários'], 'ind-portugal': ['litoral', 'trabalhadores', 'calçado', 'Cerâmica', 'Automóveis'],
  'ind-impactes': ['emprego', 'riqueza', 'água', 'lixo', 'ruído'], 'ind-sustentavel': ['Filtros', 'tratamento', 'Reciclar', 'renováveis', 'fora'], 'ter-setor': ['Hospital', 'Escola', 'metro', 'bombeiros'],
  'com-tipos': ['Interno', 'Externo', 'Por grosso', 'A retalho'], 'com-balanca': ['positiva', 'negativa'], 'com-sustentavel': ['embalagens', 'segunda mão', 'plástico'],
  'tur-tipos': ['Balnear', 'Cultural', 'De natureza', 'Religioso', 'Termal'], 'tur-destinos': ['dinheiro', 'Internet', 'França', 'Algarve', 'praia'], 'tur-impactes': ['emprego', 'dinheiro', 'casas', 'moradores', 'lixo'],
  'tur-sustentavel': ['lixo', 'barulho', 'região', 'transportes públicos'], 'tra-modos': ['Rodoviário', 'Ferroviário', 'Marítimo', 'Aéreo', 'tubos'], 'tra-rede': ['linhas'], 'tra-redes': ['desenvolvidos', 'litoral', 'Sines', 'Faro'],
  'tra-impactes': ['pessoas', 'produtos', 'ar', 'ruído', 'acidentes'], 'tra-sustentavel': ['bicicleta', 'autocarro', 'carro', 'elétricos', 'ciclovias'], 'tel-telecom': ['antenas', 'satélites', 'pobres'],
  'tel-riscos': ['longe', 'falsas', 'dados', 'ecrã', 'palavra-passe'],
  /* 7.º ano */
  'ter-geografia': ['Chuva', 'Cidades', 'Onde fica'], 'ter-metodo': ['Observar', 'Localizar', 'Descrever', 'Interpretar'], 'ter-observacao': ['miradouro', 'Google Maps'], 'ter-esboco': ['horizonte', 'legenda', 'Primeiro plano', 'Segundo plano', 'Plano de fundo'],
  'ter-paisagem': ['Rio', 'pontes', 'Tejo'], 'ter-tipos': ['Rural', 'Urbana', 'Industrial', 'Turística'], 'ter-mudanca': ['Sismos', 'florestas', 'fábricas'],
  'map-formas': ['Globo', 'Planisfério', 'Mapa', 'Fotografia aérea', 'Imagem de satélite'], 'map-globo': ['forma da Terra', 'transportar', 'Deforma'], 'map-mental': ['partida', 'chegada'],
  'map-tipos': ['Físico', 'Político', 'Topográfico', 'Planta', 'Temático'], 'map-topografico': ['Castanho', 'Azul', 'Verde', 'Preto', 'Vermelho'], 'map-projecoes': ['Cilíndrica', 'Cónica', 'Plana'],
  'map-perspetivas': ['Europa', 'Ásia', 'Gronelândia', '14'], 'map-escala': ['Lugar pequeno', 'mundo'], 'map-calculo': ['régua', 'escala', '5', '15 km'], 'map-escolher': ['globo', 'planisfério', 'planta', 'mapa topográfico', 'imagem de satélite'],
  'loc-rosa': ['norte', 'sul', 'este', 'oeste', 'nordeste', 'sudeste', 'sudoeste', 'noroeste'], 'loc-relativa': ['sul', 'norte', 'este', 'oeste', 'bússola'], 'loc-latitude': ['90°', '180°'], 'loc-absoluta': ['latitude', 'longitude', '39° N'],
  'loc-continentes': ['71%', 'Ásia', 'Pacífico', 'Atlântico'], 'loc-conhecer': ['gelo', 'Norte', 'Nilo', 'Austrália', 'população', 'Portugal'], 'loc-territorio': ['Madeira', 'municípios', 'freguesias', 'Alcântara'],
  'loc-ue': ['paz', '1986', 'euro', '12'], 'loc-adesao': ['estradas', 'regras', 'estudar', 'pesca', 'empresas'], 'cli-tempo': ['depressa', 'devagar'], 'cli-elementos': ['Termómetro', 'Pluviómetro', 'Anemómetro', 'Higrómetro'],
  'cli-zonas': ['quente', 'temperadas', 'frias'], 'bio-quentes': ['Floresta equatorial', 'Savana', 'Estepe', 'Deserto quente', 'Amazónia'], 'bio-temperados': ['Sobreiro', 'outono', 'Ervas altas', 'sul'], 'bio-frios': ['Pinheiros', 'Musgos', 'montanhas', 'Canadá'],
  'bio-destruicao': ['papel', 'abrigo', 'Incêndios', 'protegidas'], 'rel-mundo': ['Ásia', 'Alpes', 'Evereste', 'Pico', 'Serra da Estrela'], 'rel-perfil': ['linha', 'papel', 'gráfico', 'pontos'],
  'rio-mundo': ['Amazonas', 'Nilo', 'Danúbio', 'Tejo', 'Mondego'], 'rio-acao': ['Desgasta', 'Transporta', 'Deposita'], 'rio-foz': ['Tejo', 'Nilo'], 'rio-caudal': ['aumenta', 'diminui', 'inverno', 'barragens'],
  'rio-barragens': ['eletricidade', 'peixes', 'Alqueva'], 'rio-agua': ['esgotos', 'gota a gota'], 'rio-leitos': ['construir'], 'lit-costa': ['Arriba', 'Praia', 'Cabo da Roca'], 'lit-mar': ['desgasta', 'transporta', 'deposita-a'],
  'lit-gestao': ['arribas', 'passadiços', 'areia', 'esgotos', 'perigo'], 'lit-avanco': ['subir', 'Esporão', 'Paredão', 'dunas']
};
var ESP = { ids: [], ver: false, sol: false };
/* Pares de palavras que servem nos dois espaços: qualquer uma está certa. */
var ESP_TROCA = { 'mob-portugal': ['França', 'Alemanha'], 'min-petroleo': ['sol', 'vento'], 'loc-continentes': ['Pacífico', 'Atlântico'], 'loc-absoluta': ['latitude', 'longitude'], 'map-mental': ['partida', 'chegada'], 'agr-fatores': ['Clima', 'Relevo'], 'tel-telecom': ['antenas', 'satélites'] };

/* Uma parte com espaços: { html, palavras, falta }. "falta" serve só para testar a lista. */
function espParte(p, sol, lacuna) {
  var b = copia(p.b), pal = [], marca = function (t) { pal.push(t); return '\uE000' + (pal.length - 1) + '\uE001'; }, extra = (LACUNAS[p.id] || []).slice();
  b.forEach(function (x) { if (x[0] === 'd') { var m = x[1].match(/^(.*?)(\s*\([^)]*\))?$/); x[1] = marca(m[1]) + (m[2] || ''); } });
  var tapa = function (t) {
    extra = extra.filter(function (w) {
      /* só palavras inteiras: "ar" não pode apanhar "mar" */
      var r = new RegExp('(^|[^\\p{L}\\p{N}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\p{N}])', 'u'), m = r.exec(t);
      if (!m) return true;
      t = t.slice(0, m.index) + m[1] + marca(w) + t.slice(m.index + m[0].length); return false;
    });
    return t;
  };
  var anda = function (v) { return Array.isArray(v) ? v.map(anda) : tapa(v); };
  b = b.map(function (x) { return x[0] === 'g' ? x : [x[0]].concat(x[0] === 'q' ? [x[1], anda(x[2])] : x[0] === 'l' || x[0] === 'n' ? [x[1], anda(x[2])] : x[0] === 'd' ? [x[1], anda(x[2])] : x.slice(1).map(anda)); });
  var html = b.map(cadBloco).join('').replace(/\uE000(\d+)\uE001/g, function (_, i) {
    var w = pal[+i]; if (lacuna) return lacuna(w, +i); return sol ? '<b class="esp-r">' + esc(w) + '</b>' : '<span class="esp-l" style="width:' + Math.max(5, Math.min(16, w.length * .62 + 2)).toFixed(1) + 'em"></span>';
  });
  return { html: html, falta: extra, ordem: pal, palavras: pal.slice().sort(function (a, c) { return a.localeCompare(c, 'pt', { sensitivity: 'base', numeric: true }); }) };
}

function renderEspacos(app) {
  if (ESP.ver && ESP.ids.length) return renderEspFolhas(app);
  ESP.ver = false;
  app.innerHTML = '<div class="wrap sec cad-ind"><div class="mapas-topo"><h1>Caderno com espaços</h1><a class="btn o" href="#caderno">Caderno</a></div>' +
    '<div class="filtros">' + [7, 8].map(function (n) { return '<button class="chip' + (n === CAD.ano ? ' on' : '') + '" data-eano="' + n + '">' + n + '.º ano</button>'; }).join('') + '</div>' +
    '<p class="imp-intro">Folhas com a matéria do Caderno e espaços para completar, com as palavras numa caixa. Servem para quem faltou ou demora muito a copiar. Escolhe as partes que queres imprimir.</p>' +
    '<div class="cad-temas">' + CADERNO.filter(function (t) { return t.ano === CAD.ano; }).map(function (t) {
      return '<section><h2><small>' + t.tema + '</small>' + esc(t.nome) + '</h2>' + t.sub.map(function (s) {
        return '<details class="cad-sub"' + (s.partes.some(function (p) { return ESP.ids.indexOf(p.id) >= 0; }) ? ' open' : '') + '><summary>' + s.n + '. ' + esc(s.nome) + '</summary><div class="esp-op"><button class="btn o s" data-etodas>Escolher todas</button>' +
          s.partes.map(function (p) { return '<label><input type="checkbox" value="' + p.id + '"' + (ESP.ids.indexOf(p.id) >= 0 ? ' checked' : '') + '> ' + esc(p.t) + '</label>'; }).join('') + '</div></details>';
      }).join('') + '</section>';
    }).join('') + '</div><div class="esp-barra"><span id="espN" aria-live="polite"></span><button class="btn o" id="espLimpa">Limpar</button><button class="btn p" id="espVer">Ver as folhas</button></div></div>';
  var cx = $$('.esp-op input', app), conta = function () {
    ESP.ids = cx.filter(function (c) { return c.checked; }).map(function (c) { return c.value; });
    $('#espN').textContent = !ESP.ids.length ? 'Nenhuma parte escolhida' : ESP.ids.length === 1 ? '1 parte escolhida' : ESP.ids.length + ' partes escolhidas';
    $('#espVer').disabled = $('#espLimpa').disabled = !ESP.ids.length;
  };
  cx.forEach(function (c) { c.onchange = conta; });
  $$('[data-etodas]', app).forEach(function (b) { b.onclick = function () { $$('input', b.parentNode).forEach(function (c) { c.checked = true; }); conta(); }; });
  $$('[data-eano]', app).forEach(function (b) { b.onclick = function () { cadAno(+b.dataset.eano); ESP.ids = []; renderEspacos(app); }; });
  $('#espLimpa').onclick = function () { cx.forEach(function (c) { c.checked = false; }); conta(); };
  $('#espVer').onclick = function () { ESP.ver = true; ESP.sol = false; renderEspacos(app); window.scrollTo(0, 0); };
  conta();
}
function renderEspFolhas(app) {
  var topo = '<div class="folha-topo"><h2>Geografia: completa o caderno' + (ESP.sol ? ' (soluções)' : '') + '</h2>' + (ESP.sol ? '' : '<div class="folha-id"><span>Nome: <i class="l1"></i></span><span>N.º <i class="l2"></i></span><span>Turma: <i class="l2"></i></span><span>Data: <i class="l3"></i></span></div>') + '</div>';
  var partes = cadPartes().filter(function (x) { return ESP.ids.indexOf(x.p.id) >= 0; }).map(function (x) {
    var e = espParte(x.p, ESP.sol);
    return '<section class="esp-p"><h3 class="esp-t">' + esc(x.p.t) + '</h3>' + (ESP.sol ? '' : '<p class="esp-cx">' + e.palavras.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</p>') + '<div class="cad-folha">' + e.html + '</div></section>';
  });
  app.innerHTML = '<div class="wrap sec imp-pag"><div class="imp-barra nao-imprimir"><button class="btn o s" id="espV">← Escolher partes</button><div class="seg" role="group" aria-label="Versão"><button data-s="0" class="' + (ESP.sol ? '' : 'on') + '">Alunos</button><button data-s="1" class="' + (ESP.sol ? 'on' : '') + '">Soluções</button></div><button class="btn p" id="espImp">Imprimir</button>' + favBt('espacos:' + ESP.ids.join('|'), 'Caderno com espaços', true) + '</div><div id="espF"></div></div>';
  /* Junta em cada folha as partes que lá cabem inteiras. */
  var f = $('#espF'), nova = function () { var d = document.createElement('div'); d.className = 'folha v esp-folha'; d.innerHTML = topo + '<div class="esp-m"></div>'; f.appendChild(d); return d; }, d = null;
  partes.forEach(function (h) {
    var t = document.createElement('template'); t.innerHTML = h; var s = t.content.firstChild;
    if (!d) d = nova();
    var m = $('.esp-m', d); m.appendChild(s);
    if (m.children.length > 1 && m.scrollHeight > m.clientHeight + 1) { m.removeChild(s); d = nova(); $('.esp-m', d).appendChild(s); }
  });
  var pg = $('#pgImp'); if (!pg) { pg = document.createElement('style'); pg.id = 'pgImp'; document.head.appendChild(pg); }
  pg.textContent = '@page{size:A4 portrait;margin:10mm}';
  $('#espV').onclick = function () { ESP.ver = false; renderEspacos(app); };
  $('#espImp').onclick = function () { window.print(); };
  $$('[data-s]', app).forEach(function (b) { b.onclick = function () { ESP.sol = b.dataset.s === '1'; renderEspFolhas(app); }; });
}

/* ---------- Completar no quadro ----------
   A parte do Caderno projetada com espaços. Um aluno vai ao computador e leva cada
   palavra ao seu espaço. No fim fica o texto do Caderno, igual, para a turma copiar. */
function espJogoDe(p) {
  if (!CAD.jogo || CAD.jogo.id !== p.id) {
    var pal = espParte(p, false).ordem;
    CAD.jogo = { id: p.id, pal: pal, ordem: baralhar(pal.map(function (_, i) { return i; }).slice()), feitas: {} };
  }
  return CAD.jogo;
}
function espAcabou(j) { return j.pal.every(function (_, i) { return j.feitas[i]; }); }
function espServe(j, i, k) { var t = ESP_TROCA[j.id] || []; return i === k || (t.indexOf(j.pal[i]) >= 0 && t.indexOf(j.pal[k]) >= 0); }
function espPista(w) { return /^\d/.test(w) ? 'Aqui falta um número.' : 'A palavra certa começa por “' + w.charAt(0).toUpperCase() + '”.'; }
/* { caixa, folha } para renderCadParte; com tudo certo, a folha é a do Caderno. */
function espJogoHtml(p) {
  var j = espJogoDe(p);
  if (espAcabou(j)) return { acabou: true, caixa: '<p class="esp-msg certo" role="status">Está completo! Agora passem para o caderno.</p>', folha: cadFolha(p) };
  var e = espParte(p, false, function (w, i) { return j.feitas[i] ? '<span class="esp-ok">' + esc(w) + '</span>' : '<span class="arr-alvo esp-b" role="button" tabindex="0" aria-label="Espaço vazio" data-k="' + i + '" style="width:' + Math.max(4, w.length * .6 + 1.2).toFixed(1) + 'em">&#8203;</span>'; });
  return { caixa: '<div class="esp-topo"><div class="esp-caixa" id="espCaixa">' + j.ordem.map(function (i) { return '<button class="arr-peca' + (j.feitas[i] ? ' feita' : '') + '" data-i="' + i + '"' + (j.feitas[i] ? ' disabled' : '') + '>' + esc(j.pal[i]) + '</button>'; }).join('') + '</div><p class="esp-msg" id="espMsg" role="status">Leva cada palavra ao seu espaço.</p></div>',
    folha: '<h2 class="cad-tit">' + cadTexto(p.t) + '</h2>' + e.html };
}
/* A mecânica de arrastar é a dos jogos (js/arrastar-motor.js). redesenhar: volta a pôr a parte no ecrã. */
function espLigar(p, redesenhar) {
  var j = CAD.jogo, raiz = $('#cadPag'), msg = $('#espMsg'); if (!msg) return;
  var diz = function (t, c) { msg.textContent = t; msg.className = 'esp-msg ' + c; };
  CAD.motor = arrLigar({
    raiz: raiz, pecas: $$('#espCaixa .arr-peca'), alvos: $$('#cadFolha .esp-b'),
    serve: function (b, a) { return espServe(j, +b.dataset.i, +a.dataset.k) || espPista(j.pal[+a.dataset.k]); },
    certo: function (b, a) {
      var i = +b.dataset.i;
      /* Se a palavra também servia noutro espaço, vai para o dela: o texto final tem de ser o do Caderno. */
      if (+a.dataset.k !== i) { a.classList.remove('cheio'); a = $('#cadFolha .esp-b[data-k="' + i + '"]'); a.classList.add('cheio'); }
      j.feitas[i] = true; a.textContent = j.pal[i]; a.removeAttribute('tabindex'); a.removeAttribute('role'); a.removeAttribute('aria-label');
      diz('Certo: ' + j.pal[i] + '.', 'certo');
    },
    errado: function (b, a, pista) { diz('Ainda não. ' + pista, 'errado'); },
    completo: function () { setTimeout(function () { if (CAD.jogo === j && $('#cadPag')) redesenhar(); }, 900); }
  });
}
function espDesligar() { if (CAD.motor) { CAD.motor.desligar(); CAD.motor = null; } }
window.addEventListener('hashchange', function () { if (location.hash.indexOf('#caderno/') !== 0) { espDesligar(); CAD.completar = ''; CAD.jogo = null; } });
