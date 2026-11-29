# Event Handling — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is an event handler?</summary>

A function called in response to a user or browser event.

</details>

<details>
<summary>Why write <code>onClick={handleClick}</code> instead of <code>onClick={handleClick()}</code>?</summary>

The first passes a function; the second calls it immediately while rendering.

</details>

<details>
<summary>How do you pass an argument to an event handler?</summary>

Wrap the call in a function, for example `onClick={() => removeItem(id)}`.

</details>

<details>
<summary>What is <code>event.target.value</code>?</summary>

The current value of the input element that dispatched the event.

</details>

## Code and behavior

<details>
<summary>What does <code>onChange</code> do in the second example?</summary>

It calls `handleChange`, which updates the `message` state.

</details>

<details>
<summary>What is the purpose of <code>event.preventDefault()</code>?</summary>

It stops the browser’s default action, such as navigating/reloading on a standard form submission.

</details>

<details>
<summary>Can an event handler update state?</summary>

Yes. It can call a state setter, causing the UI to render the new value.

</details>

<details>
<summary>Can the same handler be used by multiple buttons?</summary>

Yes. You can reuse it directly or wrap it to pass different arguments.

</details>

<details>
<summary>Walk through <code>01-button-click.jsx</code> from start to finish.</summary>

`onClick` receives the function reference. The function runs only when the user clicks. The browser shows a message.

</details>

<details>
<summary>Walk through <code>02-event-object.jsx</code> from start to finish.</summary>

`onChange` calls the handler as the input changes. `event.target.value` contains the input’s current text. The setter updates the message shown below the field.

</details>
