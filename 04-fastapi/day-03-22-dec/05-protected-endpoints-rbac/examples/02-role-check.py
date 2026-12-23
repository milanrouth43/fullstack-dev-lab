"""Use a server-stored role for employee write permissions."""
from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="Role Check Example")

class Account(BaseModel):
    id: int
    role: str

# This is only a small demonstration of role checks; it is not a login API.
# The assignment uses signed JWTs and database user roles.
def demo_authenticated_user() -> Account:
    return Account(id=1, role="user")


def require_admin(account: Account = Depends(demo_authenticated_user)) -> Account:
    if account.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return account


@app.get("/employees")
def read_employees(account: Account = Depends(demo_authenticated_user)):
    return {"items": ["Alex", "Sam"], "user_id": account.id}


@app.post("/employees")
def add_employee(account: Account = Depends(require_admin)):
    return {"message": "Employee created"}
