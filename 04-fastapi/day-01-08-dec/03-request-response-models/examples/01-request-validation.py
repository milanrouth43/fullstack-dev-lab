from fastapi import FastAPI, status
from pydantic import BaseModel, Field

app = FastAPI(title="Request Validation")


# Incoming JSON must contain these fields.
# Field adds basic rules; Pydantic checks them automatically.
class EmployeeInput(BaseModel):
    name: str = Field(min_length=2)
    age: int = Field(ge=18)
    department: str = Field(min_length=2)


@app.post("/employees", status_code=status.HTTP_201_CREATED)
def add_employee(employee: EmployeeInput):
    # Pydantic has already checked the request at this point.
    return {"message": "Valid employee data", "employee": employee}
