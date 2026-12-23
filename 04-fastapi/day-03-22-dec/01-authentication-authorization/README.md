# Authentication and Authorization

Authentication confirms identity; authorization checks allowed actions.

## Examples

- [`01-access-rules.py`](./examples/01-access-rules.py) — `.\.venv\Scripts\python.exe day-03-22-dec/01-authentication-authorization/examples/01-access-rules.py`
- [`02-api-key-dependency.py`](./examples/02-api-key-dependency.py) — `.\.venv\Scripts\python.exe -m fastapi dev day-03-22-dec/01-authentication-authorization/examples/02-api-key-dependency.py`

Run commands from `04-fastapi` after installing [`requirements.txt`](../../requirements.txt). API examples expose Swagger UI at `http://127.0.0.1:8000/docs`.

JWT examples require `JWT_SECRET_KEY` in `.env`. PostgreSQL examples also require `DATABASE_URL`. See the [day overview](../README.md).

[Questions and answers](./QUESTIONS.md)
