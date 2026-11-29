# React Router Basics

React Router displays different components for different URLs without requiring a separate HTML file for every page. These examples use declarative client-side routing.

## Key points

- `BrowserRouter` enables routing for descendant components.
- `Routes` chooses matching `Route` elements.
- `Link` navigates without a full page reload; `useParams` reads dynamic URL parts.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Home and About Routes](./examples/01-basic-routes.jsx) | Navigate between two basic pages. | `day-03-18-nov/05-react-router-basics/01-basic-routes` |
| [Employee Details Route](./examples/02-route-parameters.jsx) | Read an employee ID from the URL. | `day-03-18-nov/05-react-router-basics/02-route-parameters` |

## How it works

- **[Home and About Routes](./examples/01-basic-routes.jsx):** BrowserRouter watches the URL. Link changes the URL without a document reload.
- **[Employee Details Route](./examples/02-route-parameters.jsx):** The route pattern accepts a dynamic `:id` segment. useParams reads the ID as a string.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
