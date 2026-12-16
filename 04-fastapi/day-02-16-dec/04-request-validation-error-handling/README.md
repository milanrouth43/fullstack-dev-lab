# Request Validation and Error Handling

Validate API input and return meaningful HTTP errors.

## Examples

| File | Description |
| --- | --- |
| [`01-request-validation.py`](./examples/01-request-validation.py) | Validate employee input with Pydantic. |
| [`02-api-error-handling.py`](./examples/02-api-error-handling.py) | Return 404 and 409 errors from FastAPI routes. |

## Run

The validation script is run directly from `04-fastapi`:

```powershell
.\.venv\Scripts\python.exe day-02-16-dec/04-request-validation-error-handling/examples/01-request-validation.py
```

Run the API example with FastAPI:

```powershell
.\.venv\Scripts\python.exe -m fastapi dev day-02-16-dec/04-request-validation-error-handling/examples/02-api-error-handling.py
```

Open `http://127.0.0.1:8000/docs`. These examples do not require a database connection.

## How it works

Pydantic rejects incomplete or invalid fields. `HTTPException` supplies a status code and error message. The API returns 404 when a record is missing and 409 when an email is already present.

See [Questions and Answers](./QUESTIONS.md).
