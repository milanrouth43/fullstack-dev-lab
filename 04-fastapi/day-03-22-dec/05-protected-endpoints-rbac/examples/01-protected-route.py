"""Verify a bearer token before returning data from a private endpoint."""
import os
import jwt
from jwt.exceptions import InvalidTokenError
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException
from fastapi.security import OAuth2PasswordBearer

load_dotenv()
secret = os.getenv("JWT_SECRET_KEY", "")
if len(secret) < 32 or secret.startswith("replace_"):
    raise RuntimeError("Configure JWT_SECRET_KEY")

app = FastAPI(title="Protected Endpoint")
scheme = OAuth2PasswordBearer(tokenUrl="/token")


def current_user_id(token: str = Depends(scheme)) -> int:
    try:
        data = jwt.decode(token, secret, algorithms=["HS256"], options={"require": ["sub", "exp"]})
        return int(data["sub"])
    except (InvalidTokenError, ValueError, TypeError, KeyError) as exc:
        raise HTTPException(status_code=401, detail="Invalid or expired token") from exc


@app.get("/profile")
def profile(user_id: int = Depends(current_user_id)):
    return {"authenticated_user_id": user_id}
