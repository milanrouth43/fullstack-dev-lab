"""Create the model's table in the configured PostgreSQL database."""
from models import Base, engine

# Creates the demo_employees table only if it is missing.
Base.metadata.create_all(bind=engine)
print("demo_employees table is ready")
