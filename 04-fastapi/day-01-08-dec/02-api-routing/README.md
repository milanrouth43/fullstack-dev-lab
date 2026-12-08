# API Routing

Work with HTTP methods, path parameters, and query parameters.

## Examples

| File | Description |
| --- | --- |
| [`01-path-query-parameters.py`](./examples/01-path-query-parameters.py) | Read values from a URL and filter employee data. |
| [`02-http-methods.py`](./examples/02-http-methods.py) | See GET, POST, PUT, and DELETE in a short example. |

## Run

From `04-fastapi` with dependencies installed:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-01-08-dec/02-api-routing/examples/01-path-query-parameters.py
```

Replace the filename with the other example to run it. Open `http://127.0.0.1:8000/docs` to try the endpoints.

## How it works

The route defines the HTTP method and URL. FastAPI reads typed path parameters, optional query values, and request JSON for POST or PUT.

See [Questions and Answers](./QUESTIONS.md).
