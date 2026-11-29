# Lifting State Up — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What does lifting state up mean?</summary>

Moving state into the nearest common ancestor of components that need to share it.

</details>

<details>
<summary>Why does SharedText put message in the parent?</summary>

Both TextInput and TextPreview need the same changing value.

</details>

<details>
<summary>What is a single source of truth?</summary>

One state value controls all the parts of the UI that display or change that value.

</details>

<details>
<summary>Does EmployeeSearch need a second state variable for the filtered list?</summary>

No. Filtered employees can be derived from the original array and query during render.

</details>

## Code and behavior

<details>
<summary>How does SearchBox change the parent query?</summary>

It calls the `onQueryChange` function received as a prop.

</details>

<details>
<summary>How does EmployeeList get the new list?</summary>

The parent recalculates filtered results and passes the new array as props.

</details>

<details>
<summary>What happens when the query matches no employee?</summary>

EmployeeList renders `No matching employees.`

</details>

<details>
<summary>Should every state variable be kept in App.jsx?</summary>

No. Lift state only as high as needed for the components that share it.

</details>

<details>
<summary>Walk through <code>01-shared-text.jsx</code> from start to finish.</summary>

SharedText owns the message. TextInput reports changes to the parent. The parent passes the current message to TextPreview.

</details>

<details>
<summary>Walk through <code>02-employee-search.jsx</code> from start to finish.</summary>

The parent stores the query in state. SearchBox changes it using a callback prop. The parent filters the array and passes results into EmployeeList.

</details>
