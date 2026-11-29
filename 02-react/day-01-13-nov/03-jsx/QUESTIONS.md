# JSX — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>Is JSX required to use React?</summary>

No. React elements can also be created with JavaScript APIs, but JSX is usually easier to read.

</details>

<details>
<summary>What is inside JSX curly braces?</summary>

Any JavaScript expression that evaluates to a renderable value, such as a variable or multiplication.

</details>

<details>
<summary>Why use <code>className</code> rather than <code>class</code>?</summary>

In JSX, the DOM attribute is written as `className`.

</details>

<details>
<summary>What does <code>htmlFor</code> do?</summary>

It connects the `<label>` to the input with the matching `id`.

</details>

## Code and behavior

<details>
<summary>How do you add inline styles?</summary>

Pass a JavaScript object to `style`, for example `style={{ fontWeight: "bold" }}`.

</details>

<details>
<summary>Why are there two pairs of braces in <code>style={{ ... }}</code>?</summary>

The outer braces enter JavaScript expression mode; the inner braces define an object literal.

</details>

<details>
<summary>Can an <code>if</code> statement be written directly inside JSX braces?</summary>

No. Use a conditional expression or compute a value before returning JSX.

</details>

<details>
<summary>What is the result of <code>{price * quantity}</code> for 250 and 3?</summary>

750.

</details>

<details>
<summary>Walk through <code>01-expressions.jsx</code> from start to finish.</summary>

JavaScript calculates `price * quantity` as 750. Braces insert that result into the JSX. React displays the resulting text.

</details>

<details>
<summary>Walk through <code>02-attributes.jsx</code> from start to finish.</summary>

`className` sets a CSS class. `htmlFor` associates the label with the input ID. The style object chooses a font weight from a condition.

</details>
