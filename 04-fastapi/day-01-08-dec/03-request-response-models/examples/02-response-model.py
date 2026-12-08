from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Response Models")


class EmployeePublic(BaseModel):
    id: int
    name: str
    department: str


# response_model limits the fields returned to the client.
@app.get("/employees/1", response_model=EmployeePublic)
def get_employee():
    # The internal note is not included in the response.
    return {
        "id": 1,
        "name": "Alex",
        "department": "Engineering",
        "internal_note": "For internal use",
    }
