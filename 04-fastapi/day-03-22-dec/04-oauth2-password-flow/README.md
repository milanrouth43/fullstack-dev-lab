# OAuth2 Password Flow

Register, exchange login credentials for a bearer token, and read a private endpoint.

## Examples

- [`01-register-login.py`](./examples/01-register-login.py) — `.\.venv\Scripts\python.exe -m fastapi dev day-03-22-dec/04-oauth2-password-flow/examples/01-register-login.py`
- [`02-oauth2-scheme.py`](./examples/02-oauth2-scheme.py) — `.\.venv\Scripts\python.exe -m fastapi dev day-03-22-dec/04-oauth2-password-flow/examples/02-oauth2-scheme.py`

Run commands from `04-fastapi` after installing [`requirements.txt`](../../requirements.txt). API examples expose Swagger UI at `http://127.0.0.1:8000/docs`.

JWT examples require `JWT_SECRET_KEY` in `.env`. PostgreSQL examples also require `DATABASE_URL`. See the [day overview](../README.md).

[Questions and answers](./QUESTIONS.md)
