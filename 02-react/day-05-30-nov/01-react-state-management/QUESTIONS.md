# React State Management — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts and behavior

<details>
<summary>What is local state?</summary>

State owned by one component. In the first example, each Counter stores its own count.

</details>

<details>
<summary>What is shared or global state?</summary>

Data used by multiple parts of an application. Context is one way to share it within a React component tree.

</details>

<details>
<summary>Does React have a global state by default?</summary>

No single global state store is created automatically. State is local unless deliberately shared.

</details>

<details>
<summary>What is prop drilling?</summary>

Passing a value through intermediate components that do not need to use it themselves.

</details>

<details>
<summary>How does Context help?</summary>

A provider supplies a value that descendant components can read with useContext.

</details>

<details>
<summary>When should local state be preferred?</summary>

When the value is only used in one component or a small nearby part of the tree.

</details>

<details>
<summary>Why use a new array when adding an employee?</summary>

React state should be updated without mutating the existing array. Spreading creates a new array.

</details>

<details>
<summary>What does EmployeeSection receive as props?</summary>

No employee data. Its child reads data directly from EmployeeContext.

</details>

<details>
<summary>Is Context always better than props?</summary>

No. Props are simpler for direct parent-to-child communication.

</details>

<details>
<summary>What happens when the context value changes?</summary>

Components that consume the changed context are updated by React.

</details>

## Example walkthroughs

<details>
<summary>How does 01-local-state.jsx work?</summary>

Each Counter uses useState. Clicking one button does not change the other counter.

Source: [01-local-state.jsx](./examples/01-local-state.jsx)

</details>

<details>
<summary>How does 02-employee-context.jsx work?</summary>

EmployeeProvider stores the list. EmployeeList reads it with useContext without passing props through EmployeeSection.

Source: [02-employee-context.jsx](./examples/02-employee-context.jsx)

</details>
