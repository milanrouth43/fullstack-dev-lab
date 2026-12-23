# FastAPI

Python API examples organized by date. Each topic includes runnable code, a short explanation, and questions with answers.

## Topics

| Day | Topics |
| --- | --- |
| [Day 1 — 8 December](./day-01-08-dec/README.md) | FastAPI introduction, routing, Pydantic models, Swagger UI, error handling |
| [Day 2 — 16 December](./day-02-16-dec/README.md) | PostgreSQL, SQLAlchemy, database models, CRUD, validation and error handling |
| [Day 3 — 22 December](./day-03-22-dec/README.md) | Authentication, JWT, password hashing, OAuth2, protected endpoints, roles and PostgreSQL users |

## Setup (Windows PowerShell)

Install Python 3.11+, and PostgreSQL for the database examples.

```powershell
cd 04-fastapi
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `.env` and set the local database password and a random `JWT_SECRET_KEY` for Day 3:

```powershell
py -c "import secrets; print(secrets.token_hex(32))"
```

The `.env` file is local and must not be committed. Keep secrets out of code and Git.

## Run examples

Day 1 API:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-01-08-dec/01-introduction-to-fastapi/examples/01-hello-fastapi.py
```

Day 2 PostgreSQL connection:

```powershell
.\.venv\Scripts\python.exe day-02-16-dec/02-fastapi-postgresql-connection/examples/01-test-connection.py
```

Day 3 OAuth2 example:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-03-22-dec/04-oauth2-password-flow/examples/01-register-login.py
```

For API examples, open `http://127.0.0.1:8000/docs`. Each topic README lists its own run command. Stop the running server with `Ctrl + C` before starting another one.
