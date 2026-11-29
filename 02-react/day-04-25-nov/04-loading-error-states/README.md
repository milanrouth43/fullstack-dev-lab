# Loading and Error States

When data is still being loaded, the page should explain what is happening and handle errors clearly.

## Key points

- Use a loading state before data arrives.
- Show an error when a request fails.
- Render data only after the request succeeds.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-loading-state.jsx](./examples/01-loading-state.jsx) | Show a temporary loading message before revealing local data. | `day-04-25-nov/04-loading-error-states/01-loading-state` |
| [02-fetch-error.jsx](./examples/02-fetch-error.jsx) | Show a retry button when an API request fails. | `day-04-25-nov/04-loading-error-states/02-fetch-error` |

## How it works

- **[01-loading-state.jsx](./examples/01-loading-state.jsx):** useEffect starts a timer and clears it on cleanup.
- **[02-fetch-error.jsx](./examples/02-fetch-error.jsx):** The request checks response.ok and catch saves an error message.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
