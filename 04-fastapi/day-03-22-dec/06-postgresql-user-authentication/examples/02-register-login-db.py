"""Register and sign in PostgreSQL users with hashed passwords and JWTs."""
import os
from datetime import datetime, timedelta, timezone
import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerificationError, InvalidHashError
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from models import Base, engine, SessionLocal, DemoUser

load_dotenv()
secret = os.getenv("JWT_SECRET_KEY", "")
if len(secret) < 32 or secret.startswith("replace_"):
    raise RuntimeError("Configure JWT_SECRET_KEY")

app = FastAPI(title="PostgreSQL User Login")
hasher = PasswordHasher()
Base.metadata.create_all(bind=engine)

def get_db():
    with SessionLocal() as session:
        yield session

class RegisterInput(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)

@app.post("/register", status_code=201)
def register(data: RegisterInput, db: Session = Depends(get_db)):
    user = DemoUser(email=str(data.email).lower(), password_hash=hasher.hash(data.password), role="user")
    db.add(user)
    try:
        db.commit()
        db.refresh(user)
    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(status_code=409, detail="Email already registered") from exc
    return {"id": user.id, "email": user.email, "role": user.role}

@app.post("/token")
def token(form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.scalar(select(DemoUser).where(DemoUser.email == form.username.lower()))
    valid = False
    if user is not None:
        try:
            valid = hasher.verify(user.password_hash, form.password)
        except (VerificationError, InvalidHashError):
            pass
    if not valid:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    signed = jwt.encode({"sub": str(user.id), "exp": datetime.now(timezone.utc) + timedelta(minutes=30)}, secret, algorithm="HS256")
    return {"access_token": signed, "token_type": "bearer"}
