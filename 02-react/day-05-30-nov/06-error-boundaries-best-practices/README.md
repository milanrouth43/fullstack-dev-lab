# Error Boundaries and Best Practices

React applications should handle expected errors clearly, show fallback UI for render failures, and keep reusable UI code in focused files.

## Key points

- Use try/catch for operations such as JSON parsing and API calls.
- An error boundary catches errors thrown during rendering by its descendants.
- Error boundaries do not catch ordinary event-handler errors.
- Reusable components and clear folder names make code easier to maintain.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-error-handling.jsx](./examples/01-error-handling.jsx) | Display a helpful message for invalid JSON input. | `day-05-30-nov/06-error-boundaries-best-practices/01-error-handling` |
| [02-error-boundary.jsx](./examples/02-error-boundary.jsx) | Show fallback UI after a child render error. | `day-05-30-nov/06-error-boundaries-best-practices/02-error-boundary` |
| [03-reusable-component.jsx](./examples/03-reusable-component.jsx) | Reuse a small component from a separate file. | `day-05-30-nov/06-error-boundaries-best-practices/03-reusable-component` |

## How it works

- **[01-error-handling.jsx](./examples/01-error-handling.jsx)** — try/catch handles parsing errors and updates an error message without crashing the component.
- **[02-error-boundary.jsx](./examples/02-error-boundary.jsx)** — A class-based ErrorBoundary catches a deliberate render error and displays Try Again.
- **[03-reusable-component.jsx](./examples/03-reusable-component.jsx)** — The example imports InfoCard from components/InfoCard.jsx and renders it with different props.

Set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to an example ID from the table.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
