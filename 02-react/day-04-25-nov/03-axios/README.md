# Axios

Axios is a library for making HTTP requests. Its response.data contains the parsed response data.

## Key points

- Install the axios package and import it where needed.
- axios.get(url) reads data; axios.post(url, body) sends new data.
- catch handles request failures.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-axios-get.jsx](./examples/01-axios-get.jsx) | Load a small user list with axios.get. | `day-04-25-nov/03-axios/01-axios-get` |
| [02-axios-post.jsx](./examples/02-axios-post.jsx) | Send a sample post object when clicking a button. | `day-04-25-nov/03-axios/02-axios-post` |

## How it works

- **[01-axios-get.jsx](./examples/01-axios-get.jsx):** axios.get resolves with a response object; response.data is stored in state.
- **[02-axios-post.jsx](./examples/02-axios-post.jsx):** The click handler calls axios.post and shows the returned ID.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
