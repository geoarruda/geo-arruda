# Instruções para o Claude — Geo Arruda

Plataforma de Geografia (8.º ano) do professor Nuno Capelas, EB Francisco de Arruda (Alcântara, Lisboa).
O site é publicado pelo GitHub Pages a partir do ramo `main` deste repositório.

## Regras
- Escrever sempre em português europeu, tratando o Nuno por tu. Ele não é programador: explicar sem jargão.
- **Antes de fazer push para `main`**, descrever o que muda e esperar pelo "sim" do Nuno. Um push para `main` fica visível em todas as salas em poucos minutos.
- Testar antes de publicar: `python3 -m http.server` e um teste em Playwright (computador 1366×768, projetor 1024×768 e telemóvel 390×844), sem erros na consola.
- Sem dependências nem passo de compilação: HTML, CSS e JavaScript simples, em ficheiros separados.
- Não mudar ids de perguntas e quizzes já existentes, porque os resultados guardados referem-nos.

## Estrutura
- `index.html`: estrutura e estilos.
- `js/banco.js`: currículo (AE do 8.º ano) e perguntas e quizzes de demonstração.
- `js/mapa.js`: mapa-mundo gerado (Natural Earth 110m, projeção Natural Earth 1, 1000×520). Não editar à mão.
- `js/nucleo.js`: utilidades e armazenamento (camadas: banco base → dados.json → dados do professor).
- `js/questoes.js`: desenho dos 6 tipos de pergunta, gráficos e mapa.
- `js/sessao.js`: projeção na aula (turma ou equipas) e treino individual.
- `js/professor.js`: área do professor.
- `js/app.js`: navegação e páginas públicas.
