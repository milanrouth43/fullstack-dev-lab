# Components — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>Why split an interface into components?</summary>

Smaller components are easier to understand, reuse and test than one large component.

</details>

<details>
<summary>Can one component render another?</summary>

Yes. In the examples, the parent renders `<Header />`, `<Footer />` and `<MemberCard />`.

</details>

<details>
<summary>Why should component names start with uppercase letters?</summary>

JSX uses capitalization to distinguish custom React components from native HTML elements.

</details>

<details>
<summary>How does <code>MemberCard</code> receive a different name each time?</summary>

The parent passes a `name` prop; the child reads it through destructured function parameters.

</details>

## Code and behavior

<details>
<summary>What happens if <code>role</code> is omitted?</summary>

The JSX renders an empty value after `Role:` unless a default is provided.

</details>

<details>
<summary>Can a component return two adjacent elements without a wrapper?</summary>

Not directly. Wrap them in one parent element or a React Fragment (`<>...</>`).

</details>

<details>
<summary>What makes a component reusable?</summary>

Its structure is independent of one hard-coded data value, and its inputs can be supplied through props.

</details>

<details>
<summary>When should a new component be created?</summary>

When part of the UI has a distinct responsibility or its structure is repeated; avoid splitting trivial markup unnecessarily.

</details>

<details>
<summary>Walk through <code>01-simple-components.jsx</code> from start to finish.</summary>

`Header` and `Footer` each return one UI fragment. `SimpleComponents` renders both child components. React combines their output in the given order.

</details>

<details>
<summary>Walk through <code>02-reusable-card.jsx</code> from start to finish.</summary>

`MemberCard` is declared once. Each use passes a different name and role. The parent renders two cards without duplicating the layout.

</details>
