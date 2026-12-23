"""Authentication asks 'who are you?'; authorization asks 'what can you do?'"""

def can_edit_employee(is_signed_in: bool, role: str) -> bool:
    # Signing in alone does not give permission to edit employee records.
    return is_signed_in and role == "admin"

print("Guest can edit:", can_edit_employee(False, "user"))
print("User can edit:", can_edit_employee(True, "user"))
print("Admin can edit:", can_edit_employee(True, "admin"))
