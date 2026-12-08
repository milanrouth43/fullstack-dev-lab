from fastapi import FastAPI, HTTPException

app = FastAPI(title="HTTP Exception Example")

employees = {1: {"id": 1, "name": "Alex"}}


@app.get("/employees/{employee_id}")
def get_employee(employee_id: int):
    employee = employees.get(employee_id)

    # 404 means the requested resource does not exist.
    if employee is None:
        raise HTTPException(status_code=404, detail="Employee not found")

    return employee
