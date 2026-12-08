# Error Handling

Return useful HTTP status codes and custom error responses.

## Examples

| File | Description |
| --- | --- |
| [`01-http-exception.py`](./examples/01-http-exception.py) | Return 404 when an employee does not exist. |
| [`02-custom-errors.py`](./examples/02-custom-errors.py) | Use a custom exception handler to format errors. |

## Run

From `04-fastapi` with dependencies installed:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-01-08-dec/05-error-handling/examples/01-http-exception.py
```

Replace the filename with the other example to run it. Open `http://127.0.0.1:8000/docs` to try the endpoints.

## How it works

A missing resource raises an HTTP error. A custom exception handler can return a consistent JSON error shape.

See [Questions and Answers](./QUESTIONS.md).
