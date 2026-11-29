# Props — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What are props?</summary>

Read-only inputs supplied to a component by its parent.

</details>

<details>
<summary>How does a parent pass a prop?</summary>

By writing an attribute on the component, for example `<EmployeeCard name="Asha" />`.

</details>

<details>
<summary>What does <code>{ name, department }</code> in the component parameter mean?</summary>

It destructures those properties from the props object.

</details>

<details>
<summary>Can a child change a prop value directly?</summary>

It should not. To request a change, it can call a callback passed by the parent.

</details>

## Code and behavior

<details>
<summary>How do you define a default prop value in a function?</summary>

Use a default parameter during destructuring, such as `role = "Trainee"`.

</details>

<details>
<summary>What does the <code>children</code> prop contain?</summary>

Elements or values nested between a component’s opening and closing JSX tags.

</details>

<details>
<summary>What does <code>Profile</code> show if role is missing?</summary>

The default role `Trainee`.

</details>

<details>
<summary>When should data be props rather than state?</summary>

Use props when the parent owns the value and passes it down; use state when a component owns information that can change.

</details>

<details>
<summary>Does a prop update cause the child to receive new information?</summary>

Yes. When the parent renders the child with a different prop, React gives the child the new value.

</details>

<details>
<summary>Walk through <code>01-basic-props.jsx</code> from start to finish.</summary>

The parent supplies `name` and `department` attributes. The child receives them as props. JSX displays the prop values in the card.

</details>

<details>
<summary>Walk through <code>02-default-props.jsx</code> from start to finish.</summary>

Asha receives the role from the parent. Neha does not pass a role, so the default is used. The component renders both with the same layout.

</details>

<details>
<summary>Walk through <code>03-children-prop.jsx</code> from start to finish.</summary>

Nested JSX is passed through the special `children` prop. Panel renders the title and then the supplied content. The wrapper is reusable with different nested elements.

</details>
