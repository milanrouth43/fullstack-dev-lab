"""Small FastAPI example demonstrating 404, 409, and 422 responses."""
from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel, EmailStr, Field

app = FastAPI(title="Employee Error Handling Example")

class EmployeeInput(BaseModel):
    name: str = Field(min_length=2)
    email: EmailStr

# Example data held in memory, only for this lesson.
employees = {1: {"id": 1, "name": "Alex", "email": "alex@example.com"}}

@app.get("/employees/{employee_id}")
def get_employee(employee_id: int):
    if employee_id not in employees:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employees[employee_id]

@app.post("/employees", status_code=status.HTTP_201_CREATED)
def create_employee(data: EmployeeInput):
    if any(item["email"] == data.email for item in employees.values()):
        raise HTTPException(status_code=409, detail="Email already exists")
    new_id = max(employees) + 1
    employees[new_id] = {"id": new_id, **data.model_dump()}
    return employees[new_id]
