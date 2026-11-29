# Service Layer and Environment Variables — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>Why create a services.js file?</summary>

To keep network request code separate from the JSX UI.

</details>

<details>
<summary>What does an environment variable do here?</summary>

It provides the API base URL without repeating it in multiple files.

</details>

<details>
<summary>What is VITE_API_BASE_URL?</summary>

A Vite environment variable available in browser-side code.

</details>

<details>
<summary>Should a secret API key go in a VITE_ variable?</summary>

No. Values exposed to frontend code are visible to users.

</details>

<details>
<summary>Where should a new service function go?</summary>

In the service file, then import it into the component that needs it.

</details>

## Code and behavior

<details>
<summary>What happens in 01-service-get.jsx?</summary>

services.js contains fetch; the JSX file focuses on displaying data.

Source: [01-service-get.jsx](./examples/01-service-get.jsx)

</details>

<details>
<summary>What happens in 02-service-post.jsx?</summary>

The button handler calls createPost in services.js.

Source: [02-service-post.jsx](./examples/02-service-post.jsx)

</details>
