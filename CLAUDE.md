# Instruções para o Claude — Geo Farruda (repositório geo-arruda)

Plataforma de Geografia do 3.º ciclo (7.º, 8.º e 9.º anos; nome visível "Geo Farruda") do professor Nuno Capelas, EB Francisco de Arruda (Alcântara, Lisboa).
O site é publicado pelo GitHub Pages a partir do ramo `main` deste repositório.

## Regras
- Escrever sempre em português europeu, tratando o Nuno por tu. Ele não é programador: explicar sem jargão.
- **Antes de fazer push para `main`**, descrever o que muda e esperar pelo "sim" do Nuno. Um push para `main` fica visível em todas as salas em poucos minutos.
- Testar antes de publicar: `python3 -m http.server` e um teste em Playwright (computador 1366×768, projetor 1024×768 e telemóvel 390×844), sem erros na consola.
- Sem dependências nem passo de compilação: HTML, CSS e JavaScript simples, em ficheiros separados.
- Não mudar ids de perguntas e quizzes já existentes, porque os resultados guardados referem-nos.
- O site é usado e lido por vários professores: os textos servem para qualquer um deles e não falam de colegas nem de cargos (pedido do Nuno, 24/12/2026).

## Dados (Firebase)
- O site no GitHub Pages guarda os dados no Firestore do projeto Firebase `geo-arruda` (plano gratuito Spark, sem cartão).
- `js/config.js` tem a configuração Firebase e o e-mail do responsável (`dono`). `firestore.rules` tem as regras de segurança; quando mudarem, o Nuno tem de as colar em Firebase → Firestore → Regras → Publicar.
- Coleções: `perguntas`, `quizzes` (leitura pública), `resultados` (só professores), `config/geral` (pública), `config/privado` e `config/acesso` (lista de e-mails autorizados, só o dono altera).
- O SDK Firebase (compat 13.5.1) está copiado em `js/firebase/` e é carregado só fora do Claude. Não editar.
- Sem ligação, o site usa a última cópia guardada no navegador (modo "cache") e os resultados ficam pendentes até o professor entrar.

## Estrutura
- `index.html`: estrutura e estilos.
- `js/config.js`: configuração Firebase e e-mail do responsável.
- `js/banco.js`: currículo por ano (AE de 7.º, 8.º e 9.º), unidades com campo `ano` e perguntas e quizzes de demonstração.
- `js/banco-mais.js`: reforço de perguntas do 2.º período (ids `e…` do 8.º ano e `n…` do 7.º), juntas aos quizzes que já existem. Usa as fotos dos Lugares com `'foto:id'`, por isso carrega depois de `js/lugares-dados.js`.
- `js/mapa.js`: mapa-mundo gerado (Natural Earth 110m, projeção Natural Earth 1, 1000×520). Não editar à mão.
- `js/mapa-pt.js`: mapas de Portugal continental (distritos) e da AML (concelhos), gerados a partir da CAOP (DGT) simplificada. Não editar à mão. Numa pergunta: `mapa: { base: 'portugal' | 'aml', … }`.
- `js/imagens.js`: ilustrações originais em SVG para as perguntas (`imagem: { id: '…' }`); fotografias por endereço com `imagem: { url, alt, fonte }`.
- `js/indicadores.js`: dados dos mapas temáticos por país (Banco Mundial e ONU/PNUD), gerados. Não editar à mão.
- `js/antartida.js`: contorno da Antártida para a página "Mapas" (Natural Earth 110m), gerado. Não editar à mão.
- `js/continentes-partes.js`: Rússia a leste dos Urais (Ásia) e Guiana Francesa (América), para o mapa dos continentes. Gerado a partir de `js/mapa.js`. Não editar à mão.
- `js/capitais.js`: capitais por país, mostradas na página "Mapas". Nos quizzes não aparecem, para não dar respostas.
- Continentes: seguir sempre o manual, com seis (África, América, Antártida, Ásia, Europa e Oceânia). América do Norte, Central e do Sul são partes da América, não continentes.
- `js/mapas.js`: página "Mapas" (continentes e mapas temáticos, comparar, esconder nomes e valores).
- `js/imprimir.js` e `imprimir/*.svg`: "Mapas para imprimir" (A4, preto e branco, mudo ou com nomes). Os SVG são gerados (Natural Earth e CAOP): não editar à mão. Os nomes estão no grupo `.nomes`; os números dos países pequenos e a chave em `data-chave`.
- `js/fichas.js` e `fichas/`: página "Fichas de aula" (`#fichas`), por ano e tema, com botões Ficha, Soluções e Word. Para acrescentar uma ficha: uma entrada em `FICHAS` e os ficheiros `<id>.pdf`, `<id>-solucoes.pdf`, `<id>.docx` e `<id>.png` (miniatura). O Nuno decidiu (22/12/2026) ter as soluções no site, porque só os professores o usam. As fichas partem do modelo Word da escola; os programas que as geram estão na pasta do projeto, em `Fichas de aula/gerador` (atividades económicas: `fichas_eco.py`). Nunca pôr dados de alunos nas fichas nem nas propriedades dos ficheiros.
- `js/fichas-sozinho.js` e `fichas/sozinho-*`: pasta à parte "NEE" (nome escolhido pelo Nuno, 22/12/2026), com fichas do 7.º ano para alunos com muitas dificuldades: uma página, uma tarefa, exemplo desenhado, quase sem texto. Nas folhas impressas nunca escrever "NEE", nem dados de alunos em lado nenhum. Geradas por `Fichas de aula/gerador-sozinho/fazer.sh`, na pasta do projeto. As `fichas/simples-*` são versões mais simples das fichas da turma do 8.º ano (`fazer-simples.sh`), na mesma pasta à parte.
- `js/caderno-dados.js` (8.º ano), `js/caderno-dados-7.js` (7.º ano) e `js/caderno.js`: página "Caderno" (`#caderno`), com a matéria que os alunos do 7.º e do 8.º ano passam do quadro (sem sumários, decisão do Nuno de 23/12/2026), pela ordem do índice do manual. Regras: texto original, cerca de 60 palavras por parte (máximo 75), definições iguais às da avaliação. Cada parte cabe num ecrã, com a letra ajustada sozinha. `#caderno/tudo-7` e `#caderno/tudo-8` são os documentos seguidos, para imprimir.
- `js/caderno-ligacoes.js`: o botão "Recursos" do Caderno. `CAD_LIGA` diz que quizzes, mapas, fichas, bingo e sítios (Google Maps e Earth, procurados pelo nome) aparecem em cada parte. Ao acrescentar um quiz ou uma ficha, juntá-los aqui.
- `js/bingo.js`: página "Bingo" (`#bingo`). As palavras vêm das definições do Caderno. Os cartões saem sempre iguais para o mesmo tema: mudar uma palavra (não a definição) muda os cartões desse tema e os já impressos deixam de servir.
- `js/caderno-espacos.js`: página "Caderno com espaços" (`#espacos`), folhas A4 feitas a partir do Caderno. Tapa as palavras das definições e as de `LACUNAS`. Se mudares o texto de uma parte do Caderno, confirma que as palavras de `LACUNAS` ainda lá estão. O mesmo ficheiro faz o botão "Completar" do Caderno: o texto projetado com espaços, com a mecânica de `js/arrastar-motor.js`. Não substitui os apontamentos: cada parte abre sempre com o texto completo (decisão do Nuno, 23/12/2026).
- `js/banco-intruso.js`: quizzes "Qual é o intruso?" (perguntas `i…`, quizzes `z44` a `z51`).
- Repetir o que falhou (`js/sessao.js`, `falhadasSessao` e `falhadasDaTurma`): botão no fim de cada quiz e, por turma, na página Quizzes.
- `js/arrastar-dados.js`, `js/arrastar-figuras.js`, `js/arrastar.js` e `css/arrastar.css`: página "Jogos" (`#arrastar`), pedida pelo Nuno em 23/12/2026. Os alunos vão um a um ao computador e arrastam a peça para o sítio; se errarem, volta à lista com uma pista curta (que não diz a resposta). Sem pontos nem sorteio de alunos. Os termos são os do Caderno. O campo `cad` liga cada jogo ao botão "Recursos". O motor (`js/arrastar-motor.js`, função `arrLigar`) serve para qualquer página. Ao mudar textos, confirmar que cabem nos espaços (projetor 1024×768).
- `js/coordenadas.js` (estilos no fim de `css/arrastar.css`): jogo «Latitude e longitude» da página "Jogos" (`#arrastar/coordenadas/1` a `3`), pedido pelo Nuno em 23/12/2026. Clicar no cruzamento pedido, com pista quando erra. Mapa de meridianos direitos, de 20° em 20°, igual ao da ficha «Caça ao tesouro com coordenadas»: manter 1° do mesmo tamanho nos dois sentidos.
- `js/jogo-apontamento.js` (estilos no fim de `css/arrastar.css`): jogo «Completa o apontamento» da página "Jogos" (`#arrastar/apontamento/<parte>/<nível>`), pedido pelo Nuno em 23/12/2026. Não tem conteúdos próprios: usa o texto do Caderno e as `LACUNAS`. No nível «Palavras a mais» entram três palavras de outros capítulos. Acaba sempre com o texto completo, para copiar.
- `js/imagens-eco.js` e `js/banco-eco.js`: atividades económicas do 8.º ano (perguntas `g…`, quizzes `z34` a `z43`).
- `js/murdoku.js`: casos Murdoku (8.º ano), que aparecem na página "Fichas de aula" (`#murdoku` também vai lá ter). Cada caso tem uma só solução, verificada por programa: se mudares zonas, objetos ou pistas, verifica outra vez e atualiza `sol`.
- `js/lugares.js`, `js/lugares-dados.js` e `img/lugares/`: página "Lugares" (fotos livres de direitos do Wikimedia Commons, 1280 px, com autor e licença, e ligação ao Google Maps em satélite). Para acrescentar um lugar: uma entrada em `lugares-dados.js` e a foto na pasta. Temas: plantas, funções urbanas, "Lisboa que mudou" (campos `antes`/`hoje` e foto antiga opcional `antiga`) e "Paisagens do mundo" (planisfério pequeno e botão "Esconder nomes").
- O site tem `<meta name="robots" content="noindex, nofollow">` para não aparecer no Google.
- `js/nucleo.js`: utilidades e armazenamento (camadas: banco base → dados.json → dados do professor).
- `js/questoes.js`: desenho dos 6 tipos de pergunta, gráficos e mapa.
- `js/sessao.js`: projeção na aula (turma ou equipas) e treino individual.
- `js/professor.js`: área do professor. O separador «Definições», no fim da lista, junta Acessos, Turmas, Conteúdos e Cópias de segurança, cada um com uma frase a explicar (decisão do Nuno, 23/12/2026).
- `js/avaliacao.js` e `avaliacao/`: separador «Avaliação» da Área do professor (QA e fichas de avaliação do 7.º e do 8.º ano, por conteúdo, em PDF e Word, com versão adaptada e correção). O Nuno decidiu (23/12/2026) ter os ficheiros sem chave: só aparecem na Área do professor, mas quem souber o endereço consegue abri-los. Para mudar ou acrescentar: `Avaliação/LEIA-ME.md`, na pasta do projeto.
- `modelos/`: documento base da escola em Word, em branco (cabeçalho e rodapé do agrupamento), no separador «Documentos» da Área do professor. O Nuno quis só a base, sem modelos de QA nem de fichas (23/12/2026). Cópia do original do departamento, sem nomes nas propriedades.
- `js/temas.js`: o filtro por ano e tema das páginas Quizzes, Jogos e Fichas (organização escolhida pelo Nuno em 23/12/2026: por tipo de recurso, com o tema só como filtro). Um recurso pode ter vários temas. Os temas saem sozinhos de `CAD_LIGA`, do campo `cad` dos jogos e dos conteúdos das perguntas: ao acrescentar um quiz, uma ficha ou um jogo, basta ligá-lo ao Caderno.
- `js/aulas.js` e `css/aulas.css`: página "Aulas preparadas" (`#aulas`), pedida pelo Nuno em 24/12/2026: escolher em casa apontamentos, quizzes e jogos, pôr por ordem e, na sala, passar de um passo ao outro (`#aula/<id>/<n>`, com a barra `#aulaBarra`). Uma aula só guarda a lista de ids, não tem conteúdos próprios. Fica no campo `aulas` de `config/geral`, que se lê sem conta e por isso não obriga a mudar as regras do Firestore. Grava-se só o campo que muda (`mergeFields`): nunca gravar `config/geral` inteiro. Primeira versão simples, de propósito: um tipo novo de passo é uma entrada em `AULA_TIPOS`. Durante a aula o ecrã inteiro é o da página toda (`aulaEcra`).
- `js/links.js`: página "Links" (`#links`), com os sítios de fora todos juntos, sem divisão por ano nem nada na Área do professor (decisão do Nuno, 23/12/2026).
- `js/escola.js`: separador «Escola» da Área do professor, com as ligações às aplicações do agrupamento (pedido do Nuno, 23/12/2026). Vêm da lista `LIGACOES` do ficheiro «AEFA - Plataforma Digital», do diretor: quando houver versão nova, atualizar os endereços e `ESCOLA_VERSAO`. O INOVAR está também na página "Links", com o endereço tirado daqui; o GIRA fica só no separador «Escola» (decisão do Nuno, 24/12/2026).
- `js/app.js`: navegação e páginas públicas. `ATALHOS` tem os grupos «Projetar» e «Imprimir», de onde saem os dois menus e o Início: uma página nova entra aí.
- Visual sóbrio, pedido pelo Nuno em 23/12/2026: fotografia da ponte no topo do Início (`FOTO_TOPO`), faixa «Alcântara, ontem e hoje» (`ALCANTARA`, com as fotos em `img/inicio/`) e ícones de linha (`ICONES`, em `js/app.js`) em vez de emojis nos menus e no Início. Só entram fotografias de licença livre, com crédito à vista. `img/simbolo-escola.png` é o símbolo do agrupamento, tirado do modelo Word.
