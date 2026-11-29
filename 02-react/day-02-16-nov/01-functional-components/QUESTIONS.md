# Functional Components — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is a functional component?</summary>

A JavaScript function React uses to describe UI.

</details>

<details>
<summary>How is a functional component different from a class component?</summary>

Functions are the recommended style for new components and use hooks for state/effects; classes use `this` and lifecycle methods.

</details>

<details>
<summary>Can a functional component receive props?</summary>

Yes. Props are passed as the function argument.

</details>

<details>
<summary>Why can <code>formatName</code> be a regular function?</summary>

It only calculates a string; it does not need to be a React component or hook.

</details>

## Code and behavior

<details>
<summary>When does React call a component function again?</summary>

When React needs to render it again, such as after a state update or changed parent props.

</details>

<details>
<summary>Is <code>Greeting()</code> identical to <code>&lt;Greeting /&gt;</code> in all cases?</summary>

No. JSX tells React to render a component; manually calling a component can break hook rules and React’s component model.

</details>

<details>
<summary>Can the same component render twice on a page?</summary>

Yes. The parent can use it repeatedly with different props.

</details>

<details>
<summary>Does a functional component have to use state?</summary>

No. A component that only reads props and returns JSX is valid.

</details>

<details>
<summary>Walk through <code>01-greeting-function.jsx</code> from start to finish.</summary>

React renders the parent. The parent uses the Greeting function as a component. Greeting returns a heading.

</details>

<details>
<summary>Walk through <code>02-profile-function.jsx</code> from start to finish.</summary>

The parent creates two Profile elements. Each Profile receives props. The helper formats the name before JSX renders it.

</details>
