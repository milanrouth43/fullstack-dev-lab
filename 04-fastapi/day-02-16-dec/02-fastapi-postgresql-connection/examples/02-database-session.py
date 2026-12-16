"""Use a short-lived SQLAlchemy session for one database query."""
import os

from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker

load_dotenv()
database_url = os.getenv("DATABASE_URL")
if not database_url:
    raise RuntimeError("Set DATABASE_URL in 04-fastapi/.env first.")

engine = create_engine(database_url)
SessionLocal = sessionmaker(bind=engine)

# The with statement closes the session after the query.
with SessionLocal() as session:
    database_name = session.execute(text("SELECT current_database()"))
    print("Connected database:", database_name.scalar_one())
