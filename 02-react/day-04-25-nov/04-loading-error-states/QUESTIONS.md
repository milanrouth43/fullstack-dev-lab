# Loading and Error States — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>Why display a loading message?</summary>

So people know the application is waiting instead of appearing broken.

</details>

<details>
<summary>What is an error state?</summary>

A state value that tells the UI a request failed.

</details>

<details>
<summary>What does try/catch do?</summary>

It catches errors thrown in the try block.

</details>

<details>
<summary>What should Retry do?</summary>

Start the request again and reset the previous error.

</details>

<details>
<summary>Why clear a timer in useEffect?</summary>

To avoid leaving an unnecessary timer running after the component unmounts.

</details>

## Code and behavior

<details>
<summary>What happens in 01-loading-state.jsx?</summary>

useEffect starts a timer and clears it on cleanup.

Source: [01-loading-state.jsx](./examples/01-loading-state.jsx)

</details>

<details>
<summary>What happens in 02-fetch-error.jsx?</summary>

The request checks response.ok and catch saves an error message.

Source: [02-fetch-error.jsx](./examples/02-fetch-error.jsx)

</details>
