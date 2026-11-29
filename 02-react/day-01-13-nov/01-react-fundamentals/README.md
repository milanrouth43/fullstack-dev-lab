# React Fundamentals

React builds user interfaces from components. Each component returns a description of what should appear on the screen; React updates the page when its data changes.

## Key points

- A React application begins at an HTML root element.
- Components return JSX, a JavaScript syntax for describing UI.
- React renders components and updates their output when state or props change.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Hello React](./examples/01-hello-react.jsx) | A component returning a heading and paragraph. | `day-01-13-nov/01-react-fundamentals/01-hello-react` |
| [Dynamic Greeting](./examples/02-dynamic-greeting.jsx) | Display different text using a regular JavaScript variable. | `day-01-13-nov/01-react-fundamentals/02-dynamic-greeting` |

## How it works

- **[Hello React](./examples/01-hello-react.jsx):** The component is a JavaScript function. The return value is JSX.
- **[Dynamic Greeting](./examples/02-dynamic-greeting.jsx):** Variables hold the name and topic. The expressions in braces read those variables.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
