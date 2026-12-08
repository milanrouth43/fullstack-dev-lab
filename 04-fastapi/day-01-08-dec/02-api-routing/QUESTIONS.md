# API Routing — Questions and Answers

<details>
<summary>What is API routing?</summary>

Routing connects an HTTP method and URL path to a Python function.

</details>

<details>
<summary>What is a path parameter?</summary>

It is part of the URL path. In `/employees/1`, the value `1` is passed to `employee_id`.

</details>

<details>
<summary>What is a query parameter?</summary>

It is written after `?` in the URL, such as `?department=HR`. It is useful for optional filters.

</details>

<details>
<summary>Why declare `employee_id: int`?</summary>

FastAPI converts and validates the URL value as an integer. Invalid input produces a validation response.

</details>

<details>
<summary>What are GET, POST, PUT and DELETE used for?</summary>

GET reads records, POST creates them, PUT replaces a record, and DELETE removes it.

</details>

<details>
<summary>Why raise HTTPException for a missing employee?</summary>

It sends an appropriate HTTP error rather than returning a misleading successful response.

</details>

<details>
<summary>Does this example save changes permanently?</summary>

No. It uses an in-memory dictionary; restarting the server resets the data.

</details>
