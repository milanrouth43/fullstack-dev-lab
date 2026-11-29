# Project Structure Best Practices — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>Why organize a React project into folders?</summary>

To make it easier to find components, pages, data access, and utility functions as a codebase grows.

</details>

<details>
<summary>Is one file per component always necessary?</summary>

No. Small related components can share a file; splitting is useful when responsibility or reuse justifies it.

</details>

<details>
<summary>What belongs in a <code>components</code> folder?</summary>

Reusable UI elements such as EmployeeCard and EmployeeForm.

</details>

<details>
<summary>What belongs in a <code>pages</code> folder?</summary>

Components representing application screens or routes.

</details>

## Code and behavior

<details>
<summary>What belongs in a <code>services</code> folder?</summary>

Functions that fetch or supply data, such as a mock API or HTTP client.

</details>

<details>
<summary>What belongs in a <code>utils</code> folder?</summary>

Reusable functions that do not need React, such as validation or formatting.

</details>

<details>
<summary>Why does <code>02-imported-data.jsx</code> have a separate JS module?</summary>

To demonstrate importing data across files and separating information from presentation.

</details>

<details>
<summary>Should empty folders be created for future technologies?</summary>

No. Add structure when the application code or features require it.

</details>

<details>
<summary>Walk through <code>01-one-file-example.jsx</code> from start to finish.</summary>

The example uses two related components in one file. This is acceptable while the UI is small. Splitting files is useful when a component grows or is reused.

</details>

<details>
<summary>Walk through <code>02-imported-data.jsx</code> from start to finish.</summary>

The array lives in a separate team-data.js file. The component imports the data it needs. map renders one list item per team member.

</details>
