# Database Models and CRUD Operations — Questions and Answers

<details>
<summary>What is an ORM?</summary>

An Object-Relational Mapper represents database tables using Python classes.

</details>

<details>
<summary>What does mapped_column do?</summary>

It describes how a Python model attribute maps to a database column.

</details>

<details>
<summary>Why call create_all?</summary>

It creates tables that are missing, based on model definitions. It does not migrate existing tables.

</details>

<details>
<summary>What is CRUD?</summary>

Create, Read, Update, Delete — the four basic operations on records.

</details>

<details>
<summary>What does commit() do?</summary>

It confirms and saves the current transaction.

</details>

<details>
<summary>Why use rollback()?</summary>

It cancels pending changes after an operation fails, returning the session to a usable state.

</details>

<details>
<summary>Why use a unique constraint?</summary>

It ensures two rows cannot share the same email.

</details>
