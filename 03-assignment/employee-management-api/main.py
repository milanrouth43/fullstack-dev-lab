"""FastAPI CRUD routes backed by a PostgreSQL database."""
from fastapi import Depends, FastAPI, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session

from database import Base, engine, get_db
from models import Employee
from schemas import EmployeeInput, EmployeeOutput

app = FastAPI(title="Employee Management API", version="2.0.0")

# For this small learning project, create missing tables on startup.
# SQLAlchemy create_all does not modify an existing table's structure.
Base.metadata.create_all(bind=engine)


def employee_or_404(db: Session, employee_id: int) -> Employee:
    """Look up one employee, or return a clear HTTP error."""
    try:
        employee = db.get(Employee, employee_id)
    except SQLAlchemyError as exc:
        raise HTTPException(status_code=500, detail="Database error") from exc
    if employee is None:
        raise HTTPException(status_code=404, detail="Employee not found")
    return employee


@app.get("/employees", response_model=list[EmployeeOutput], tags=["Employees"])
def get_employees(db: Session = Depends(get_db)):
    try:
        return db.scalars(select(Employee).order_by(Employee.id)).all()
    except SQLAlchemyError as exc:
        raise HTTPException(status_code=500, detail="Database error") from exc


@app.get("/employees/{employee_id}", response_model=EmployeeOutput, tags=["Employees"])
def get_employee(employee_id: int, db: Session = Depends(get_db)):
    return employee_or_404(db, employee_id)


@app.post("/employees", response_model=EmployeeOutput, status_code=201, tags=["Employees"])
def add_employee(data: EmployeeInput, db: Session = Depends(get_db)):
    employee = Employee(**data.model_dump())
    db.add(employee)
    try:
        db.commit()  # Save the new record in PostgreSQL.
        db.refresh(employee)  # Read its database-generated ID.
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status_code=409, detail="Employee email already exists") from exc
    except SQLAlchemyError as exc:
        db.rollback()
        raise HTTPException(status_code=500, detail="Database error") from exc
    return employee


@app.put("/employees/{employee_id}", response_model=EmployeeOutput, tags=["Employees"])
def update_employee(employee_id: int, data: EmployeeInput, db: Session = Depends(get_db)):
    employee = employee_or_404(db, employee_id)
    employee.name = data.name
    employee.email = data.email
    employee.department = data.department
    try:
        db.commit()
        db.refresh(employee)
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status_code=409, detail="Employee email already exists") from exc
    except SQLAlchemyError as exc:
        db.rollback()
        raise HTTPException(status_code=500, detail="Database error") from exc
    return employee


@app.delete("/employees/{employee_id}", status_code=status.HTTP_204_NO_CONTENT, tags=["Employees"])
def delete_employee(employee_id: int, db: Session = Depends(get_db)):
    employee = employee_or_404(db, employee_id)
    db.delete(employee)
    try:
        db.commit()
    except SQLAlchemyError as exc:
        db.rollback()
        raise HTTPException(status_code=500, detail="Database error") from exc
