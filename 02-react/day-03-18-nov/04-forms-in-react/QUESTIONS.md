# Forms in React — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is a controlled input?</summary>

An input whose value is supplied by state and updated through an event handler.

</details>

<details>
<summary>Why call <code>preventDefault</code> in a React form?</summary>

To handle submission in JavaScript without the browser’s default navigation/reload.

</details>

<details>
<summary>Why call <code>.trim()</code> during validation?</summary>

To avoid treating whitespace-only values as valid input.

</details>

<details>
<summary>How does the registration example update one field of an object?</summary>

It copies the existing object with spread syntax and replaces only `[name]`.

</details>

## Code and behavior

<details>
<summary>Why display field-specific errors?</summary>

It helps users identify which values need correction.

</details>

<details>
<summary>What does <code>noValidate</code> do?</summary>

It disables the browser’s built-in validation UI so the example can demonstrate custom React validation.

</details>

<details>
<summary>Why does a checkbox use <code>checked</code> instead of <code>value</code>?</summary>

A checkbox is controlled by its boolean checked state.

</details>

<details>
<summary>Is an email regular expression enough to verify a real email address?</summary>

No. It only checks a basic format; a real system may require confirmation or server validation.

</details>

<details>
<summary>Does the registration example persist data?</summary>

No. It validates locally and displays confirmation; it does not contact a backend.

</details>

<details>
<summary>Walk through <code>01-name-form.jsx</code> from start to finish.</summary>

Typing updates name state. Submit prevents the page from reloading. The trimmed submitted name appears below the form.

</details>

<details>
<summary>Walk through <code>02-registration-form.jsx</code> from start to finish.</summary>

Each field is stored in one form state object. On submit, validation creates an errors object. Any invalid field gets a visible message; valid data shows a confirmation. The example does not send data to a backend.

</details>

<details>
<summary>Walk through <code>03-select-checkbox.jsx</code> from start to finish.</summary>

The select reads its value from state. The checkbox uses `checked` and `event.target.checked`. The summary updates when either input changes.

</details>
