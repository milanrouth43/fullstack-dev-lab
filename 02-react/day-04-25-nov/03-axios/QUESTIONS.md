# Axios — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is Axios?</summary>

A JavaScript library for sending HTTP requests.

</details>

<details>
<summary>Is Axios built into the browser?</summary>

No. It is installed as a project dependency.

</details>

<details>
<summary>How is Axios different from fetch?</summary>

Axios parses JSON responses for you and exposes them in response.data.

</details>

<details>
<summary>How do you make a POST request?</summary>

Use axios.post(url, data) and await the result.

</details>

<details>
<summary>Will the example API permanently save the new post?</summary>

No. JSONPlaceholder simulates writes; they are not persisted.

</details>

## Code and behavior

<details>
<summary>What happens in 01-axios-get.jsx?</summary>

axios.get resolves with a response object; response.data is stored in state.

Source: [01-axios-get.jsx](./examples/01-axios-get.jsx)

</details>

<details>
<summary>What happens in 02-axios-post.jsx?</summary>

The click handler calls axios.post and shows the returned ID.

Source: [02-axios-post.jsx](./examples/02-axios-post.jsx)

</details>
