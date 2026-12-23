# Questions and Answers

<details>
<summary><strong>1. What does JWT stand for?</strong></summary>

JSON Web Token.

</details>

<details>
<summary><strong>2. Is a JWT encrypted?</strong></summary>

No. Normal JWT payloads are readable, so do not place passwords or secrets inside.

</details>

<details>
<summary><strong>3. What does exp mean?</strong></summary>

The expiration time after which a token must be rejected.

</details>

<details>
<summary><strong>4. Why pass algorithms=["HS256"] to decode?</strong></summary>

To allow only the expected signature algorithm.

</details>

<details>
<summary><strong>5. What is sub?</strong></summary>

The subject; these examples use the user ID.

</details>
