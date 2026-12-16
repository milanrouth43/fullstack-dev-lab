# Connecting FastAPI with PostgreSQL — Questions and Answers

<details>
<summary>What does SQLAlchemy do?</summary>

SQLAlchemy provides tools for executing SQL and mapping Python classes to relational tables.

</details>

<details>
<summary>What is a database engine?</summary>

It manages how the application connects to a database.

</details>

<details>
<summary>Why is a session used?</summary>

A session handles database operations and transaction state. Close it when finished.

</details>

<details>
<summary>What is a connection URL?</summary>

It contains the database driver, host, port, database name, and credentials.

</details>

<details>
<summary>Why keep DATABASE_URL in .env?</summary>

It avoids hardcoding local database credentials in source files. Never commit the real `.env` file.

</details>

<details>
<summary>What does SELECT 1 check?</summary>

It is a simple query used to confirm that the database accepts SQL statements.

</details>
