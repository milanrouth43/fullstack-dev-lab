"""Small CRUD demonstration using one temporary sample employee."""
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError

from models import Base, Employee, SessionLocal, engine

Base.metadata.create_all(bind=engine)

with SessionLocal() as session:
    try:
        # CREATE a sample record (if one doesn't already exist).
        employee = session.scalar(
            select(Employee).where(Employee.email == "alex.demo@example.com")
        )
        if employee is None:
            employee = Employee(name="Alex", email="alex.demo@example.com", department="IT")
            session.add(employee)
            session.commit()
            session.refresh(employee)
            print("Created:", employee.id)

        # READ the record by its ID.
        saved = session.get(Employee, employee.id)
        print("Read:", saved.name)

        # UPDATE one field.
        saved.department = "Engineering"
        session.commit()
        print("Updated department:", saved.department)

        # DELETE the sample record to keep the demo table clean.
        session.delete(saved)
        session.commit()
        print("Deleted sample record")
    except SQLAlchemyError:
        # A failed transaction must be rolled back before reusing the session.
        session.rollback()
        raise
