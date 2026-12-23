"""Verify a password against its stored hash without decrypting it."""
from getpass import getpass
from argon2 import PasswordHasher
from argon2.exceptions import VerificationError, InvalidHashError

hasher = PasswordHasher()
original = getpass("Create sample password: ")
if len(original) < 8:
    raise SystemExit("Use at least 8 characters")
saved_hash = hasher.hash(original)
entered = getpass("Enter password to sign in: ")
try:
    print("Correct password:", hasher.verify(saved_hash, entered))
except (VerificationError, InvalidHashError):
    print("Correct password: False")
