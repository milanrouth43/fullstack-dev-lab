# FastAPI

Python API examples organized by date. Each topic includes commented source code, a short README, and questions with answers.

## Topics

| Day | Topics |
| --- | --- |
| [Day 1 — 8 December](./day-01-08-dec/README.md) | FastAPI introduction, routing, Pydantic models, Swagger UI, error handling |

## Run locally (Windows PowerShell)

**Requirements:** Python 3.11 or newer.

From the repository root:

```powershell
cd 04-fastapi
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Run an example:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-01-08-dec/01-introduction-to-fastapi/examples/01-hello-fastapi.py
```

Open `http://127.0.0.1:8000/docs` for Swagger UI or `http://127.0.0.1:8000` for the API root. Use `Ctrl + C` to stop the server.

To run another example, replace the example file path in the last command. Only one FastAPI server is needed at a time. The API examples do not need Node.js, npm, a database, or Postman.

## Notes

- Each Python example creates its own `app` and runs independently.
- Request bodies are JSON. The interactive `/docs` page can send GET, POST, PUT and DELETE requests.
- Examples that store records in Python variables reset when the server restarts.
