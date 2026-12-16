"""Shared SQLAlchemy model for the Day 2 CRUD demonstrations."""
import os

from dotenv import load_dotenv
from sqlalchemy import String, create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, sessionmaker

load_dotenv()
database_url = os.getenv("DATABASE_URL")
if not database_url:
    raise RuntimeError("Set DATABASE_URL in 04-fastapi/.env first.")

engine = create_engine(database_url)
SessionLocal = sessionmaker(bind=engine)

class Base(DeclarativeBase):
    pass

class Employee(Base):
    __tablename__ = "demo_employees"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(60))
    email: Mapped[str] = mapped_column(String(120), unique=True)
    department: Mapped[str] = mapped_column(String(40))
