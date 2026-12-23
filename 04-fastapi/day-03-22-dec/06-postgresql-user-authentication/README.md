# PostgreSQL User Authentication

Persist registered accounts in PostgreSQL and use them for login.

## Examples

- [`01-create-users-table.py`](./examples/01-create-users-table.py) — `.\.venv\Scripts\python.exe day-03-22-dec/06-postgresql-user-authentication/examples/01-create-users-table.py`
- [`02-register-login-db.py`](./examples/02-register-login-db.py) — `.\.venv\Scripts\python.exe -m fastapi dev day-03-22-dec/06-postgresql-user-authentication/examples/02-register-login-db.py`

Run commands from `04-fastapi` after installing [`requirements.txt`](../../requirements.txt). API examples expose Swagger UI at `http://127.0.0.1:8000/docs`.

JWT examples require `JWT_SECRET_KEY` in `.env`. PostgreSQL examples also require `DATABASE_URL`. See the [day overview](../README.md).

[Questions and answers](./QUESTIONS.md)
