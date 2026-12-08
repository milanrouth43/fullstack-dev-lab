from fastapi import FastAPI

app = FastAPI(title="Employee API Documentation")


# Tags group related endpoints in Swagger UI.
@app.get("/", tags=["General"], summary="Welcome")
def home():
    return {"message": "Open /docs to explore this API"}


@app.get("/employees", tags=["Employees"], summary="List employees")
def list_employees():
    """Return a small sample list of employees."""
    return [{"id": 1, "name": "Alex"}, {"id": 2, "name": "Sam"}]
