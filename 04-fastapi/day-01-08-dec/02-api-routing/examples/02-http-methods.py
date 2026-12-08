from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel

app = FastAPI(title="HTTP Methods Example")


# Pydantic describes the JSON sent in POST and PUT requests.
class EmployeeInput(BaseModel):
    name: str
    department: str


# This data exists only while the server is running.
employees = {1: {"id": 1, "name": "Alex", "department": "Engineering"}}


# GET reads the records.
@app.get("/employees")
def list_employees():
    return list(employees.values())


# POST creates a new record and returns status 201.
@app.post("/employees", status_code=status.HTTP_201_CREATED)
def add_employee(data: EmployeeInput):
    new_id = max(employees, default=0) + 1
    employees[new_id] = {"id": new_id, **data.model_dump()}
    return employees[new_id]


# PUT replaces an existing record.
@app.put("/employees/{employee_id}")
def update_employee(employee_id: int, data: EmployeeInput):
    if employee_id not in employees:
        raise HTTPException(status_code=404, detail="Employee not found")
    employees[employee_id] = {"id": employee_id, **data.model_dump()}
    return employees[employee_id]


# DELETE removes a record and returns status 204 (no content).
@app.delete("/employees/{employee_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_employee(employee_id: int):
    if employee_id not in employees:
        raise HTTPException(status_code=404, detail="Employee not found")
    del employees[employee_id]
