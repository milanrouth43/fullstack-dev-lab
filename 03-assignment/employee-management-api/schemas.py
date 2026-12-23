"""Pydantic request/response schemas for validation."""
from pydantic import BaseModel, ConfigDict, EmailStr, Field

class EmployeeInput(BaseModel):
    name: str = Field(min_length=2, max_length=60)
    email: EmailStr
    department: str = Field(min_length=2, max_length=40)

class EmployeeOutput(EmployeeInput):
    id: int
    model_config = ConfigDict(from_attributes=True)
