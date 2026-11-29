# Event Handling Between Components — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>How can a child notify its parent about a click?</summary>

The parent passes a function prop; the child calls it from its click handler.

</details>

<details>
<summary>Why is <code>onAction</code> called a callback prop?</summary>

It is a function supplied by another component that the child can invoke later.

</details>

<details>
<summary>Where does the items array live in AddDelete?</summary>

In the parent AddDelete component’s state.

</details>

<details>
<summary>Why pass <code>item.id</code> to <code>onDelete</code>?</summary>

It identifies which record should be removed.

</details>

## Code and behavior

<details>
<summary>What does <code>filter(item =&gt; item.id !== id)</code> return?</summary>

A new array containing every item except the matching ID.

</details>

<details>
<summary>Why not use <code>items.splice(...)</code> on state?</summary>

It mutates the original array; React state should be updated immutably.

</details>

<details>
<summary>How does the parent display the deletion result?</summary>

It updates state, then React re-renders the list from the new array.

</details>

<details>
<summary>Why use a function wrapper for the child Delete button?</summary>

It passes the item ID only when the button is clicked rather than running deletion during render.

</details>

<details>
<summary>Walk through <code>01-child-button.jsx</code> from start to finish.</summary>

The parent defines an action as a function. It passes that function into ActionButton. Clicking inside the child executes the parent’s state update.

</details>

<details>
<summary>Walk through <code>02-add-delete.jsx</code> from start to finish.</summary>

The parent keeps the items array in state. Adding creates a new item with a unique ID. The child calls `onDelete(item.id)` and the parent filters out that item.

</details>
