# Introduction to FastAPI

Create an application, define endpoints, and run a local API.

## Examples

| File | Description |
| --- | --- |
| [`01-hello-fastapi.py`](./examples/01-hello-fastapi.py) | Create an API endpoint that returns JSON. |
| [`02-health-check.py`](./examples/02-health-check.py) | Return a simple status message from an endpoint. |

## Run

From `04-fastapi` with dependencies installed:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-01-08-dec/01-introduction-to-fastapi/examples/01-hello-fastapi.py
```

Replace the filename with the other example to run it. Open `http://127.0.0.1:8000/docs` to try the endpoints.

## How it works

`FastAPI()` creates an application. Each `@app.get(...)` decorator connects a URL to the function below it. Returning a dictionary produces JSON.

See [Questions and Answers](./QUESTIONS.md).
