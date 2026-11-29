# Parent and Child Components — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is a parent component?</summary>

A component that renders another component as part of its JSX.

</details>

<details>
<summary>How does a child receive data?</summary>

Through props provided on the child element.

</details>

<details>
<summary>What does <code>{...employee}</code> do?</summary>

It spreads each field of the object into an individual prop on `EmployeeCard`.

</details>

<details>
<summary>Can a parent pass an object as one prop?</summary>

Yes. It could use `<EmployeeCard employee={employee} />` and the child would read `employee.name`.

</details>

## Code and behavior

<details>
<summary>What is component composition?</summary>

Combining components by rendering them inside one another.

</details>

<details>
<summary>What is <code>children</code> in the Box example?</summary>

The JSX nested inside `<Box>...</Box>`.

</details>

<details>
<summary>Can the child modify the parent’s prop object directly?</summary>

It should not. Props are read-only inputs; use a parent callback for requested changes.

</details>

<details>
<summary>How is passing data down different from lifting state up?</summary>

Passing props is parent-to-child communication; lifting state up moves shared state into the nearest common parent.

</details>

<details>
<summary>Walk through <code>01-employee-card.jsx</code> from start to finish.</summary>

The parent owns the employee object. The spread syntax passes object fields as props. The child displays the provided values.

</details>

<details>
<summary>Walk through <code>02-child-content.jsx</code> from start to finish.</summary>

The parent supplies a title and nested JSX. React passes the nested elements as `children`. The Box component decides where to display them.

</details>
