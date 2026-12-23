"""Verify a JWT signature and its expiration, rejecting altered tokens."""
import os
from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv
import jwt
from jwt.exceptions import InvalidTokenError

load_dotenv()
secret = os.getenv("JWT_SECRET_KEY", "")
if len(secret) < 32 or secret.startswith("replace_"):
    raise RuntimeError("Configure JWT_SECRET_KEY in .env")

token = jwt.encode({"sub": "1", "exp": datetime.now(timezone.utc) + timedelta(minutes=5)}, secret, algorithm="HS256")
try:
    decoded = jwt.decode(token, secret, algorithms=["HS256"], options={"require": ["sub", "exp"]})
    print("Verified user ID:", decoded["sub"])
except InvalidTokenError:
    print("Token is invalid or expired")
