# Custom Hooks — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts and behavior

<details>
<summary>What is a custom hook?</summary>

A function that starts with use and calls React hooks to share reusable logic.

</details>

<details>
<summary>Why must the name start with use?</summary>

The naming convention allows React tooling and developers to recognize hook functions.

</details>

<details>
<summary>Can a custom hook call useState and useEffect?</summary>

Yes. That is the main idea of the examples.

</details>

<details>
<summary>What does useFetch return?</summary>

data, loading, and error values for the request.

</details>

<details>
<summary>Why does useFetch use AbortController?</summary>

To cancel a pending request when the component unmounts or the URL changes.

</details>

<details>
<summary>Does useFetch require internet access?</summary>

Yes. This example reads a public sample API.

</details>

<details>
<summary>What is localStorage?</summary>

A browser feature for storing small key-value data that persists after refresh.

</details>

<details>
<summary>Why is JSON.stringify used in useLocalStorage?</summary>

localStorage stores strings. JSON.stringify converts the current value to a string.

</details>

<details>
<summary>Why is there a try/catch around JSON.parse?</summary>

Previously stored text may be invalid JSON. The hook falls back to its initial value.

</details>

<details>
<summary>Do two components calling the same custom hook automatically share state?</summary>

Not generally. Each hook call has its own React state unless the hook uses an external shared store or context.

</details>

## Example walkthroughs

<details>
<summary>How does 01-use-fetch.jsx work?</summary>

useFetch manages data, loading, and error states. The component only displays the result.

Source: [01-use-fetch.jsx](./examples/01-use-fetch.jsx)

</details>

<details>
<summary>How does 02-use-local-storage.jsx work?</summary>

useLocalStorage reads the saved name initially and writes changes when the value changes.

Source: [02-use-local-storage.jsx](./examples/02-use-local-storage.jsx)

</details>
