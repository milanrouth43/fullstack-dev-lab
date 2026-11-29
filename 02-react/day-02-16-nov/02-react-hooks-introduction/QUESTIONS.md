# Introduction to Hooks — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is a React hook?</summary>

A function that connects a component or custom hook to React functionality such as state or effects.

</details>

<details>
<summary>Why do hook names begin with <code>use</code>?</summary>

The naming convention helps identify hooks and allows lint rules to recognize hook usage.

</details>

<details>
<summary>Can hooks be called inside an <code>if</code> statement?</summary>

No. Hook calls need a consistent order across renders; call them at the top level.

</details>

<details>
<summary>Can hooks be called from a regular event handler?</summary>

No. Call hooks during rendering in a component or another custom hook.

</details>

## Code and behavior

<details>
<summary>What does <code>useToggle</code> return?</summary>

An array with the current boolean and a function that toggles it.

</details>

<details>
<summary>Does every component need a hook?</summary>

No. Pure presentational components can simply return JSX.

</details>

<details>
<summary>What is the difference between a built-in and custom hook?</summary>

React supplies built-in hooks; a custom hook combines hooks and logic for reuse.

</details>

<details>
<summary>Does sharing a custom hook mean components share one state value?</summary>

Not automatically. Each call to the custom hook creates its own component-local state.

</details>

<details>
<summary>Walk through <code>01-state-hook.jsx</code> from start to finish.</summary>

`useState(0)` creates state for this component. Clicking the button schedules the next count. The new count appears after React renders.

</details>

<details>
<summary>Walk through <code>02-custom-hook.jsx</code> from start to finish.</summary>

`useToggle` calls the built-in state hook. It returns the value and a function for changing it. The component uses the returned function when the button is clicked.

</details>
