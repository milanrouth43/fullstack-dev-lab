# Questions and Answers

<details>
<summary><strong>1. What does SQLAlchemy store?</strong></summary>

A User model maps to a database table with email, password hash and role.

</details>

<details>
<summary><strong>2. Why should email be unique?</strong></summary>

It prevents more than one account from using the same login email.

</details>

<details>
<summary><strong>3. What is saved instead of a password?</strong></summary>

An Argon2id hash.

</details>

<details>
<summary><strong>4. What is a database session?</strong></summary>

A short-lived unit of work used to read and write database rows.

</details>

<details>
<summary><strong>5. Does the public registration endpoint create admins?</strong></summary>

No. New accounts always have the user role.

</details>
