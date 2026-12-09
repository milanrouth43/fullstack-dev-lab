# Employee Management API

A simple FastAPI application with employee CRUD endpoints, request validation, HTTP status codes, and Swagger documentation. Data is stored in memory; no database is required.

## Setup (Windows PowerShell)

From the repository root:

```powershell
cd 03-assignment/employee-management-api
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m fastapi dev main.py
```

Open `http://127.0.0.1:8000/docs`. Expand an endpoint, select **Try it out**, enter values, and select **Execute**.

## Endpoints

| Method | Path | Purpose | Success status |
| --- | --- | --- | --- |
| GET | `/employees` | List all employees | 200 |
| GET | `/employees/{employee_id}` | Get an employee by ID | 200 |
| POST | `/employees` | Add an employee | 201 |
| PUT | `/employees/{employee_id}` | Update an employee | 200 |
| DELETE | `/employees/{employee_id}` | Delete an employee | 204 |

## Example request body

Use this JSON for POST and PUT:

```json
{
  "name": "Jordan",
  "email": "jordan@example.com",
  "department": "Engineering"
}
```

`name` and `department` require at least two characters. `email` must have a valid format. Invalid input returns 422. An unknown employee ID returns 404.

## How it works

- [`main.py`](./main.py) defines the FastAPI application, Pydantic models, sample data, and five CRUD endpoints.
- FastAPI validates request JSON before running the endpoint function.
- The returned employee model defines the response structure.
- `/docs` provides interactive Swagger UI, and `/openapi.json` exposes the API schema.
- Changes are **temporary** and disappear when the server restarts.
