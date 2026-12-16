# FastAPI

Python API examples organized by date. Each topic includes runnable code, a short explanation, and questions with answers.

## Topics

| Day | Topics |
| --- | --- |
| [Day 1 — 8 December](./day-01-08-dec/README.md) | FastAPI introduction, routing, Pydantic models, Swagger UI, error handling |
| [Day 2 — 16 December](./day-02-16-dec/README.md) | PostgreSQL, SQLAlchemy, database models, CRUD, validation and error handling |

## Setup (Windows PowerShell)

Install Python 3.11+ and PostgreSQL. Create a local PostgreSQL database named `employee_db` using pgAdmin or `psql`.

From the repository root:

```powershell
cd 04-fastapi
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

To run Day 2 database examples, copy `.env.example` to `.env`, then update the PostgreSQL username and password:

```powershell
Copy-Item .env.example .env
```

The `.env` file is local and must not be committed. For passwords with special characters, URL-encode them in the database URL.

## Run examples

Day 1 FastAPI example:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-01-08-dec/01-introduction-to-fastapi/examples/01-hello-fastapi.py
```

Day 2 PostgreSQL connection example:

```powershell
.\.venv\Scripts\python.exe day-02-16-dec/02-fastapi-postgresql-connection/examples/01-test-connection.py
```

For `.py` API examples, use `-m fastapi dev` and open `http://127.0.0.1:8000/docs`. For `.sql` examples, use the pgAdmin Query Tool. See each topic's README for the exact command.

Stop the running server with `Ctrl + C` before starting another one.
