# Functional Components

A functional component is an ordinary JavaScript function that returns JSX. It can accept props and use React hooks for local state and effects.

## Key points

- A component function is called by React to describe its output.
- Function parameters can receive props.
- Use named helper functions for small formatting calculations when useful.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Greeting Component](./examples/01-greeting-function.jsx) | Return JSX from a plain function component. | `day-02-16-nov/01-functional-components/01-greeting-function` |
| [Profile Component](./examples/02-profile-function.jsx) | Combine props with an ordinary formatting function. | `day-02-16-nov/01-functional-components/02-profile-function` |

## How it works

- **[Greeting Component](./examples/01-greeting-function.jsx):** React renders the parent. The parent uses the Greeting function as a component.
- **[Profile Component](./examples/02-profile-function.jsx):** The parent creates two Profile elements. Each Profile receives props.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
