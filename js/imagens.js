/* =====================================================================
   ILUSTRAÇÕES DAS PERGUNTAS (desenhos originais do site, em SVG)
   Usam-se numa pergunta com: imagem: { id: 'aldeia' }
   Para usar uma fotografia tua: imagem: { url: 'https://…', alt: '…', fonte: '…' }
   ===================================================================== */
(function () {
  var F = 'font-family="Archivo,system-ui,sans-serif"';
  function svg(rotulo, corpo) { return '<svg viewBox="0 0 640 360" role="img" aria-label="' + rotulo + '" ' + F + '>' + corpo + '</svg>'; }
  function casa(x, y, s, cor) { s = s || 1; cor = cor || '#f4ead8'; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="0" y="14" width="34" height="24" fill="' + cor + '" stroke="#8a7a62" stroke-width="1"/><path d="M-4 16 L17 0 L38 16Z" fill="#c8553d"/><rect x="13" y="24" width="8" height="14" fill="#7a5638"/><rect x="4" y="20" width="6" height="6" fill="#9fc3d8"/><rect x="25" y="20" width="6" height="6" fill="#9fc3d8"/></g>'; }
  function arvore(x, y, s) { s = s || 1; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-3" y="0" width="6" height="16" fill="#7a5638"/><circle cx="0" cy="-8" r="14" fill="#3f8a46"/><circle cx="-8" cy="-2" r="9" fill="#4d9a52"/><circle cx="8" cy="-3" r="9" fill="#357a3c"/></g>'; }
  function predio(x, w, h, cor, base) {
    base = base || 300; var o = '<rect x="' + x + '" y="' + (base - h) + '" width="' + w + '" height="' + h + '" fill="' + cor + '"/>';
    for (var yy = base - h + 10; yy < base - 14; yy += 18) for (var xx = x + 6; xx < x + w - 8; xx += 14) o += '<rect x="' + xx + '" y="' + yy + '" width="7" height="9" fill="#ffe9a8" opacity=".85"/>';
    return o;
  }
  function carro(x, y, cor) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="0" y="6" width="40" height="12" rx="4" fill="' + cor + '"/><path d="M8 6 L13 0 H28 L33 6Z" fill="' + cor + '"/><circle cx="10" cy="19" r="4" fill="#222"/><circle cx="31" cy="19" r="4" fill="#222"/></g>'; }
  function seta(x1, y1, x2, y2, cor) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + cor + '" stroke-width="5" marker-end="url(#ponta)"/>'; }
  var defs = '<defs><marker id="ponta" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#D8432A"/></marker></defs>';

  var I = {};

  /* ---------- Rural / urbano ---------- */
  I.aldeia = { nome: 'Aldeia no campo', tema: 'Rural ou urbano', svg: svg('Paisagem rural: campos, poucas casas, árvores e um trator',
    '<rect width="640" height="360" fill="#cfe9f5"/><circle cx="560" cy="60" r="30" fill="#f6c945"/>' +
    '<path d="M0 170 Q120 110 260 160 T520 140 T640 150 V360 H0Z" fill="#9ccf7a"/>' +
    '<path d="M0 220 L640 190 V360 H0Z" fill="#b9d98a"/>' +
    '<g stroke="#8fb865" stroke-width="3">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<line x1="' + (i * 95 - 40) + '" y1="360" x2="' + (i * 70 + 120) + '" y2="215"/>'; }).join('') + '</g>' +
    '<path d="M0 300 Q200 270 330 300 T640 290 V360 H0Z" fill="#d9c27a"/>' +
    casa(200, 150, 1) + casa(250, 160, 0.9, '#efe2c8') + casa(300, 148, 1.05) +
    '<g transform="translate(350 120)"><rect x="0" y="20" width="30" height="50" fill="#f4ead8" stroke="#8a7a62"/><path d="M-3 22 L15 0 L33 22Z" fill="#c8553d"/><rect x="11" y="-14" width="8" height="16" fill="#f4ead8" stroke="#8a7a62"/><path d="M8 -14 L15 -24 L22 -14Z" fill="#c8553d"/></g>' +
    arvore(80, 175, 1.3) + arvore(130, 185, 1) + arvore(450, 160, 1.2) + arvore(500, 170, 1) + arvore(590, 175, 1.3) +
    '<g transform="translate(420 255)"><rect x="0" y="10" width="54" height="22" rx="4" fill="#d8432a"/><rect x="30" y="-8" width="22" height="20" fill="#d8432a"/><rect x="34" y="-4" width="14" height="12" fill="#9fc3d8"/><circle cx="12" cy="34" r="10" fill="#333"/><circle cx="46" cy="36" r="7" fill="#333"/></g>' +
    '<g fill="#fff" stroke="#555"><ellipse cx="150" cy="255" rx="16" ry="10"/><ellipse cx="185" cy="262" rx="16" ry="10"/></g>') };

  I.cidade = { nome: 'Centro da cidade', tema: 'Rural ou urbano', svg: svg('Paisagem urbana: muitos prédios altos, trânsito e um elétrico',
    '<rect width="640" height="360" fill="#d6e6ef"/>' +
    predio(10, 70, 210, '#7a8fa3') + predio(85, 60, 160, '#a1a9b3') + predio(150, 80, 250, '#5f7a90') + predio(235, 55, 190, '#b58f6c') + predio(295, 90, 270, '#6d8299') + predio(390, 60, 200, '#9aa7b4') + predio(455, 75, 240, '#7b6f8c') + predio(535, 95, 180, '#8d9fb0') +
    '<rect x="0" y="300" width="640" height="60" fill="#55606b"/><g stroke="#fff" stroke-width="4" stroke-dasharray="26 18"><line x1="0" y1="330" x2="640" y2="330"/></g>' +
    '<rect x="0" y="292" width="640" height="8" fill="#c9c2b6"/>' +
    carro(30, 308, '#d8432a') + carro(110, 308, '#2d5da8') + carro(180, 308, '#e3a32b') + carro(250, 308, '#178383') + carro(520, 334, '#7a4fb5') + carro(580, 334, '#d8432a') + carro(450, 334, '#2d5da8') +
    '<g transform="translate(320 296)"><rect x="0" y="0" width="110" height="40" rx="8" fill="#f2c230"/><rect x="0" y="26" width="110" height="6" fill="#c8553d"/>' + [8, 32, 56, 80].map(function (x) { return '<rect x="' + x + '" y="6" width="18" height="14" fill="#9fc3d8"/>'; }).join('') + '<line x1="55" y1="0" x2="70" y2="-30" stroke="#333" stroke-width="2"/></g>' +
    '<line x1="0" y1="266" x2="640" y2="266" stroke="#333" stroke-width="1.5"/>' +
    '<g fill="#333">' + [60, 75, 205, 470, 485, 610].map(function (x) { return '<circle cx="' + x + '" cy="282" r="4"/><rect x="' + (x - 3) + '" y="286" width="6" height="8"/>'; }).join('') + '</g>') };

  I.suburbio = { nome: 'Subúrbio com comboio', tema: 'Rural ou urbano', svg: svg('Subúrbio: prédios de habitação iguais e um comboio cheio a caminho de Lisboa',
    '<rect width="640" height="360" fill="#e2eef4"/><rect y="250" width="640" height="110" fill="#b9cf9a"/>' +
    [20, 120, 220, 320, 420].map(function (x, i) { return predio(x, 80, 170 - (i % 2) * 20, i % 2 ? '#e7d9bd' : '#d9cbb0', 250); }).join('') +
    '<rect x="0" y="282" width="640" height="10" fill="#7a6a5a"/><g stroke="#7a6a5a" stroke-width="3">' + Array.from({ length: 33 }, function (_, i) { return '<line x1="' + (i * 20) + '" y1="278" x2="' + (i * 20) + '" y2="296"/>'; }).join('') + '</g>' +
    '<g transform="translate(150 236)"><rect x="0" y="0" width="300" height="44" rx="10" fill="#f0f0f0" stroke="#178383" stroke-width="3"/><rect x="0" y="30" width="300" height="6" fill="#178383"/>' + Array.from({ length: 9 }, function (_, i) { return '<rect x="' + (14 + i * 31) + '" y="8" width="22" height="16" fill="#9fc3d8"/><circle cx="' + (25 + i * 31) + '" cy="16" r="4" fill="#5a4a3a"/>'; }).join('') + '</g>' +
    '<g transform="translate(520 200)"><rect x="0" y="0" width="110" height="34" rx="6" fill="#0f3a53"/><text x="55" y="23" text-anchor="middle" fill="#fff" font-size="17" font-weight="700">Lisboa →</text><rect x="52" y="34" width="6" height="40" fill="#0f3a53"/></g>' +
    arvore(560, 300, 1) + arvore(600, 310, 0.8) + arvore(40, 310, 0.9)) };

  /* ---------- Plantas de cidades ---------- */
  function fundoPlanta() { return '<rect width="640" height="360" fill="#e9e1cf"/>'; }
  I['planta-ortogonal'] = { nome: 'Planta ortogonal (em xadrez)', tema: 'Formas da cidade', svg: svg('Planta de cidade com ruas retas que se cruzam em ângulo reto, como um tabuleiro de xadrez',
    fundoPlanta() + (function () { var o = ''; for (var r = 0; r < 5; r++) for (var c = 0; c < 8; c++) o += '<rect x="' + (24 + c * 76) + '" y="' + (20 + r * 66) + '" width="62" height="52" rx="3" fill="#c98a72"/>'; return o; })() +
    '<rect x="252" y="152" width="138" height="52" fill="#9ccf7a"/>') };
  I['planta-irregular'] = { nome: 'Planta irregular (ruas estreitas e tortas)', tema: 'Formas da cidade', svg: svg('Planta de cidade com ruas estreitas, tortas e becos, à volta de um castelo no alto',
    fundoPlanta() +
    '<g fill="#c98a72">' +
    '<path d="M20 20 L150 30 L140 90 L60 110 L25 80Z"/><path d="M170 25 L300 15 L310 70 L230 95 L165 80Z"/><path d="M330 20 L460 40 L440 100 L350 90Z"/><path d="M480 30 L620 20 L615 110 L500 120Z"/>' +
    '<path d="M30 130 L120 120 L135 200 L45 215Z"/><path d="M150 115 L215 110 L250 150 L240 210 L160 220Z"/><path d="M380 120 L470 125 L480 200 L400 220 L370 170Z"/><path d="M500 140 L615 130 L620 230 L520 235Z"/>' +
    '<path d="M25 240 L140 235 L130 340 L20 335Z"/><path d="M160 245 L270 235 L300 300 L240 345 L150 340Z"/><path d="M320 255 L420 240 L440 330 L330 345Z"/><path d="M460 250 L560 255 L610 340 L455 345Z"/>' +
    '</g><circle cx="315" cy="175" r="52" fill="#b5a88e"/><g fill="#8a7a62"><rect x="290" y="150" width="50" height="46"/><rect x="284" y="142" width="12" height="14"/><rect x="334" y="142" width="12" height="14"/></g>') };
  I['planta-radial'] = { nome: 'Planta radioconcêntrica', tema: 'Formas da cidade', svg: svg('Planta de cidade com uma praça no centro, avenidas que saem dela como raios e ruas em círculo',
    fundoPlanta() + '<g fill="none" stroke="#c98a72" stroke-width="30"><circle cx="320" cy="180" r="70"/><circle cx="320" cy="180" r="140"/><circle cx="320" cy="180" r="215"/></g>' +
    '<g stroke="#e9e1cf" stroke-width="14">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var r = a * Math.PI / 180; return '<line x1="' + 320 + '" y1="180" x2="' + (320 + Math.cos(r) * 400).toFixed(0) + '" y2="' + (180 + Math.sin(r) * 400).toFixed(0) + '"/>'; }).join('') + '</g>' +
    '<circle cx="320" cy="180" r="30" fill="#9ccf7a"/>') };

  /* ---------- 7.º ano: orientação, escalas e coordenadas ---------- */
  I['rosa-ventos'] = { nome: 'Rosa dos ventos', tema: 'Localização', svg: svg('Rosa dos ventos com os pontos cardeais e colaterais',
    '<rect width="640" height="360" fill="#f3efe6"/><g transform="translate(320 180)">' +
    '<circle r="150" fill="none" stroke="#c9bfa8" stroke-width="2"/>' +
    [45, 135, 225, 315].map(function (a) { return '<path d="M0 -95 L14 -14 L0 0Z M0 -95 L-14 -14 L0 0Z" transform="rotate(' + a + ')" fill="#7aa4c4"/>'; }).join('') +
    [0, 90, 180, 270].map(function (a) { return '<path d="M0 -140 L20 -20 L0 0Z" transform="rotate(' + a + ')" fill="#0f3a53"/><path d="M0 -140 L-20 -20 L0 0Z" transform="rotate(' + a + ')" fill="#2d5da8"/>'; }).join('') +
    '<circle r="10" fill="#D8432A"/>' +
    '<g font-size="30" font-weight="800" fill="#0f3a53" text-anchor="middle"><text y="-150">N</text><text y="172">S</text><text x="172" y="10">E</text><text x="-172" y="10">O</text></g>' +
    '<g font-size="20" font-weight="700" fill="#2d5da8" text-anchor="middle"><text x="88" y="-80">NE</text><text x="-88" y="-80">NO</text><text x="88" y="96">SE</text><text x="-88" y="96">SO</text></g></g>') };

  I['escala-grafica'] = { nome: 'Escala gráfica', tema: 'Escalas', svg: svg('Escala gráfica: cada segmento de 1 centímetro corresponde a 1 quilómetro',
    '<rect width="640" height="360" fill="#f3efe6"/><g transform="translate(80 170)">' +
    [0, 1, 2, 3, 4].map(function (i) { return '<rect x="' + (i * 96) + '" y="0" width="96" height="22" fill="' + (i % 2 ? '#fff' : '#0f3a53') + '" stroke="#0f3a53" stroke-width="2"/>'; }).join('') +
    '<g font-size="26" font-weight="700" fill="#0f3a53" text-anchor="middle">' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<text x="' + (i * 96) + '" y="58">' + i + '</text>'; }).join('') + '<text x="530" y="58">km</text></g>' +
    '<g stroke="#D8432A" stroke-width="3"><line x1="0" y1="-30" x2="96" y2="-30"/><line x1="0" y1="-40" x2="0" y2="-20"/><line x1="96" y1="-40" x2="96" y2="-20"/></g><text x="48" y="-46" text-anchor="middle" font-size="20" font-weight="700" fill="#D8432A">1 cm</text></g>') };

  I['mapa-regua'] = { nome: 'Medir no mapa com a régua', tema: 'Escalas', svg: svg('Mapa com duas localidades, A e B, separadas por 4 centímetros medidos com uma régua. Escala 1:100 000',
    '<rect width="640" height="360" fill="#dcebd0"/><path d="M0 250 Q160 210 320 260 T640 240" fill="none" stroke="#7aa4c4" stroke-width="14"/>' +
    '<circle cx="130" cy="120" r="16" fill="#D8432A"/><text x="130" y="88" text-anchor="middle" font-size="28" font-weight="800" fill="#0f3a53">A</text>' +
    '<circle cx="510" cy="120" r="16" fill="#D8432A"/><text x="510" y="88" text-anchor="middle" font-size="28" font-weight="800" fill="#0f3a53">B</text>' +
    '<g transform="translate(130 140)"><rect x="-20" y="0" width="420" height="46" fill="#f6e3a1" stroke="#a88c3a" stroke-width="2"/>' +
    Array.from({ length: 41 }, function (_, i) { var x = i * 9.5; return '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + (i % 10 === 0 ? 22 : i % 5 === 0 ? 15 : 9) + '" stroke="#5a4a1a" stroke-width="1.5"/>'; }).join('') +
    [0, 1, 2, 3, 4].map(function (c) { return '<text x="' + (c * 95) + '" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="#5a4a1a">' + c + '</text>'; }).join('') + '<text x="398" y="40" font-size="14" fill="#5a4a1a">cm</text></g>' +
    '<rect x="380" y="300" width="230" height="40" rx="8" fill="#fff"/><text x="495" y="327" text-anchor="middle" font-size="22" font-weight="800" fill="#0f3a53">Escala 1:100 000</text>') };

  I['bairro-plano'] = { nome: 'Planta de um bairro (orientação)', tema: 'Localização', svg: svg('Planta de um bairro com a escola ao centro: o jardim a norte, a estação a sul, o mercado a este e a biblioteca a oeste',
    '<rect width="640" height="360" fill="#eef2e6"/><g stroke="#cfcab9" stroke-width="22"><line x1="320" y1="0" x2="320" y2="360"/><line x1="0" y1="180" x2="640" y2="180"/></g>' +
    '<g font-size="19" font-weight="800" text-anchor="middle">' +
    '<rect x="262" y="146" width="116" height="68" rx="10" fill="#D8432A"/><text x="320" y="187" fill="#fff">Escola</text>' +
    '<rect x="262" y="20" width="116" height="68" rx="10" fill="#3f8a46"/><text x="320" y="61" fill="#fff">Jardim</text>' +
    '<rect x="262" y="272" width="116" height="68" rx="10" fill="#2d5da8"/><text x="320" y="313" fill="#fff">Estação</text>' +
    '<rect x="452" y="146" width="116" height="68" rx="10" fill="#c98a10"/><text x="510" y="187" fill="#fff">Mercado</text>' +
    '<rect x="72" y="146" width="130" height="68" rx="10" fill="#7a4fb5"/><text x="137" y="187" fill="#fff">Biblioteca</text>' +
    '<rect x="452" y="20" width="116" height="68" rx="10" fill="#178383"/><text x="510" y="61" fill="#fff">Piscina</text>' +
    '</g><g transform="translate(70 60)"><circle r="34" fill="#fff" stroke="#0f3a53" stroke-width="2"/><path d="M0 -28 L9 0 L0 -6 L-9 0Z" fill="#0f3a53"/><path d="M0 28 L9 0 L0 6 L-9 0Z" fill="#9fb3c4"/><text y="-38" text-anchor="middle" font-size="18" font-weight="800" fill="#0f3a53">N</text></g>') };

  I['grelha-coordenadas'] = { nome: 'Rede de paralelos e meridianos', tema: 'Coordenadas', svg: svg('Rede de paralelos e meridianos com o Equador, o meridiano de Greenwich e os pontos A, B, C e D',
    '<rect width="640" height="360" fill="#eaf3f8"/>' +
    (function () {
      var o = '', X = function (lon) { return 320 + lon * 5; }, Y = function (lat) { return 180 - lat * 5; };
      for (var lon = -60; lon <= 60; lon += 20) o += '<line x1="' + X(lon) + '" y1="20" x2="' + X(lon) + '" y2="340" stroke="#a9c3d4" stroke-width="' + (lon === 0 ? 0 : 1.5) + '"/><text x="' + X(lon) + '" y="356" text-anchor="middle" font-size="15" fill="#3c5a6e">' + Math.abs(lon) + '°' + (lon < 0 ? 'O' : lon > 0 ? 'E' : '') + '</text>';
      for (var lat = -20; lat <= 20; lat += 20) o += '<line x1="20" y1="' + Y(lat) + '" x2="620" y2="' + Y(lat) + '" stroke="#a9c3d4" stroke-width="' + (lat === 0 ? 0 : 1.5) + '"/><text x="8" y="' + (Y(lat) + 5) + '" font-size="15" fill="#3c5a6e">' + Math.abs(lat) + '°' + (lat < 0 ? 'S' : lat > 0 ? 'N' : '') + '</text>';
      o += '<line x1="20" y1="' + Y(0) + '" x2="620" y2="' + Y(0) + '" stroke="#D8432A" stroke-width="4"/><text x="612" y="' + (Y(0) - 8) + '" text-anchor="end" font-size="17" font-weight="800" fill="#D8432A">Equador</text>';
      o += '<line x1="' + X(0) + '" y1="20" x2="' + X(0) + '" y2="340" stroke="#178383" stroke-width="4"/><text x="' + (X(0) + 6) + '" y="36" font-size="17" font-weight="800" fill="#178383">Greenwich</text>';
      [['A', 40, 20], ['B', -40, -20], ['C', 20, -20], ['D', -20, 20]].forEach(function (p) { o += '<circle cx="' + X(p[1]) + '" cy="' + Y(p[2]) + '" r="10" fill="#0f3a53"/><text x="' + (X(p[1]) + 14) + '" y="' + (Y(p[2]) - 10) + '" font-size="24" font-weight="800" fill="#0f3a53">' + p[0] + '</text>'; });
      return o;
    })()) };

  window.ILUSTRACOES = I;
})();
