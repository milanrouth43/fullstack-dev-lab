# Request and Response Models

Validate incoming data and control returned JSON using Pydantic.

## Examples

| File | Description |
| --- | --- |
| [`01-request-validation.py`](./examples/01-request-validation.py) | Reject invalid employee details automatically. |
| [`02-response-model.py`](./examples/02-response-model.py) | Return only the public fields declared by a model. |

## Run

From `04-fastapi` with dependencies installed:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-01-08-dec/03-request-response-models/examples/01-request-validation.py
```

Replace the filename with the other example to run it. Open `http://127.0.0.1:8000/docs` to try the endpoints.

## How it works

Pydantic checks the request fields before the function runs. A declared `response_model` controls which fields appear in the result.

See [Questions and Answers](./QUESTIONS.md).
