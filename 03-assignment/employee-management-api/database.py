"""Database engine and one short-lived session per API request."""
import os

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

load_dotenv()
database_url = os.getenv("DATABASE_URL")
if not database_url:
    raise RuntimeError("Set DATABASE_URL in .env before starting the API.")

# The driver in DATABASE_URL is psycopg, used to connect to PostgreSQL.
engine = create_engine(database_url, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)

class Base(DeclarativeBase):
    pass

def get_db():
    # Each request receives a session; FastAPI closes it after the response.
    with SessionLocal() as session:
        yield session
