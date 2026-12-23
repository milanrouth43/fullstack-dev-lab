"""Create a short-lived signed JWT with a numeric user ID."""
import os
from datetime import datetime, timedelta, timezone
from dotenv import load_dotenv
import jwt

load_dotenv()
secret = os.getenv("JWT_SECRET_KEY", "")
if len(secret) < 32 or secret.startswith("replace_"):
    raise RuntimeError("Configure a random JWT_SECRET_KEY in .env")

payload = {
    "sub": "1",  # Subject: user ID (not a password).
    "exp": datetime.now(timezone.utc) + timedelta(minutes=30),
}
token = jwt.encode(payload, secret, algorithm="HS256")
print("Example token:", token)
