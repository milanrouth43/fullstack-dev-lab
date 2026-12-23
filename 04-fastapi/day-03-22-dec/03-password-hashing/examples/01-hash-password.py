"""Store a one-way Argon2id hash, never the original password."""
from getpass import getpass
from argon2 import PasswordHasher

password = getpass("Enter a sample password: ")
if len(password) < 8:
    raise SystemExit("Use at least 8 characters")

hasher = PasswordHasher()
password_hash = hasher.hash(password)
print("Argon2id hash:", password_hash)
print("Only the hash should be stored in a database.")
