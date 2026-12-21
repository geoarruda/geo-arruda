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

  /* ---------- 7.º ano: paisagem, clima, biomas, relevo, rios e litoral ---------- */
  function letra(x, y, t) { return '<g transform="translate(' + x + ' ' + y + ')"><circle r="17" fill="#fff" stroke="#0f3a53" stroke-width="3"/><text y="8" text-anchor="middle" font-size="22" font-weight="800" fill="#0f3a53">' + t + '</text></g>'; }
  function rotulo(x, y, t, cor) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + (cor || '#0f3a53') + '" stroke="#fff" stroke-width="4" paint-order="stroke">' + t + '</text>'; }

  I['planos-paisagem'] = { nome: 'Planos de observação da paisagem', tema: 'Paisagem', svg: svg('Paisagem com três planos: em primeiro plano um campo com flores (1), no segundo plano uma aldeia (2) e no último plano montanhas (3)',
    '<rect width="640" height="360" fill="#cfe9f5"/>' +
    '<path d="M0 160 L90 70 L170 140 L260 50 L360 150 L450 80 L560 150 L640 100 V200 H0Z" fill="#8a9bb0"/><path d="M240 70 L260 50 L282 72Z M430 100 L450 80 L470 100Z" fill="#fff"/>' +
    '<path d="M0 200 Q160 170 320 195 T640 185 V260 H0Z" fill="#9ccf7a"/>' + casa(250, 178, 0.8) + casa(290, 182, 0.75) + casa(330, 176, 0.8) + arvore(200, 200, 0.8) + arvore(390, 198, 0.8) +
    '<path d="M0 255 Q320 235 640 258 V360 H0Z" fill="#6fae52"/>' +
    '<g>' + [40, 90, 150, 210, 300, 380, 450, 520, 590].map(function (x, i) { var y = 300 + (i % 3) * 18; return '<line x1="' + x + '" y1="' + (y + 14) + '" x2="' + x + '" y2="' + (y + 34) + '" stroke="#3f7a2e" stroke-width="3"/><circle cx="' + x + '" cy="' + (y + 10) + '" r="9" fill="' + ['#e3a32b', '#d8432a', '#f2f2f2'][i % 3] + '"/>'; }).join('') + '</g>' +
    letra(600, 320, '1') + letra(600, 205, '2') + letra(600, 120, '3')) };

  I['termometro-udometro'] = { nome: 'Termómetro e udómetro', tema: 'Clima', svg: svg('À esquerda, um termómetro (A). À direita, um udómetro, um recipiente que recolhe a chuva (B)',
    '<rect width="640" height="360" fill="#f3efe6"/>' +
    '<g transform="translate(180 40)"><rect x="-16" y="0" width="32" height="230" rx="16" fill="#fff" stroke="#0f3a53" stroke-width="3"/><circle cx="0" cy="250" r="30" fill="#d8432a" stroke="#0f3a53" stroke-width="3"/><rect x="-6" y="80" width="12" height="170" fill="#d8432a"/>' +
    [0, 1, 2, 3, 4, 5].map(function (i) { return '<line x1="16" y1="' + (30 + i * 36) + '" x2="34" y2="' + (30 + i * 36) + '" stroke="#0f3a53" stroke-width="2"/><text x="40" y="' + (36 + i * 36) + '" font-size="15" fill="#0f3a53">' + (50 - i * 10) + '°</text>'; }).join('') + '</g>' +
    '<g transform="translate(450 70)"><path d="M-60 0 H60 L20 50 H-20Z" fill="#9fc3d8" stroke="#0f3a53" stroke-width="3"/><rect x="-40" y="50" width="80" height="170" fill="#fff" stroke="#0f3a53" stroke-width="3"/><rect x="-37" y="150" width="74" height="67" fill="#7aa4c4"/>' +
    [0, 1, 2, 3].map(function (i) { return '<line x1="-40" y1="' + (80 + i * 40) + '" x2="-25" y2="' + (80 + i * 40) + '" stroke="#0f3a53" stroke-width="2"/>'; }).join('') +
    '<g fill="#2d5da8">' + [-40, 0, 40].map(function (x) { return '<path d="M' + x + ' -50 q-7 12 0 16 q7 -4 0 -16Z"/>'; }).join('') + '</g></g>' +
    letra(110, 300, 'A') + letra(450, 320, 'B')) };

  I['zonas-climaticas'] = { nome: 'Zonas climáticas', tema: 'Clima', svg: svg('Terra com as zonas climáticas: zona quente junto ao Equador (A), zonas temperadas (B) e zonas frias junto aos polos (C)',
    '<rect width="640" height="360" fill="#0f3a53"/><defs><clipPath id="zc"><circle cx="320" cy="180" r="165"/></clipPath></defs><g clip-path="url(#zc)">' +
    '<rect x="150" y="10" width="340" height="60" fill="#cfe3f0"/><rect x="150" y="70" width="340" height="65" fill="#9ccf7a"/><rect x="150" y="135" width="340" height="90" fill="#f2b84b"/><rect x="150" y="225" width="340" height="65" fill="#9ccf7a"/><rect x="150" y="290" width="340" height="60" fill="#cfe3f0"/></g>' +
    '<circle cx="320" cy="180" r="165" fill="none" stroke="#fff" stroke-width="3"/><line x1="140" y1="180" x2="500" y2="180" stroke="#d8432a" stroke-width="3" stroke-dasharray="8 6"/>' +
    '<text x="510" y="186" font-size="17" font-weight="700" fill="#fff">Equador</text>' +
    letra(320, 160, 'A') + letra(320, 104, 'B') + letra(320, 258, 'B') + letra(320, 42, 'C') + letra(320, 320, 'C')) };

  I['bioma-floresta'] = { nome: 'Floresta equatorial', tema: 'Biomas', svg: svg('Floresta muito densa e verde, com árvores altas, muitas plantas e chuva',
    '<rect width="640" height="360" fill="#bcd9c4"/>' +
    Array.from({ length: 14 }, function (_, i) { var x = i * 48 + 10, h = 160 + (i * 37 % 70); return '<rect x="' + (x - 6) + '" y="' + (360 - h) + '" width="12" height="' + h + '" fill="#5b4330"/><ellipse cx="' + x + '" cy="' + (360 - h) + '" rx="46" ry="34" fill="' + ['#1f6b34', '#2a7d3f', '#18592b'][i % 3] + '"/>'; }).join('') +
    Array.from({ length: 18 }, function (_, i) { var x = i * 37; return '<ellipse cx="' + x + '" cy="335" rx="30" ry="26" fill="' + ['#3f8a46', '#2f7a3a'][i % 2] + '"/>'; }).join('') +
    '<g stroke="#5f8fb0" stroke-width="2">' + Array.from({ length: 22 }, function (_, i) { var x = (i * 53) % 640, y = (i * 29) % 90; return '<line x1="' + x + '" y1="' + y + '" x2="' + (x - 6) + '" y2="' + (y + 16) + '"/>'; }).join('') + '</g>') };
  I['bioma-savana'] = { nome: 'Savana', tema: 'Biomas', svg: svg('Savana: muita erva alta e seca, algumas árvores espalhadas e uma girafa',
    '<rect width="640" height="360" fill="#f6dfa6"/><circle cx="520" cy="70" r="36" fill="#f6b13a"/><rect y="210" width="640" height="150" fill="#d9b45a"/>' +
    '<g stroke="#b8923a" stroke-width="3">' + Array.from({ length: 60 }, function (_, i) { var x = i * 11, y = 230 + (i * 17 % 110); return '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 4) + '" y2="' + (y - 18) + '"/>'; }).join('') + '</g>' +
    [[140, 200], [420, 190]].map(function (p) { return '<rect x="' + (p[0] - 5) + '" y="' + p[1] + '" width="10" height="50" fill="#6b4a2e"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="70" ry="16" fill="#5d8a3a"/>'; }).join('') +
    '<g transform="translate(290 150)" fill="#e0a640" stroke="#8a5a20" stroke-width="2"><rect x="0" y="50" width="60" height="30" rx="10"/><rect x="45" y="0" width="12" height="60"/><rect x="40" y="-10" width="26" height="14" rx="6"/><rect x="5" y="76" width="8" height="40"/><rect x="45" y="76" width="8" height="40"/></g>') };
  I['bioma-deserto'] = { nome: 'Deserto quente', tema: 'Biomas', svg: svg('Deserto quente: areia, dunas, um sol forte, quase nenhuma planta e um camelo',
    '<rect width="640" height="360" fill="#fbe3b0"/><circle cx="110" cy="70" r="40" fill="#f6a33a"/>' +
    '<path d="M0 230 Q120 170 240 220 T480 210 T640 220 V360 H0Z" fill="#e8b866"/><path d="M0 280 Q160 240 320 280 T640 270 V360 H0Z" fill="#d9a04c"/>' +
    '<g transform="translate(470 200)" fill="#a8763a"><ellipse cx="40" cy="30" rx="44" ry="22"/><circle cx="30" cy="10" r="16"/><rect x="74" y="0" width="12" height="36"/><ellipse cx="88" cy="0" rx="14" ry="8"/><rect x="10" y="44" width="8" height="40"/><rect x="58" y="44" width="8" height="40"/></g>' +
    '<g fill="#5d8a3a"><rect x="250" y="210" width="14" height="60" rx="7"/><rect x="236" y="225" width="10" height="24" rx="5"/><rect x="268" y="220" width="10" height="22" rx="5"/></g>') };
  I['bioma-tundra'] = { nome: 'Tundra', tema: 'Biomas', svg: svg('Tundra: terreno frio e plano, com neve, musgo e plantas muito baixas, sem árvores',
    '<rect width="640" height="360" fill="#dfe8ef"/><path d="M0 170 L120 120 L220 160 L330 110 L460 165 L640 130 V200 H0Z" fill="#fff"/>' +
    '<rect y="190" width="640" height="170" fill="#a7a77a"/>' +
    Array.from({ length: 30 }, function (_, i) { var x = (i * 71) % 640, y = 210 + (i * 37) % 140; return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (20 + i % 3 * 8) + '" ry="7" fill="' + ['#fff', '#7d8f55', '#c98a5a'][i % 3] + '"/>'; }).join('') +
    '<g fill="#8a7a62" transform="translate(470 230)"><ellipse cx="30" cy="20" rx="34" ry="16"/><circle cx="62" cy="8" r="10"/><path d="M60 0 l-6 -18 M66 0 l6 -18" stroke="#6b5a42" stroke-width="3"/><rect x="8" y="30" width="6" height="22"/><rect x="44" y="30" width="6" height="22"/></g>') };

  I['relevo-formas'] = { nome: 'Formas de relevo', tema: 'Relevo', svg: svg('Formas de relevo: montanha (A), vale com um rio (B), planalto (C), planície (D) e colina (E)',
    '<rect width="640" height="360" fill="#cfe9f5"/>' +
    '<path d="M0 300 L0 230 L60 200 L140 60 L215 190 L240 250 L265 190 L300 150 L440 150 L470 230 L640 240 V300Z" fill="#a98f6a"/><path d="M120 95 L140 60 L160 95Z" fill="#fff"/>' +
    '<path d="M0 300 L0 260 L640 262 V360 H0Z" fill="#9ccf7a"/><path d="M500 262 Q545 205 590 262Z" fill="#8fbf6a"/>' +
    '<path d="M240 250 Q236 300 220 360 H262 Q246 300 240 250Z" fill="#5f8fb0"/>' +
    letra(140, 30, 'A') + letra(240, 220, 'B') + letra(370, 125, 'C') + letra(380, 320, 'D') + letra(545, 190, 'E')) };

  I['curvas-nivel'] = { nome: 'Curvas de nível', tema: 'Relevo', svg: svg('Duas elevações vistas de cima com curvas de nível: em A as curvas estão muito juntas, em B estão afastadas',
    '<rect width="640" height="360" fill="#f3efe6"/>' +
    '<g fill="none" stroke="#a0642a" stroke-width="3">' + [100, 80, 60, 40, 22].map(function (r) { return '<ellipse cx="170" cy="180" rx="' + (r + 20) + '" ry="' + r + '"/>'; }).join('') +
    [150, 115, 80, 45].map(function (r) { return '<ellipse cx="460" cy="180" rx="' + (r + 10) + '" ry="' + (r * 0.85) + '"/>'; }).join('') + '</g>' +
    letra(170, 330, 'A') + letra(460, 330, 'B')) };

  I['rio-percurso'] = { nome: 'O percurso de um rio', tema: 'Rios', svg: svg('Um rio desde a montanha até ao mar: nascente (A), afluente (B) e foz (C)',
    '<rect width="640" height="360" fill="#cfe9f5"/><path d="M0 120 L70 30 L150 110 L220 50 L300 130 V360 H0Z" fill="#a98f6a"/>' +
    '<path d="M0 360 V150 Q200 130 400 170 T640 200 V360Z" fill="#9ccf7a"/><path d="M560 160 Q600 200 640 200 V360 H520 Q560 280 560 160Z" fill="#5f8fb0"/>' +
    '<path d="M70 60 Q100 140 200 180 T420 230 T560 260" fill="none" stroke="#3f7fb0" stroke-width="10" stroke-linecap="round"/>' +
    '<path d="M330 330 Q340 260 300 210" fill="none" stroke="#3f7fb0" stroke-width="6" stroke-linecap="round"/>' +
    letra(70, 40, 'A') + letra(350, 320, 'B') + letra(540, 300, 'C') + rotulo(600, 340, 'Mar')) };

  I['litoral-formas'] = { nome: 'Formas do litoral', tema: 'Litoral', svg: svg('Litoral visto de cima: arriba (A), praia (B), cabo (C), baía (D) e ilha (E)',
    '<rect width="640" height="360" fill="#5f9fc4"/>' +
    '<path d="M0 0 H640 V150 L620 150 Q520 30 420 150 L370 190 L320 285 L260 190 L160 150 L0 140Z" fill="#9ccf7a"/>' +
    '<path d="M420 150 Q520 30 620 150 Q520 62 420 150Z" fill="#e8d08a"/>' +
    '<path d="M0 108 L160 118 L160 150 L0 140Z" fill="#a98f6a"/><g stroke="#7a6248" stroke-width="2">' + [10, 40, 70, 100, 130].map(function (x) { return '<line x1="' + x + '" y1="114" x2="' + (x + 8) + '" y2="140"/>'; }).join('') + '</g>' +
    '<ellipse cx="150" cy="290" rx="55" ry="28" fill="#9ccf7a" stroke="#e8d08a" stroke-width="6"/>' +
    letra(80, 90, 'A') + letra(520, 70, 'B') + letra(320, 230, 'C') + letra(520, 140, 'D') + letra(150, 290, 'E') + rotulo(330, 330, 'Mar')) };

  window.ILUSTRACOES = I;
})();
