# Questions and Answers

<details>
<summary><strong>1. Why hash passwords?</strong></summary>

A database stores an irreversible verifier rather than a plaintext password.

</details>

<details>
<summary><strong>2. Why does hashing the same password produce different strings?</strong></summary>

Each hash uses a random salt.

</details>

<details>
<summary><strong>3. Can hashes be decrypted?</strong></summary>

No. Login checks the entered password against the hash.

</details>

<details>
<summary><strong>4. Why use Argon2id?</strong></summary>

It is a password-hashing algorithm designed to make password guessing expensive.

</details>
