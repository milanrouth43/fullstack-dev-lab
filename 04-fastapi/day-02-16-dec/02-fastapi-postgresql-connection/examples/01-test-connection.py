"""Test a PostgreSQL connection: run from the 04-fastapi folder."""
import os

from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()
database_url = os.getenv("DATABASE_URL")
if not database_url:
    raise RuntimeError("Set DATABASE_URL in 04-fastapi/.env first.")

# Engine manages database connections; the SQL checks connectivity.
engine = create_engine(database_url)
with engine.connect() as connection:
    result = connection.execute(text("SELECT 1")).scalar_one()
    print("Database connection successful:", result)
