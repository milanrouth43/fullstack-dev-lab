"""Small in-memory OAuth2 login example; the real assignment uses PostgreSQL."""
import os
from datetime import datetime, timedelta, timezone
import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerificationError, InvalidHashError
from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jwt.exceptions import InvalidTokenError
from pydantic import BaseModel, Field

load_dotenv()
secret = os.getenv("JWT_SECRET_KEY", "")
if len(secret) < 32 or secret.startswith("replace_"):
    raise RuntimeError("Configure a random JWT_SECRET_KEY in .env")

app = FastAPI(title="OAuth2 Password Flow")
hasher = PasswordHasher()
oauth2 = OAuth2PasswordBearer(tokenUrl="/token")
users: dict[str, str] = {}  # Email -> password hash; resets on restart.

class SignUp(BaseModel):
    username: str = Field(min_length=3)
    password: str = Field(min_length=8)

@app.post("/register", status_code=201)
def register(data: SignUp):
    username = data.username.lower()
    if username in users:
        raise HTTPException(status_code=409, detail="Account exists")
    users[username] = hasher.hash(data.password)
    return {"username": username}

@app.post("/token")
def login(form: OAuth2PasswordRequestForm = Depends()):
    saved_hash = users.get(form.username.lower())
    valid = False
    if saved_hash:
        try:
            valid = hasher.verify(saved_hash, form.password)
        except (VerificationError, InvalidHashError):
            pass
    if not valid:
        raise HTTPException(status_code=401, detail="Invalid credentials", headers={"WWW-Authenticate": "Bearer"})
    token = jwt.encode({"sub": form.username.lower(), "exp": datetime.now(timezone.utc) + timedelta(minutes=30)}, secret, algorithm="HS256")
    return {"access_token": token, "token_type": "bearer"}

@app.get("/me")
def me(token: str = Depends(oauth2)):
    try:
        claims = jwt.decode(token, secret, algorithms=["HS256"], options={"require": ["sub", "exp"]})
    except InvalidTokenError as exc:
        raise HTTPException(status_code=401, detail="Invalid or expired token", headers={"WWW-Authenticate": "Bearer"}) from exc
    if claims["sub"] not in users:
        raise HTTPException(status_code=401, detail="Unknown user")
    return {"username": claims["sub"]}
