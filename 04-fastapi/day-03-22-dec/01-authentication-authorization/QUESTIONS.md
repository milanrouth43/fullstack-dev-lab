# Questions and Answers

<details>
<summary><strong>1. What is authentication?</strong></summary>

Verifying who is making a request, such as by signing in.

</details>

<details>
<summary><strong>2. What is authorization?</strong></summary>

Checking whether a signed-in account may perform a specific action.

</details>

<details>
<summary><strong>3. Does logging in make someone an admin?</strong></summary>

No. Authorization should use a role or permission stored on the server.

</details>

<details>
<summary><strong>4. Why use dependencies?</strong></summary>

FastAPI dependencies run shared checks before a protected route executes.

</details>

<details>
<summary><strong>5. Is an API key the same as user login?</strong></summary>

No. An API key usually identifies a client; JWT login is shown in later topics.

</details>
