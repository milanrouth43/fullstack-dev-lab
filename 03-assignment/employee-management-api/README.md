# Employee Management API

A FastAPI application with PostgreSQL persistence, SQLAlchemy models, Pydantic request validation, and employee CRUD endpoints. API documentation is available in Swagger UI.

## Requirements

- Python 3.11 or newer
- PostgreSQL server (running locally)
- A PostgreSQL database named `employee_db`

## Setup (Windows PowerShell)

Create `employee_db` in pgAdmin (or run `CREATE DATABASE employee_db;` from another database). From the repository root:

```powershell
cd 03-assignment/employee-management-api
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `.env`: replace `change_me` with the local PostgreSQL password. **Do not commit `.env`**. If the password has characters like `@` or `/`, URL-encode them in the URL.

Run the API:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev main.py
```

Open `http://127.0.0.1:8000/docs` to test endpoints with Swagger UI. PostgreSQL must be running before starting the API.

## Endpoints

| Method | Path | Description | Success |
| --- | --- | --- | --- |
| GET | `/employees` | List employees | 200 |
| GET | `/employees/{employee_id}` | Get employee by ID | 200 |
| POST | `/employees` | Create employee | 201 |
| PUT | `/employees/{employee_id}` | Update employee | 200 |
| DELETE | `/employees/{employee_id}` | Delete employee | 204 |

## Sample request (POST and PUT)

```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "department": "Engineering"
}
```

Pydantic validates request fields. Invalid input returns `422`; missing employee IDs return `404`; duplicate email addresses return `409`. Unexpected database errors return `500` without exposing database credentials.

## Files

| File | Purpose |
| --- | --- |
| [`main.py`](./main.py) | API routes and error handling |
| [`database.py`](./database.py) | Engine, session, and database configuration |
| [`models.py`](./models.py) | SQLAlchemy `employees` table |
| [`schemas.py`](./schemas.py) | Pydantic input and output models |
| [`requirements.txt`](./requirements.txt) | Python dependencies |
| [`.env.example`](./.env.example) | Sample local database URL |

Records are stored in PostgreSQL and remain after restarting the API. For this small example, the table is created automatically if missing; an existing table is not migrated automatically.
