# Catálogo de Livros — Harry Potter

Aplicação React que consulta a PotterAPI e apresenta os livros de Harry Potter em uma lista com visualização de detalhes.

## Objetivo acadêmico

Praticar consumo de API REST com Fetch, funções assíncronas, estados React, props, listas e renderização condicional.

- **Disciplina:** Frontend Frameworks
- **Atividade:** AV2
- **Estudante:** [PREENCHER NOME COMPLETO]

## Tecnologias

React, JavaScript, JSX, Vite, Fetch API e CSS puro. Os dados são solicitados ao endpoint público `https://potterapi-fedeperin.vercel.app/en/books` após ação explícita do usuário.

## Funcionalidades

- Busca sob demanda com carregamento, prevenção de clique simultâneo e mensagens para erro HTTP, rede e resposta vazia.
- Listagem de títulos e anos, com filtro local por título.
- Seleção sem recarregar a página e painel de detalhes com capa, descrição e páginas.
- Tratamento de informações ausentes e de capa indisponível; botão para limpar a seleção.
- Layout responsivo com tema inspirado em bibliotecas mágicas.

## Estrutura

```text
src/
├── components/
│   ├── BookList/ (BookList.jsx, BookList.css)
│   ├── BookItem/ (BookItem.jsx, BookItem.css)
│   └── BookDetails/ (BookDetails.jsx, BookDetails.css)
├── App.jsx
├── App.css
├── catalogUtils.js
└── main.jsx
tests/catalog.test.js
```

## Pré-requisitos

Node.js 20+ e npm. A consulta dos livros requer conexão com a internet.

## Instalação e execução

```bash
npm install
npm run dev
```

Abra o endereço local informado pelo Vite e clique em **Buscar Livros** para consultar a API.

## Validação e compilação

```bash
npm run lint
npm test
npm run build
```

## Captura de tela

A captura pode ser adicionada após iniciar a aplicação e carregar os livros, salvando uma imagem da tela como `screenshot.png`.
