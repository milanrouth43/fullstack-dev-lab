from fastapi import FastAPI, HTTPException

app = FastAPI(title="Path and Query Parameters")

# Small sample list; no database is needed.
employees = [
    {"id": 1, "name": "Alex", "department": "Engineering"},
    {"id": 2, "name": "Sam", "department": "HR"},
]


# Example: GET /employees/1
# employee_id is read from the URL path.
@app.get("/employees/{employee_id}")
def get_employee(employee_id: int):
    for employee in employees:
        if employee["id"] == employee_id:
            return employee
    raise HTTPException(status_code=404, detail="Employee not found")


# Example: GET /employees?department=HR
# department is optional because its default value is None.
@app.get("/employees")
def list_employees(department: str | None = None):
    if department is None:
        return employees
    return [item for item in employees if item["department"] == department]
