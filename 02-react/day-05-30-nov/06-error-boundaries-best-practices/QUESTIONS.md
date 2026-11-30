# Error Boundaries and Best Practices — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts and behavior

<details>
<summary>What is the purpose of error handling?</summary>

It lets an application show useful feedback instead of failing without explanation.

</details>

<details>
<summary>What does try/catch do in the JSON example?</summary>

It catches an exception from JSON.parse and displays an error message.

</details>

<details>
<summary>What is an error boundary?</summary>

A React component that shows fallback UI when a descendant throws while rendering.

</details>

<details>
<summary>Why is the error boundary a class component?</summary>

The built-in error boundary lifecycle methods are defined on class components.

</details>

<details>
<summary>What does getDerivedStateFromError do?</summary>

It updates boundary state so the next render shows the fallback UI.

</details>

<details>
<summary>Does an error boundary catch errors in button event handlers?</summary>

No. Event-handler errors need handling inside the handler or other appropriate logic.

</details>

<details>
<summary>How does the example trigger a render error?</summary>

Clicking the button sets broken to true; the child then throws during its next render.

</details>

<details>
<summary>What happens after clicking Try Again?</summary>

The boundary clears its error state and renders a fresh child component.

</details>

<details>
<summary>Why move InfoCard to a components folder?</summary>

It can be imported and reused by different screens without repeating the JSX.

</details>

<details>
<summary>What is the benefit of a clear folder structure?</summary>

It keeps reusable components, examples, and documentation easy to find.

</details>

## Example walkthroughs

<details>
<summary>How does 01-error-handling.jsx work?</summary>

try/catch handles parsing errors and updates an error message without crashing the component.

Source: [01-error-handling.jsx](./examples/01-error-handling.jsx)

</details>

<details>
<summary>How does 02-error-boundary.jsx work?</summary>

A class-based ErrorBoundary catches a deliberate render error and displays Try Again.

Source: [02-error-boundary.jsx](./examples/02-error-boundary.jsx)

</details>

<details>
<summary>How does 03-reusable-component.jsx work?</summary>

The example imports InfoCard from components/InfoCard.jsx and renders it with different props.

Source: [03-reusable-component.jsx](./examples/03-reusable-component.jsx)

</details>
