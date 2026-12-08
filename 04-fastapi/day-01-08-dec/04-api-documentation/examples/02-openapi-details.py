from fastapi import FastAPI

# FastAPI uses this information in Swagger and OpenAPI.
app = FastAPI(
    title="Simple Employee Service",
    description="A small API for exploring automatic documentation.",
    version="1.0.0",
)


@app.get("/employees", tags=["Employees"])
def employees():
    return [{"id": 1, "name": "Alex"}]


# FastAPI automatically provides /docs, /redoc and /openapi.json.
