# Geo Farruda — Geografia (7.º, 8.º e 9.º anos)

Plataforma de quizzes, mapas e desafios por equipas para projetar na aula. Nome visível: Geo Farruda (o repositório e o projeto Firebase chamam-se geo-arruda).
EB Francisco de Arruda (Alcântara, Lisboa).

## O que está nesta pasta

| Ficheiro | Para que serve |
|---|---|
| `index.html` | A página (aspeto e estrutura). |
| `js/banco.js` | Perguntas e quizzes de demonstração e lista de unidades/conteúdos. |
| `js/mapa.js` | Mapa-mundo (gerado automaticamente, não editar). |
| `js/nucleo.js`, `js/questoes.js`, `js/sessao.js`, `js/professor.js`, `js/app.js` | O funcionamento da plataforma. |
| `dados.json` (opcional) | As tuas perguntas e quizzes, exportados na Área do professor. Se existir, todos os computadores os veem. |

## Publicar no GitHub Pages (grátis)

1. Cria uma conta em github.com.
2. Carrega em **New repository**, dá o nome `geo-arruda`, escolhe **Public** e carrega em **Create repository**.
3. Carrega em **uploading an existing file** e arrasta **o conteúdo** desta pasta (o index.html, a pasta js e este ficheiro). Carrega em **Commit changes**.
4. Vai a **Settings → Pages**. Em *Branch* escolhe `main` e `/ (root)` e carrega em **Save**.
5. Ao fim de 1 a 2 minutos o site fica em `https://O-TEU-UTILIZADOR.github.io/geo-arruda/`.

Para atualizar: repete o passo 3 com os ficheiros novos (substituem os antigos).

## Dados e privacidade

- Não há contas de alunos nem nomes de alunos.
- Na versão GitHub, o que o professor cria fica guardado no navegador do computador onde foi criado. Use **Definições → Cópias de segurança → Exportar tudo** para levar para outro computador, ou publique um `dados.json`.
- O código da Área do professor é uma fechadura simples para quando o ecrã está projetado, não uma proteção forte.
