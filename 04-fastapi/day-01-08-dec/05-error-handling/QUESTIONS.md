# Error Handling — Questions and Answers

<details>
<summary>Why are HTTP status codes important?</summary>

They tell clients whether an operation succeeded and, if not, what kind of problem occurred.

</details>

<details>
<summary>When should 404 be returned?</summary>

When the requested employee or other resource does not exist.

</details>

<details>
<summary>What does `raise HTTPException(...)` do?</summary>

It stops normal endpoint execution and returns a structured HTTP error response.

</details>

<details>
<summary>What is the difference between 400 and 422?</summary>

400 commonly indicates a general bad request; FastAPI typically uses 422 when declared request data fails validation.

</details>

<details>
<summary>What does 201 mean?</summary>

A new resource was created successfully.

</details>

<details>
<summary>What does an exception handler do?</summary>

It turns a particular exception into a consistent HTTP response.

</details>

<details>
<summary>Why return a clear error message?</summary>

It makes it easier for a client application to handle and explain a failure.

</details>
