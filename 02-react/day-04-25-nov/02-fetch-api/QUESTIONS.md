# Fetch API — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>Does fetch come from React?</summary>

No. fetch is a browser API; it can be used in plain JavaScript too.

</details>

<details>
<summary>Why is fetch asynchronous?</summary>

The network request may take time, so code must wait for its response.

</details>

<details>
<summary>What does response.json() do?</summary>

It reads the response body and parses the JSON.

</details>

<details>
<summary>Does fetch reject automatically for status 404?</summary>

No. Check response.ok and throw an error yourself if the status is not successful.

</details>

<details>
<summary>Why use useEffect here?</summary>

To start the request after the component is mounted rather than on every render.

</details>

## Code and behavior

<details>
<summary>What happens in 01-fetch-users.jsx?</summary>

useEffect starts the request; useState stores the users, loading status and errors.

Source: [01-fetch-users.jsx](./examples/01-fetch-users.jsx)

</details>

<details>
<summary>What happens in 02-fetch-post.jsx?</summary>

fetch requests a single record and the component displays its title and body.

Source: [02-fetch-post.jsx](./examples/02-fetch-post.jsx)

</details>
