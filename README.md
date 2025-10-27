# Todo List - Fullstack JS

Projeto simples com backend em Node/Express e frontend estático (HTML + JS).
As tarefas são salvas em `data.json` na raiz do projeto.

## Como usar

1. Instale dependências:
   ```
   npm install
   ```
2. Rode o servidor:
   ```
   npm start
   ```
3. Abra no navegador:
   ```
   http://localhost:3000
   ```

Endpoints:
- GET /api/todos
- POST /api/todos       { "title": "..." }
- PUT /api/todos/:id    { "title": "...", "done": true/false }
- DELETE /api/todos/:id

Observações:
- Armazenamento simples em `data.json` (não é adequado para produção).
- Projeto feito para aprender/rodar localmente.
