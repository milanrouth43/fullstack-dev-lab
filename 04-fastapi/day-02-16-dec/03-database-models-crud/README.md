# Database Models and CRUD Operations

Define a SQLAlchemy model and perform database operations with transactions.

## Examples

| File | Description |
| --- | --- |
| [`models.py`](./examples/models.py) | Shared Employee model and database configuration. |
| [`01-create-model.py`](./examples/01-create-model.py) | Create the demo_employees table from the model. |
| [`02-crud-operations.py`](./examples/02-crud-operations.py) | Demonstrate create, read, update, delete, commit and rollback. |

## Run

Run from `04-fastapi` after configuring `.env`:

```powershell
.\.venv\Scripts\python.exe day-02-16-dec/03-database-models-crud/examples/01-create-model.py
.\.venv\Scripts\python.exe day-02-16-dec/03-database-models-crud/examples/02-crud-operations.py
```

The examples use a dedicated `demo_employees` table. They do not modify the assignment's `employees` table.

## How it works

`Employee` is mapped to the `demo_employees` table. SQLAlchemy turns object operations into SQL. `commit()` saves changes; `rollback()` discards a failed transaction. The CRUD example removes its sample record at the end.

See [Questions and Answers](./QUESTIONS.md).
