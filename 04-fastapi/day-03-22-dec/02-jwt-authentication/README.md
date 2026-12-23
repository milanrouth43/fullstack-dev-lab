# JWT Authentication

Create and verify signed JWT access tokens with an expiration time.

## Examples

- [`01-create-token.py`](./examples/01-create-token.py) — `.\.venv\Scripts\python.exe day-03-22-dec/02-jwt-authentication/examples/01-create-token.py`
- [`02-validate-token.py`](./examples/02-validate-token.py) — `.\.venv\Scripts\python.exe day-03-22-dec/02-jwt-authentication/examples/02-validate-token.py`

Run commands from `04-fastapi` after installing [`requirements.txt`](../../requirements.txt). API examples expose Swagger UI at `http://127.0.0.1:8000/docs`.

JWT examples require `JWT_SECRET_KEY` in `.env`. PostgreSQL examples also require `DATABASE_URL`. See the [day overview](../README.md).

[Questions and answers](./QUESTIONS.md)
