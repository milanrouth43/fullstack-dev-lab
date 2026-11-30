# useReducer Hook — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts and behavior

<details>
<summary>What does useReducer return?</summary>

The current state and a dispatch function.

</details>

<details>
<summary>What is a reducer?</summary>

A function that receives state and an action, then returns the next state.

</details>

<details>
<summary>What is an action?</summary>

An object describing an intended change, usually with a type property.

</details>

<details>
<summary>Does dispatch modify state immediately?</summary>

It requests an update. React applies it during a later render.

</details>

<details>
<summary>What does the increase action do?</summary>

The reducer returns count + 1.

</details>

<details>
<summary>Why does the employee reducer use map for updates?</summary>

map creates a new array, replacing only the employee with the matching ID.

</details>

<details>
<summary>Why does delete use filter?</summary>

filter builds a new array without the selected employee.

</details>

<details>
<summary>When should useReducer be preferred over useState?</summary>

When several related actions make update logic easier to follow in one reducer.

</details>

<details>
<summary>Why does the reducer have a default case?</summary>

Unknown actions leave the existing state unchanged.

</details>

<details>
<summary>Should a reducer change its input array directly?</summary>

No. It should return new state values rather than mutate the old state.

</details>

## Example walkthroughs

<details>
<summary>How does 01-counter-reducer.jsx work?</summary>

dispatch sends the action type. counterReducer returns the next number.

Source: [01-counter-reducer.jsx](./examples/01-counter-reducer.jsx)

</details>

<details>
<summary>How does 02-employee-reducer.jsx work?</summary>

employeeReducer handles three action types and returns a new employee array.

Source: [02-employee-reducer.jsx](./examples/02-employee-reducer.jsx)

</details>
