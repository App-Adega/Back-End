# Adega Virtual API (Back-end)

Backend desenvolvido em Node.js e Express para fornecer os dados ao aplicativo Diário de Degustação. O projeto segue a arquitetura MVC (Models, Views/Routes, Controllers) e expõe rotas para criar, listar, atualizar e deletar registros de vinhos simulando um banco de dados em memória.

## Tecnologias Utilizadas
* Node.js
* Express
* Cors

## Rotas da API
* `GET /vinhos`: Lista todos os vinhos cadastrados.
* `POST /vinhos`: Cria um novo registro de vinho.
* `PUT /vinhos/:id`: Atualiza os dados de um vinho específico.
* `DELETE /vinhos/:id`: Remove um vinho do catálogo.

## Como instalar e executar o projeto

1. Clone este repositório:
   `git clone `

2. Acesse a pasta do projeto:
   `cd Back-end`

3. Instale as dependências:
   `npm install`

4. Inicie o servidor:
   `node server.js`

O servidor estará rodando localmente e escutando as requisições na porta 3000 (ou na porta definida nas variáveis de ambiente).