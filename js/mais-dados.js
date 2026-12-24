/* =====================================================================
   MAIS OU MENOS?: os dados e os pares. O jogo está em js/mais.js e as entradas
   (temas de cada ano) em js/arrastar-dados.js, com níveis do tipo 'aposta'.

   Regras para acrescentar um par: dados reais, com fonte e ano; sítios de que os alunos
   já ouviram falar; e uma diferença clara (pelo menos um quarto a mais, ou 4 °C).
   Só a Serra da Estrela e o Pico têm menos, porque a diferença é matéria do 7.º ano.
   ===================================================================== */
/* Países: Banco Mundial (api.worldbank.org), consultado a 24/12/2026. O código do indicador e o ano vão no fim da linha.
   A natalidade, a esperança média de vida e a densidade vêm de js/indicadores.js. */
var MAIS_PAIS = {
  area: { PT: 92230, ES: 505981, BR: 8510420, AO: 1246700, RU: 17125190, CN: 9562910, AU: 7741220, IN: 3287263, MZ: 799380, JP: 377975, GB: 243610, CD: 2345410, DE: 357680, MG: 591896, CH: 41291 }, /* AG.SRF.TOTL.K2, 2024 */
  pop: { PT: 11405627, ES: 49359198, BR: 212812405, AO: 39040039, CV: 527326, IN: 1463865525, US: 341784857, JP: 123366734, AU: 27611026, NG: 237527782, RU: 143513328, MZ: 35631653, BD: 175686899, DE: 83522129 }, /* SP.POP.TOTL, 2025 */
  jovens: { AO: 44.1, PT: 12.7, GB: 17.0, PK: 36.2 }, /* SP.POP.0014.TO.ZS, 2025 */
  idosos: { JP: 30.0, BR: 11.5, PT: 24.9, CV: 7.2, IT: 25.1, MA: 8.5 }, /* SP.POP.65UP.TO.ZS, 2025 */
  campo: { MZ: 73.0, PT: 2.8, IN: 41.6, DE: 1.1, MA: 27.9, ES: 3.4, AO: 51.9, BR: 7.6, CN: 21.7, US: 1.5, NP: 22.9, JP: 2.8 }, /* SL.AGR.EMPL.ZS, 2025 */
  imigrantes: { CH: 31.1, PT: 10.8, LU: 51.2, BR: 0.7, QA: 76.7, ES: 18.5, MA: 0.3, AU: 30.4, IN: 0.3, JP: 2.8 } /* SM.POP.TOTL.ZS, 2024 */
};
/* Lugares: [nome, país ou região, latitude, longitude, valores].
   ano, jan e jul: temperatura média em °C; chuva: mm por ano (CHELSA V2.1, médias de 1981 a 2010, lidas no ponto).
   hab: habitantes da cidade, sem o resto do concelho (Censos 2021 do INE, freguesias urbanas, em citypopulation.de).
   area: habitantes da cidade com os arredores (Banco Mundial, EN.URB.LCTY, a partir da ONU, 2025).
   alt: altitude em metros; rio: comprimento em quilómetros (valores aproximados). O ponto do rio fica a meio do percurso.
   As fontes não concordam no comprimento do Nilo (de 6650 a 7090 km). */
var MAIS_LUGAR = {
  lisboa: ['Lisboa', 'Portugal', 38.72, -9.14, { ano: 16.3, jan: 11.4, jul: 21.1, chuva: 729, hab: 545796, area: 3030000 }],
  porto: ['Porto', 'Portugal', 41.15, -8.61, { chuva: 1494, hab: 231800 }],
  faro: ['Faro', 'Portugal', 37.02, -7.93, { ano: 17.6, chuva: 621, hab: 46299 }],
  braganca: ['Bragança', 'Portugal', 41.81, -6.76, { ano: 12.8 }],
  viana: ['Viana do Castelo', 'Portugal', 41.70, -8.82, { chuva: 1737 }],
  beja: ['Beja', 'Portugal', 38.02, -7.86, { chuva: 637, hab: 24073 }],
  braga: ['Braga', 'Portugal', 41.55, -8.42, { hab: 175834 }],
  coimbra: ['Coimbra', 'Portugal', 40.21, -8.42, { hab: 115670 }],
  setubal: ['Setúbal', 'Portugal', 38.52, -8.89, { hab: 90384 }],
  amadora: ['Amadora', 'Portugal', 38.76, -9.23, { hab: 171454 }],
  moscovo: ['Moscovo', 'Rússia', 55.75, 37.62, { ano: 5.3 }],
  paris: ['Paris', 'França', 48.86, 2.35, { ano: 11.3, chuva: 661, area: 11350000 }],
  cairo: ['Cairo', 'Egito', 30.04, 31.24, { ano: 22.0, chuva: 19, area: 23070000 }],
  londres: ['Londres', 'Reino Unido', 51.51, -0.12, { jul: 17.6, chuva: 657, area: 9840000 }],
  madrid: ['Madrid', 'Espanha', 40.42, -3.70, { ano: 14.7, chuva: 410, area: 6810000 }],
  luanda: ['Luanda', 'Angola', -8.84, 13.27, { ano: 25.1, area: 10030000 }],
  bissau: ['Bissau', 'Guiné-Bissau', 11.86, -15.58, { ano: 27.2, chuva: 1597 }],
  quito: ['Quito', 'Equador', -0.18, -78.48, { ano: 12.9 }],
  praia: ['Praia', 'Cabo Verde', 14.93, -23.51, { ano: 23.6, chuva: 212 }],
  rio: ['Rio de Janeiro', 'Brasil', -22.91, -43.20, { jan: 26.8 }],
  novaiorque: ['Nova Iorque', 'Estados Unidos', 40.71, -73.95, { jan: -0.3, chuva: 1205 }],
  sydney: ['Sydney', 'Austrália', -33.87, 151.15, { jul: 12.7 }],
  dubai: ['Dubai', 'Emirados Árabes Unidos', 25.20, 55.35, { jul: 35.1, chuva: 110 }],
  manaus: ['Manaus', 'Brasil', -3.10, -60.02, { ano: 26.9, chuva: 2435 }],
  oslo: ['Oslo', 'Noruega', 59.92, 10.74, { ano: 6.6 }],
  mumbai: ['Bombaim', 'Índia', 19.03, 72.86, { chuva: 2710 }],
  lima: ['Lima', 'Peru', -12.05, -77.00, { chuva: 45 }],
  toquio: ['Tóquio', 'Japão', 35.69, 139.70, { area: 37040000 }],
  saopaulo: ['São Paulo', 'Brasil', -23.55, -46.63, { area: 22990000 }],
  istambul: ['Istambul', 'Turquia', 41.01, 28.98, { area: 16240000 }],
  roma: ['Roma', 'Itália', 41.90, 12.50, { area: 4350000 }],
  estrela: ['Serra da Estrela', 'Portugal continental', 40.32, -7.61, { alt: 1993 }],
  pico: ['Montanha do Pico', 'Açores, Portugal', 38.47, -28.40, { alt: 2351 }],
  evereste: ['Monte Evereste', 'Nepal e China', 27.99, 86.93, { alt: 8849 }],
  branco: ['Monte Branco', 'França e Itália', 45.83, 6.86, { alt: 4806 }],
  kilimanjaro: ['Kilimanjaro', 'Tanzânia', -3.07, 37.35, { alt: 5895 }],
  teide: ['Teide', 'Canárias, Espanha', 28.27, -16.64, { alt: 3715 }],
  fogo: ['Pico do Fogo', 'Cabo Verde', 14.95, -24.34, { alt: 2829 }],
  vesuvio: ['Vesúvio', 'Itália', 40.82, 14.43, { alt: 1281 }],
  aconcagua: ['Aconcágua', 'Argentina', -32.65, -70.01, { alt: 6967 }],
  tejo: ['Rio Tejo', 'Espanha e Portugal', 39.80, -5.50, { rio: 1007 }],
  nilo: ['Rio Nilo', 'África', 19.00, 32.00, { rio: 6853 }],
  amazonas: ['Rio Amazonas', 'América do Sul', -3.30, -62.00, { rio: 6575 }],
  danubio: ['Rio Danúbio', 'Europa', 46.50, 18.90, { rio: 2850 }],
  mondego: ['Rio Mondego', 'Portugal', 40.30, -8.10, { rio: 234 }],
  tamisa: ['Rio Tamisa', 'Inglaterra', 51.60, -1.10, { rio: 346 }],
  volga: ['Rio Volga', 'Rússia', 54.00, 48.50, { rio: 3531 }],
  mississipi: ['Rio Mississípi', 'Estados Unidos', 37.00, -89.20, { rio: 3766 }]
};
/* q: pergunta; u: unidade por baixo do valor; f: como se escreve o valor; vezes: diz quantas vezes é maior; fig: 'forma' mostra o contorno do país. */
var MAIS_MEDE = {
  area: { q: 'Que país é maior?', u: 'km²', vezes: 'maior', fonte: 'Banco Mundial, 2024', fig: 'forma' },
  pop: { q: 'Que país tem mais gente?', u: 'habitantes', vezes: 'mais', fonte: 'Banco Mundial, 2025' },
  densidade: { q: 'Em que país vivem mais pessoas por km²?', u: 'habitantes por km²', vezes: 'mais', fonte: 'Banco Mundial, 2024' },
  natalidade: { q: 'Onde nascem mais bebés por cada 1000 habitantes?', u: 'bebés por 1000 habitantes, num ano', fonte: 'Banco Mundial, 2024' },
  esperanca: { q: 'Em que país se vive mais anos?', u: 'anos (esperança média de vida)', fonte: 'Banco Mundial, 2024' },
  jovens: { q: 'Onde há mais crianças em cada 100 pessoas?', u: 'em cada 100 têm até 14 anos', fonte: 'Banco Mundial, 2025' },
  idosos: { q: 'Onde há mais idosos em cada 100 pessoas?', u: 'em cada 100 têm 65 anos ou mais', fonte: 'Banco Mundial, 2025' },
  campo: { q: 'Onde há mais agricultores em cada 100 trabalhadores?', u: 'em cada 100 trabalham na agricultura', fonte: 'Banco Mundial, 2025 (estimativa)' },
  imigrantes: { q: 'Onde há mais imigrantes em cada 100 pessoas?', u: 'em cada 100 vieram de outro país', fonte: 'Banco Mundial, 2024' },
  hab: { q: 'Que cidade tem mais gente?', u: 'habitantes', vezes: 'mais', fonte: 'INE, Censos 2021 (só a cidade)', fig: 'portugal' },
  areamet: { v: 'area', q: 'Que cidade tem mais gente, com os arredores?', u: 'habitantes, com os arredores', vezes: 'mais', fonte: 'Banco Mundial e ONU, 2025 (estimativa)' },
  ano: { q: 'Onde faz mais calor?', u: 'temperatura média do ano', graus: 1, fonte: 'CHELSA, médias de 1981 a 2010' },
  jan: { q: 'Onde faz mais calor em janeiro?', u: 'temperatura média de janeiro', graus: 1, fonte: 'CHELSA, médias de 1981 a 2010' },
  jul: { q: 'Onde faz mais calor em julho?', u: 'temperatura média de julho', graus: 1, fonte: 'CHELSA, médias de 1981 a 2010' },
  chuva: { q: 'Onde chove mais num ano?', u: 'mm por ano', dez: 1, vezes: 'mais', fonte: 'CHELSA, médias de 1981 a 2010. 1 mm é 1 litro de água por m²' },
  alt: { q: 'Que montanha é mais alta?', u: 'metros de altitude', vezes: 'mais', fonte: 'valores aproximados, Wikipédia, 2026' },
  rio: { q: 'Que rio é mais comprido?', u: 'km de comprimento', dez: 1, vezes: 'mais', fonte: 'valores aproximados, Wikipédia (Nilo: Live Science), 2026' }
};
/* [medida, um, outro, porquê]. O porquê aparece depois da aposta: uma ou duas frases curtas. */
var MAIS_PARES = {
  tamanho: [
    ['area', 'PT', 'ES', 'A Espanha ocupa a maior parte da Península Ibérica.'],
    ['area', 'PT', 'BR', 'O Brasil ocupa quase metade da América do Sul.'],
    ['area', 'PT', 'AO', 'Dentro de Angola cabiam mais de 13 países como Portugal.'],
    ['area', 'RU', 'CN', 'A Rússia é o maior país do mundo. Fica na Europa e na Ásia.'],
    ['area', 'AU', 'IN', 'A Austrália é enorme, mas quase todo o interior é seco.'],
    ['area', 'MZ', 'ES', 'Moçambique é muito comprido, de norte a sul.'],
    ['area', 'JP', 'GB', 'São os dois feitos de ilhas. As do Japão são maiores.'],
    ['area', 'CD', 'DE', 'Em muitos mapas, os países do norte parecem maiores do que são.'],
    ['area', 'MG', 'GB', 'Madagáscar é uma das maiores ilhas do mundo.'],
    ['area', 'PT', 'CH', 'Portugal é pequeno, mas há muitos países mais pequenos.']],
  calor: [
    ['ano', 'lisboa', 'moscovo', 'Moscovo fica muito mais a norte e longe do mar.'],
    ['ano', 'faro', 'braganca', 'Bragança fica mais a norte, mais alta e longe do mar.'],
    ['ano', 'lisboa', 'luanda', 'Luanda fica perto do Equador, na zona quente.'],
    ['ano', 'paris', 'cairo', 'O Cairo fica mais perto do Equador e junto ao deserto.'],
    ['ano', 'madrid', 'bissau', 'Bissau fica na zona quente, entre o Equador e o Trópico de Câncer.'],
    ['ano', 'quito', 'praia', 'Quito fica no Equador, mas a 2800 metros de altitude. Quanto mais alto, mais frio.'],
    ['ano', 'manaus', 'oslo', 'Manaus fica perto do Equador. Oslo fica perto do Polo Norte.'],
    ['jan', 'lisboa', 'rio', 'Em janeiro é verão no Brasil, porque fica no hemisfério sul.'],
    ['jan', 'lisboa', 'novaiorque', 'Estão quase à mesma latitude, mas o oceano aquece o inverno de Lisboa.'],
    ['jul', 'sydney', 'lisboa', 'Em julho é inverno na Austrália, porque fica no hemisfério sul.'],
    ['jul', 'londres', 'dubai', 'O Dubai fica numa zona de deserto.']],
  chuva: [
    ['chuva', 'porto', 'faro', 'Em Portugal chove mais no norte do que no sul.'],
    ['chuva', 'porto', 'londres', 'Em Londres chove muitas vezes, mas pouco de cada vez.'],
    ['chuva', 'manaus', 'lisboa', 'Manaus fica na floresta da Amazónia, onde chove quase todo o ano.'],
    ['chuva', 'cairo', 'lisboa', 'O Cairo fica junto ao deserto. A água vem do rio Nilo.'],
    ['chuva', 'bissau', 'lisboa', 'Em Bissau só chove em metade do ano, mas chove com muita força.'],
    ['chuva', 'mumbai', 'londres', 'Em Bombaim, a chuva cai quase toda no verão. É a monção.'],
    ['chuva', 'lima', 'madrid', 'Lima fica junto ao mar, mas quase nunca chove. É um deserto.'],
    ['chuva', 'viana', 'beja', 'O Minho é das zonas com mais chuva. O Alentejo é das mais secas.'],
    ['chuva', 'dubai', 'paris', 'O Dubai fica numa zona de deserto.'],
    ['chuva', 'novaiorque', 'lisboa', 'Em Nova Iorque chove todo o ano. Em Lisboa, o verão é seco.'],
    ['chuva', 'praia', 'porto', 'Em Cabo Verde quase só chove de agosto a outubro.']],
  relevo: [
    ['alt', 'estrela', 'pico', 'O ponto mais alto de Portugal é o Pico, nos Açores. A Serra da Estrela é a mais alta do continente.'],
    ['alt', 'evereste', 'branco', 'O Evereste é a montanha mais alta do mundo. Fica nos Himalaias.'],
    ['alt', 'kilimanjaro', 'teide', 'O Kilimanjaro é o ponto mais alto de África.'],
    ['alt', 'estrela', 'vesuvio', 'O Vesúvio é um vulcão famoso, mas não é muito alto.'],
    ['alt', 'fogo', 'teide', 'São dois vulcões em ilhas do Atlântico.'],
    ['alt', 'aconcagua', 'branco', 'O Aconcágua fica nos Andes. É o ponto mais alto da América.'],
    ['rio', 'tejo', 'nilo', 'O Nilo atravessa vários países de África e acaba no Mediterrâneo.'],
    ['rio', 'amazonas', 'danubio', 'O Amazonas é também o rio que leva mais água.'],
    ['rio', 'tejo', 'mondego', 'O Tejo nasce em Espanha. O Mondego nasce na Serra da Estrela.'],
    ['rio', 'tejo', 'tamisa', 'O Tamisa passa em Londres. É famoso, mas é curto.'],
    ['rio', 'mississipi', 'tejo', 'O Mississípi atravessa os Estados Unidos de norte a sul.'],
    ['rio', 'volga', 'tejo', 'O Volga é o rio mais comprido da Europa.']],
  gente: [
    ['pop', 'PT', 'ES', 'A Espanha é maior e tem cidades muito grandes, como Madrid.'],
    ['pop', 'PT', 'BR', 'O Brasil é o país com mais gente a falar português.'],
    ['pop', 'PT', 'AO', 'Em Angola nascem muitos bebés e a população cresce depressa.'],
    ['pop', 'PT', 'CV', 'Cabo Verde tem quase tantos habitantes como a cidade de Lisboa.'],
    ['pop', 'IN', 'US', 'A Índia é o país com mais gente do mundo.'],
    ['pop', 'JP', 'AU', 'A Austrália é muito maior, mas tem pouca gente.'],
    ['pop', 'NG', 'RU', 'A Rússia é enorme, mas uma grande parte é muito fria e quase vazia.'],
    ['pop', 'PT', 'MZ', 'Moçambique tem muitos jovens e a população cresce depressa.'],
    ['pop', 'BD', 'DE', 'O Bangladesh é pequeno, mas tem o dobro da gente da Alemanha.'],
    ['densidade', 'NL', 'PT', 'Os Países Baixos são mais pequenos do que Portugal e têm mais gente.'],
    ['densidade', 'BD', 'BR', 'O Brasil tem mais gente, mas também tem muito mais espaço.']],
  vida: [
    ['natalidade', 'NE', 'PT', 'O Níger é dos países do mundo onde nascem mais bebés.'],
    ['natalidade', 'AO', 'PT', 'Em Portugal, as famílias têm menos filhos e mais tarde.'],
    ['natalidade', 'BR', 'IT', 'Em Itália, muitos casais têm só um filho ou nenhum.'],
    ['natalidade', 'JP', 'IN', 'No Japão nascem cada vez menos bebés.'],
    ['esperanca', 'PT', 'NG', 'Em Portugal há mais médicos, vacinas e água potável.'],
    ['esperanca', 'JP', 'AO', 'No Japão há bons hospitais e uma alimentação saudável.'],
    ['esperanca', 'MZ', 'PT', 'Em Moçambique é mais difícil chegar a um hospital.'],
    ['jovens', 'AO', 'PT', 'Em Angola, quase metade da população são crianças.'],
    ['jovens', 'GB', 'PK', 'No Paquistão, as famílias têm mais filhos.'],
    ['idosos', 'JP', 'BR', 'O Japão é dos países mais envelhecidos do mundo.'],
    ['idosos', 'PT', 'CV', 'Em Portugal vive-se até mais tarde e nascem poucos bebés.'],
    ['idosos', 'IT', 'MA', 'A Itália é um país envelhecido, como Portugal.']],
  cidades: [
    ['hab', 'lisboa', 'porto', 'São as duas maiores cidades do país. Ficam as duas no litoral.'],
    ['hab', 'porto', 'faro', 'Faro enche-se de turistas no verão, mas vive lá pouca gente.'],
    ['hab', 'braga', 'coimbra', 'Braga foi das cidades portuguesas que mais cresceram.'],
    ['hab', 'faro', 'beja', 'O Alentejo tem pouca gente. No interior há menos emprego.'],
    ['hab', 'amadora', 'setubal', 'A Amadora é pequena, mas tem muitos prédios altos e fica ao lado de Lisboa.'],
    ['areamet', 'paris', 'lisboa', 'À volta de Paris vive tanta gente como em todo o país de Portugal.'],
    ['areamet', 'londres', 'madrid', 'Londres é uma das maiores cidades da Europa.'],
    ['areamet', 'luanda', 'lisboa', 'Luanda cresceu muito depressa, com gente que veio do campo.'],
    ['areamet', 'toquio', 'paris', 'Tóquio é uma das maiores cidades do mundo.'],
    ['areamet', 'cairo', 'londres', 'Quase toda a gente do Egito vive junto ao rio Nilo.'],
    ['areamet', 'istambul', 'roma', 'Istambul tem uma parte na Europa e outra na Ásia.'],
    ['areamet', 'saopaulo', 'madrid', 'São Paulo é a maior cidade do Brasil.']],
  trabalho: [
    ['campo', 'MZ', 'PT', 'Em Portugal, as máquinas fazem quase todo o trabalho do campo.'],
    ['campo', 'IN', 'DE', 'Na Alemanha, a maior parte das pessoas trabalha nos serviços.'],
    ['campo', 'MA', 'ES', 'Estão muito perto, mas em Marrocos há mais trabalho feito à mão.'],
    ['campo', 'AO', 'BR', 'O Brasil produz muito, com grandes máquinas e pouca gente.'],
    ['campo', 'CN', 'US', 'Nos Estados Unidos há campos enormes e poucas pessoas a trabalhar neles.'],
    ['campo', 'NP', 'JP', 'No Nepal, muitas famílias cultivam o que comem.'],
    ['imigrantes', 'CH', 'PT', 'Muitos imigrantes na Suíça são portugueses.'],
    ['imigrantes', 'LU', 'BR', 'No Luxemburgo há muitos portugueses. É um país pequeno e rico.'],
    ['imigrantes', 'QA', 'PT', 'No Qatar, a maior parte dos trabalhadores vem de outros países.'],
    ['imigrantes', 'ES', 'MA', 'Muitos marroquinos foram trabalhar para Espanha.'],
    ['imigrantes', 'AU', 'IN', 'A Austrália recebe gente de todo o mundo.'],
    ['imigrantes', 'PT', 'JP', 'Portugal recebe muitos imigrantes do Brasil, por exemplo.']]
};
