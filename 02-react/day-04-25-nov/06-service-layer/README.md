# Service Layer and Environment Variables

A small service file can keep API URLs and network functions outside JSX components.

## Key points

- A service function handles API requests.
- The component uses that function and displays the result.
- Vite exposes client-side environment variables with the VITE_ prefix; these values are public in the built frontend.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-service-get.jsx](./examples/01-service-get.jsx) | Call a service function to fetch users. | `day-04-25-nov/06-service-layer/01-service-get` |
| [02-service-post.jsx](./examples/02-service-post.jsx) | Call a service function to send a new post. | `day-04-25-nov/06-service-layer/02-service-post` |

## How it works

- **[01-service-get.jsx](./examples/01-service-get.jsx):** services.js contains fetch; the JSX file focuses on displaying data.
- **[02-service-post.jsx](./examples/02-service-post.jsx):** The button handler calls createPost in services.js.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
