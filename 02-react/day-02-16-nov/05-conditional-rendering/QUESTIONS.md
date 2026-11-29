# Conditional Rendering — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is conditional rendering?</summary>

Choosing which JSX is included in the output based on a condition.

</details>

<details>
<summary>When is the ternary operator useful?</summary>

When one of two pieces of UI should appear, as in login vs logout.

</details>

<details>
<summary>When is <code>&amp;&amp;</code> useful?</summary>

When something should appear if a condition is true and otherwise not appear.

</details>

<details>
<summary>Why is <code>{items.length &amp;&amp; &lt;p&gt;...&lt;/p&gt;}</code> risky?</summary>

When length is zero, React may render `0`. Use `items.length > 0` for a boolean expression.

</details>

## Code and behavior

<details>
<summary>What does the empty list example show at first?</summary>

`No items added yet.` because the array length is zero.

</details>

<details>
<summary>What happens after Add item is clicked?</summary>

The array receives a new item, and the component renders a list.

</details>

<details>
<summary>Can a component return <code>null</code>?</summary>

Yes. Returning null renders nothing for that component.

</details>

<details>
<summary>Can conditional rendering be used for API loading?</summary>

Yes. The UI can show loading, error, empty and success states based on the request state.

</details>

<details>
<summary>Walk through <code>01-login-logout.jsx</code> from start to finish.</summary>

`loggedIn` starts false. The ternary chooses the greeting and button label. Clicking flips the boolean and updates both.

</details>

<details>
<summary>Walk through <code>02-show-hide.jsx</code> from start to finish.</summary>

The paragraph is omitted when state is false. After a click it becomes true and React renders the paragraph. A second click removes it.

</details>

<details>
<summary>Walk through <code>03-empty-state.jsx</code> from start to finish.</summary>

The empty array displays the empty message. Adding an item changes the array, so the list appears. Clear resets the array and restores the empty message.

</details>
