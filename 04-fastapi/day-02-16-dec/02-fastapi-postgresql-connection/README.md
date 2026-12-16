# Connecting FastAPI with PostgreSQL

Connect Python applications to PostgreSQL with SQLAlchemy.

## Examples

| File | Description |
| --- | --- |
| [`01-test-connection.py`](./examples/01-test-connection.py) | Test the database connection using SQLAlchemy. |
| [`02-database-session.py`](./examples/02-database-session.py) | Read the current database name using a SQLAlchemy session. |

## Run

From `04-fastapi`, after installing dependencies and configuring `.env`:

```powershell
.\.venv\Scripts\python.exe day-02-16-dec/02-fastapi-postgresql-connection/examples/01-test-connection.py
.\.venv\Scripts\python.exe day-02-16-dec/02-fastapi-postgresql-connection/examples/02-database-session.py
```

These are standalone Python scripts, not HTTP endpoints.

## How it works

The database URL tells SQLAlchemy where PostgreSQL is running. `create_engine()` creates a connection manager. `Session` provides a clean way to run statements and close connections when finished.

See [Questions and Answers](./QUESTIONS.md).
