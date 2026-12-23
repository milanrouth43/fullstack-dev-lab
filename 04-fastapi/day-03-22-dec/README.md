# Day 3 — 22 December

FastAPI authentication and authorization, JWT tokens, password hashing, OAuth2 password flow, protected endpoints, role checks, and PostgreSQL user accounts.

## Topics

| Topic | Focus |
| --- | --- |
| [Authentication and Authorization](./01-authentication-authorization/README.md) | Identity vs permission checks |
| [JWT Authentication](./02-jwt-authentication/README.md) | Signed tokens, validation and expiry |
| [Password Hashing](./03-password-hashing/README.md) | Argon2id password storage |
| [OAuth2 Password Flow](./04-oauth2-password-flow/README.md) | Login form and bearer tokens |
| [Protected Endpoints and RBAC](./05-protected-endpoints-rbac/README.md) | Authentication dependencies and role permissions |
| [PostgreSQL User Authentication](./06-postgresql-user-authentication/README.md) | User table, persistent registration and login |

Install packages from [`04-fastapi/requirements.txt`](../requirements.txt). Examples using JWT need `JWT_SECRET_KEY` configured in `04-fastapi/.env`; database examples additionally require PostgreSQL and `DATABASE_URL`.
