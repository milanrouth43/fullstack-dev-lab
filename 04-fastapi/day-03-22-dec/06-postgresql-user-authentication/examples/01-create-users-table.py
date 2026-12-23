"""Create the demo_auth_users table without touching the assignment's users table."""
from models import Base, engine, DemoUser

Base.metadata.create_all(bind=engine)
print("demo_auth_users table is ready")
