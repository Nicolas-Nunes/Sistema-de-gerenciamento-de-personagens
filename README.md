# Sistema de Gerenciamento de Personagens RPG

Aplicação web desenvolvida com **Node.js, Express e MySQL**, que permite o cadastro e o gerenciamento de personagens de RPG. O sistema possui autenticação de usuários, controle de acesso e funcionalidades para administração dos personagens.

## Funcionalidades

- **Cadastro de usuários:** criação de contas para acessar o sistema.
- **Autenticação:** login para acesso às funcionalidades da aplicação.
- **Gerenciamento de personagens:** cadastro, consulta, edição e exclusão de personagens (CRUD).
- **Controle de acesso:** cada usuário pode gerenciar apenas os personagens associados à sua conta.
- **Upload de imagens:** possibilidade de adicionar e remover imagens dos personagens.
- **Validação de dados:** verificações para evitar o envio de informações inválidas.
- **Tratamento de erros:** gerenciamento de situações inesperadas durante as operações.

## Tecnologias utilizadas

| Tecnologia | Descrição |
|:---|:---|
| **Node.js** | Ambiente de execução JavaScript no backend. |
| **Express** | Framework utilizado para gerenciamento de rotas e requisições. |
| **MySQL** | Banco de dados relacional para armazenamento das informações. |
| **EJS** | Template engine para renderização dinâmica das páginas. |
| **Bootstrap** | Framework utilizado na estilização e nos componentes da interface. |
| **Formidable** | Biblioteca utilizada para processamento de uploads de imagens. |

## Estrutura do projeto

O projeto segue uma organização baseada no padrão MVC (Model-View-Controller), separando as responsabilidades da aplicação.

- **Models:** operações e interação com o banco de dados.
- **Views:** páginas e componentes da interface desenvolvidos com EJS.
- **Controllers:** gerenciamento da lógica das funcionalidades.
- **Middlewares:** verificações de autenticação e proteção de rotas.
- **Public:** arquivos estáticos, incluindo imagens dos personagens.

## Banco de dados

O sistema utiliza o **MySQL** para armazenar as informações dos usuários e personagens.

O banco de dados utilizado durante o desenvolvimento foi denominado `banco_rpg`.

## Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- MySQL ou XAMPP instalado.

### 1. Instalar as dependências

Dentro da pasta do projeto, execute:

```bash
npm install
```

### 2. Configurar o banco de dados

Inicie o MySQL e configure a conexão com o banco de dados `banco_rpg`, conforme as configurações utilizadas no projeto.

### 3. Executar a aplicação

```bash
npm start
```

Após iniciar o servidor, acesse a aplicação pelo navegador:

**http://localhost:3000**

## Objetivo do projeto

O projeto foi desenvolvido com o propósito de praticar conceitos de desenvolvimento backend, integração com bancos de dados relacionais, organização de código utilizando MVC, autenticação de usuários e implementação de operações CRUD.

Além disso, proporcionou experiência com manipulação de arquivos, validação de dados e controle de acesso em aplicações web.
