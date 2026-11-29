# Fetch API

The browser’s built-in fetch function sends HTTP requests and returns a Promise.

## Key points

- Call fetch with a URL to request data.
- Use response.ok to detect HTTP errors, then response.json() to read JSON.
- Loading and error messages make async behavior understandable.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-fetch-users.jsx](./examples/01-fetch-users.jsx) | Read a short list of users from a public example API. | `day-04-25-nov/02-fetch-api/01-fetch-users` |
| [02-fetch-post.jsx](./examples/02-fetch-post.jsx) | Load one post using a URL that includes its ID. | `day-04-25-nov/02-fetch-api/02-fetch-post` |

## How it works

- **[01-fetch-users.jsx](./examples/01-fetch-users.jsx):** useEffect starts the request; useState stores the users, loading status and errors.
- **[02-fetch-post.jsx](./examples/02-fetch-post.jsx):** fetch requests a single record and the component displays its title and body.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
