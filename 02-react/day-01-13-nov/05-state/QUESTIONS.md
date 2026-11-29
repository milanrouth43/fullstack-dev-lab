# State — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is state in React?</summary>

Data that React remembers between renders for a component.

</details>

<details>
<summary>What does <code>useState(false)</code> return?</summary>

An array containing the current value (`false` initially) and a function to update it.

</details>

<details>
<summary>Why not write <code>score = score + 5</code>?</summary>

Changing a local binding does not schedule a React render, and state values from one render should be treated as immutable snapshots.

</details>

<details>
<summary>When should a functional update be used?</summary>

When computing the next state from the previous state, such as `setScore(current => current + 5)`.

</details>

## Code and behavior

<details>
<summary>Is <code>setScore(0)</code> valid?</summary>

Yes. A fixed reset value does not need access to the previous state.

</details>

<details>
<summary>Does <code>setScore</code> update the current render’s variable immediately?</summary>

No. It queues an update; the next render receives the new value.

</details>

<details>
<summary>Why does the Like button text change?</summary>

The component renders a conditional expression based on the latest `liked` state.

</details>

<details>
<summary>What happens when state changes?</summary>

React schedules rendering and updates the necessary parts of the UI.

</details>

<details>
<summary>Walk through <code>01-like-button.jsx</code> from start to finish.</summary>

State begins as `false`. Clicking the button passes the opposite boolean to `setLiked`. React re-renders the message and button label.

</details>

<details>
<summary>Walk through <code>02-score-tracker.jsx</code> from start to finish.</summary>

State starts at zero. Add 5 uses the latest pending score. Reset replaces the score with zero.

</details>
