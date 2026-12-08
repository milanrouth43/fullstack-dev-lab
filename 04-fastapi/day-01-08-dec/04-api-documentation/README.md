# API Documentation

Explore automatically generated Swagger UI and OpenAPI documentation.

## Examples

| File | Description |
| --- | --- |
| [`01-swagger-tags.py`](./examples/01-swagger-tags.py) | Group endpoints and add descriptions to API docs. |
| [`02-openapi-details.py`](./examples/02-openapi-details.py) | Add API metadata and inspect the OpenAPI schema. |

## Run

From `04-fastapi` with dependencies installed:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-01-08-dec/04-api-documentation/examples/01-swagger-tags.py
```

Replace the filename with the other example to run it. Open `http://127.0.0.1:8000/docs` to try the endpoints.

## How it works

FastAPI generates Swagger UI at `/docs` and an OpenAPI specification at `/openapi.json`. Tags and descriptions make endpoints easier to browse.

See [Questions and Answers](./QUESTIONS.md).
