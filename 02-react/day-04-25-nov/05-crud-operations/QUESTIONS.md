# CRUD Operations — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What does CRUD stand for?</summary>

Create, Read, Update, Delete.

</details>

<details>
<summary>How does filter help with Delete?</summary>

It returns a new array without the selected item.

</details>

<details>
<summary>How does map help with Update?</summary>

It creates a new array with only the matching item changed.

</details>

<details>
<summary>Are these examples saved in a database?</summary>

No. They only update React state; reloading resets them.

</details>

<details>
<summary>Why avoid changing the array directly?</summary>

React state updates should create a new value so React can recognize the change.

</details>

## Code and behavior

<details>
<summary>What happens in 01-add-delete.jsx?</summary>

useState stores the list; map displays items; filter removes a selected item.

Source: [01-add-delete.jsx](./examples/01-add-delete.jsx)

</details>

<details>
<summary>What happens in 02-edit-record.jsx?</summary>

map creates a new array with one object updated.

Source: [02-edit-record.jsx](./examples/02-edit-record.jsx)

</details>
