"""Simple API-key dependency; JWT is used for user login in later examples."""
import os
import secrets
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Header, HTTPException

load_dotenv()
app = FastAPI(title="API Key Demonstration")


def check_api_key(x_api_key: str | None = Header(default=None)):
    expected = os.getenv("DEMO_API_KEY", "")
    if not expected or expected.startswith("replace_"):
        raise HTTPException(status_code=503, detail="Configure DEMO_API_KEY first")
    if x_api_key is None or not secrets.compare_digest(x_api_key, expected):
        raise HTTPException(status_code=401, detail="Invalid API key")


@app.get("/public")
def public():
    return {"message": "Public endpoint"}


@app.get("/private", dependencies=[Depends(check_api_key)])
def private():
    return {"message": "Valid API key"}
