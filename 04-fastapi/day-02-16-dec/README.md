# Day 2 — 16 December

PostgreSQL fundamentals, connecting FastAPI with PostgreSQL, database models and CRUD operations, and request validation with error handling.

## Topics

| Topic | What it covers |
| --- | --- |
| [PostgreSQL Fundamentals](./01-postgresql-fundamentals/README.md) | Relational tables, primary/foreign keys, SELECT, INSERT, UPDATE, DELETE |
| [Connecting FastAPI with PostgreSQL](./02-fastapi-postgresql-connection/README.md) | SQLAlchemy engine, database URL, sessions |
| [Database Models and CRUD](./03-database-models-crud/README.md) | ORM mapping, create/read/update/delete, transactions |
| [Request Validation and Error Handling](./04-request-validation-error-handling/README.md) | Pydantic, HTTP errors, duplicate data |

Install dependencies using [`requirements.txt`](../requirements.txt). SQL scripts run in pgAdmin. Python examples run from `04-fastapi` with the virtual environment installed. Database examples require a running PostgreSQL server and a configured `.env` file.
