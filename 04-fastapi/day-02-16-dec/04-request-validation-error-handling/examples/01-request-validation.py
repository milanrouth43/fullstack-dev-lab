"""Demonstrate request field validation with Pydantic."""
from pydantic import BaseModel, EmailStr, Field, ValidationError

class EmployeeInput(BaseModel):
    name: str = Field(min_length=2)
    email: EmailStr
    department: str = Field(min_length=2)

# Good input is converted to a validated Python object.
valid = EmployeeInput(name="Alex", email="alex@example.com", department="IT")
print("Valid:", valid.model_dump())

# Invalid input raises a clear ValidationError.
try:
    EmployeeInput(name="A", email="not-an-email", department="")
except ValidationError as exc:
    for error in exc.errors():
        print("Invalid field:", error["loc"], "-", error["msg"])
