# useState Hook — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What does <code>useState(0)</code> create?</summary>

A state variable initially equal to zero and a setter for scheduling updates.

</details>

<details>
<summary>Why is a functional update appropriate for the counter?</summary>

The next count depends on the current count; `current => current + 1` uses the latest queued state.

</details>

<details>
<summary>What does the reset button do?</summary>

It calls `setCount(0)` so React renders zero again.

</details>

<details>
<summary>Why does the toggle button change the paragraph?</summary>

It changes boolean state; the `{visible && ...}` expression includes the paragraph only when true.

</details>

<details>
<summary>What makes the name input controlled?</summary>

Its value comes from React state and `onChange` updates that state.

</details>

## Code and behavior

<details>
<summary>What happens without the input’s <code>onChange</code> handler?</summary>

With a `value` prop but no change handler, the text input becomes effectively read-only.

</details>

<details>
<summary>Can a component have more than one <code>useState</code> call?</summary>

Yes. The contact example manages name and email separately.

</details>

<details>
<summary>Does calling a setter immediately change the variable in the current handler?</summary>

No. The running handler sees its current render’s state snapshot.

</details>

<details>
<summary>How is the greeting fallback chosen?</summary>

`name.trim() || "visitor"` uses the name unless it is empty or only whitespace.

</details>

<details>
<summary>What should be done when updating an object or array in state?</summary>

Create a new object or array rather than mutating the existing state.

</details>

<details>
<summary>Walk through <code>01-basic-counter.jsx</code> from start to finish.</summary>

The state starts at zero. Increase and Decrease calculate from the latest value. Reset sets the count back to zero.

</details>

<details>
<summary>Walk through <code>02-toggle-button.jsx</code> from start to finish.</summary>

The state starts as false. Clicking swaps true and false. The paragraph only renders when visible is true.

</details>

<details>
<summary>Walk through <code>03-input-handling.jsx</code> from start to finish.</summary>

The input reads its displayed value from `name`. Each keystroke calls `setName`. Clear resets both the input and greeting.

</details>

<details>
<summary>Walk through <code>04-multiple-state.jsx</code> from start to finish.</summary>

Each input has its own state variable. Typing in one field does not overwrite the other field. The summary displays the current values.

</details>
