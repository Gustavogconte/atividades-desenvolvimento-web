# API da Biblioteca

API REST de uma biblioteca escolar feita em NestJS com TypeORM e PostgreSQL. Controla livros, autores, categorias, leitores e os empréstimos.

## Modelagem

O diagrama ER está em [docs/modelo.png](docs/modelo.png).

Entidades que saíram do texto do cenário: **autor**, **categoria**, **livro**, **leitor** e **empréstimo**. Os exemplares ficaram como uma coluna (quantidade) no livro.

- autores 1:N livros (FK `autor_id` em livros)
- categorias 1:N livros (FK `categoria_id` em livros)
- livros 1:N emprestimos (FK `livro_id` em emprestimos)
- leitores 1:N emprestimos (FK `leitor_id` em emprestimos)

**Por que o empréstimo precisa ser uma entidade própria, e não só uma ligação N:N entre leitor e livro?**

Porque o empréstimo tem dados que são só dele (data de retirada, data prevista, data de devolução e multa), que não pertencem nem ao leitor nem ao livro. Além disso o mesmo leitor pode pegar o mesmo livro várias vezes, e cada vez precisa ser um registro separado, o que uma tabela de ligação só com as duas FKs não guarda. Sendo entidade ele também tem um id próprio, que é usado para registrar a devolução.

## Como rodar

Precisa do Node e de um PostgreSQL.

1. Copiar o `.env.example` para `.env` e preencher com os dados do banco:

```
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=biblioteca
```

2. Subir o banco. Se tiver Docker, o `docker-compose.yml` já cria um Postgres usando as variáveis do `.env`:

```
docker compose up -d
```

Sem Docker é só criar um banco chamado `biblioteca` no Postgres instalado na máquina. As tabelas são criadas sozinhas quando a API sobe (`synchronize: true`).

3. Instalar e rodar a API:

```
npm install
npm run start:dev
```

A API fica em `http://localhost:3000`.

## Endpoints

| Método | Rota | O que faz |
| --- | --- | --- |
| GET | /livros | Lista os livros. Filtros opcionais: `?categoria=id`, `?autor=id`, `?disponivel=true` |
| GET | /livros/:id | Detalhe do livro com autor e categoria |
| POST | /livros | Cadastra um livro |
| PATCH | /livros/:id | Altera dados do livro |
| DELETE | /livros/:id | Remove o livro (não deixa se tiver empréstimo em aberto) |
| GET | /autores | Lista os autores |
| POST | /autores | Cadastra um autor |
| GET | /categorias | Lista as categorias |
| POST | /categorias | Cadastra uma categoria |
| GET | /leitores | Lista os leitores |
| POST | /leitores | Cadastra um leitor (matrícula não pode repetir) |
| GET | /leitores/:id/emprestimos | Empréstimos do leitor. Filtro opcional: `?status=aberto` ou `?status=devolvido` |
| POST | /emprestimos | Registra um empréstimo (body: `livroId`, `leitorId`) |
| PATCH | /emprestimos/:id/devolucao | Registra a devolução e calcula a multa |

Exemplo de body do `POST /livros`:

```
{
  "titulo": "Dom Casmurro",
  "anoPublicacao": 1899,
  "exemplares": 2,
  "autorId": 1,
  "categoriaId": 1
}
```

## Regras dos empréstimos

- R1: só empresta se tiver exemplar disponível (exemplares - empréstimos em aberto). Senão 409 `SEM_EXEMPLAR`
- R2: cada leitor pode ter no máximo 3 empréstimos em aberto. Senão 409 `LIMITE_EMPRESTIMOS`
- R3: a data prevista é a data de retirada + 14 dias, calculada pela API
- R4: devolução atrasada gera multa de R$ 1,00 por dia de atraso
- R5: empréstimo já devolvido não pode ser devolvido de novo. Senão 409 `JA_DEVOLVIDO`
- R6: livro com empréstimo em aberto não pode ser excluído (409)

## Formato das respostas

Sucesso:

```
{ "sucesso": true, "dados": { "id": 7, "titulo": "Dom Casmurro" } }
```

Erro:

```
{
  "sucesso": false,
  "erro": { "status": 409, "codigo": "SEM_EXEMPLAR", "mensagem": "Livro 7 sem exemplar disponível" },
  "caminho": "/emprestimos",
  "timestamp": "2026-11-03T14:05:00.000Z"
}
```

## Estrutura

```
src/
  comum/        middleware de log, filtro de erros, interceptor e exceções
  autores/
  categorias/
  livros/
  leitores/
  emprestimos/
```

Cada módulo tem controller, service, repository, entidade e os DTOs.

## Testando

O arquivo `requests.http` tem as requisições de todos os endpoints, com os casos de sucesso e os de erro de cada regra (R1 a R6). Dá pra rodar pela extensão REST Client do VS Code, na ordem, com o banco vazio.
