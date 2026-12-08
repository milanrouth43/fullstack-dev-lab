from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

app = FastAPI(title="Custom Error Response")


# This custom exception describes an expected application error.
class EmployeeNotFound(Exception):
    pass


# The handler decides how to format that error as JSON.
@app.exception_handler(EmployeeNotFound)
def employee_not_found_handler(request: Request, exc: EmployeeNotFound):
    return JSONResponse(
        status_code=404,
        content={"error": "NOT_FOUND", "message": "Employee not found"},
    )


@app.get("/employees/{employee_id}")
def get_employee(employee_id: int):
    if employee_id != 1:
        raise EmployeeNotFound()
    return {"id": 1, "name": "Alex"}
