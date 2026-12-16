# Request Validation and Error Handling — Questions and Answers

<details>
<summary>What is Pydantic?</summary>

A Python validation library used by FastAPI to check request data.

</details>

<details>
<summary>What does Field(min_length=2) do?</summary>

It rejects text that is shorter than two characters.

</details>

<details>
<summary>Why use EmailStr?</summary>

It validates that an email field has an acceptable email address format.

</details>

<details>
<summary>When is 404 returned?</summary>

When a requested resource cannot be found.

</details>

<details>
<summary>When is 409 returned?</summary>

When a request conflicts with existing data, such as a duplicate email.

</details>

<details>
<summary>What does 422 mean in FastAPI?</summary>

FastAPI returns 422 when request data does not satisfy validation requirements.

</details>

<details>
<summary>Why handle database errors separately?</summary>

A database failure is different from a user entering invalid data. The API should not expose passwords or internal error details.

</details>
