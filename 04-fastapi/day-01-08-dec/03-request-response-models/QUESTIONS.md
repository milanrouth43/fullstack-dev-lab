# Request and Response Models — Questions and Answers

<details>
<summary>What is a Pydantic model?</summary>

A class that defines the fields and types expected in data, using `BaseModel`.

</details>

<details>
<summary>How does request validation work?</summary>

FastAPI validates the incoming JSON against the Pydantic model before calling the endpoint function.

</details>

<details>
<summary>What does `Field(min_length=2)` mean?</summary>

A string field must have at least two characters.

</details>

<details>
<summary>What does `Field(ge=18)` mean?</summary>

The numeric field must be greater than or equal to 18.

</details>

<details>
<summary>What happens when the request is invalid?</summary>

FastAPI returns status 422 with information about invalid or missing fields.

</details>

<details>
<summary>Why use `response_model`?</summary>

It validates and shapes the response, including removing fields not declared in the public response model.

</details>

<details>
<summary>What is the difference between request and response models?</summary>

The request model describes incoming data; the response model describes outgoing data.

</details>
