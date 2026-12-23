"""OAuth2PasswordBearer lets Swagger send a signed JWT as a bearer token."""
import os

import jwt
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException
from fastapi.security import OAuth2PasswordBearer
from jwt.exceptions import InvalidTokenError

load_dotenv()
secret = os.getenv("JWT_SECRET_KEY", "")
if len(secret) < 32 or secret.startswith("replace_"):
    raise RuntimeError("Configure JWT_SECRET_KEY")

app = FastAPI(title="OAuth2 Scheme Demo")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/token")

# A token must be verified, not just present in the Authorization header.
@app.get("/token-preview")
def preview(token: str = Depends(oauth2_scheme)):
    try:
        data = jwt.decode(token, secret, algorithms=["HS256"], options={"require": ["sub", "exp"]})
    except InvalidTokenError as exc:
        raise HTTPException(status_code=401, detail="Invalid or expired token") from exc
    return {"verified_subject": data["sub"]}
