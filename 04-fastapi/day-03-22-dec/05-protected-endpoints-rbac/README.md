# Protected Endpoints and RBAC

Guard routes with authentication and role-based authorization checks.

## Examples

- [`01-protected-route.py`](./examples/01-protected-route.py) — `.\.venv\Scripts\python.exe -m fastapi dev day-03-22-dec/05-protected-endpoints-rbac/examples/01-protected-route.py`
- [`02-role-check.py`](./examples/02-role-check.py) — `.\.venv\Scripts\python.exe -m fastapi dev day-03-22-dec/05-protected-endpoints-rbac/examples/02-role-check.py`

Run commands from `04-fastapi` after installing [`requirements.txt`](../../requirements.txt). API examples expose Swagger UI at `http://127.0.0.1:8000/docs`.

JWT examples require `JWT_SECRET_KEY` in `.env`. PostgreSQL examples also require `DATABASE_URL`. See the [day overview](../README.md).

[Questions and answers](./QUESTIONS.md)
