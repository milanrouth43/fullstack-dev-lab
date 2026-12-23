"""SQLAlchemy table mapping for employee records."""
from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column

from database import Base

class Employee(Base):
    __tablename__ = "employees"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(60), nullable=False)
    email: Mapped[str] = mapped_column(String(120), unique=True, nullable=False)
    department: Mapped[str] = mapped_column(String(40), nullable=False)
