# Custom Hooks

A custom hook is a JavaScript function beginning with use that reuses React state or effect logic across components.

## Key points

- Custom hooks follow the same rules as built-in hooks.
- The hook name should start with use.
- A hook can return state, values, and functions.
- A custom hook reuses logic, but each call normally has its own state.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-use-fetch.jsx](./examples/01-use-fetch.jsx) | Load users using a reusable data-fetching hook. | `day-05-30-nov/05-custom-hooks/01-use-fetch` |
| [02-use-local-storage.jsx](./examples/02-use-local-storage.jsx) | Save a name to browser localStorage. | `day-05-30-nov/05-custom-hooks/02-use-local-storage` |

## How it works

- **[01-use-fetch.jsx](./examples/01-use-fetch.jsx)** — useFetch manages data, loading, and error states. The component only displays the result.
- **[02-use-local-storage.jsx](./examples/02-use-local-storage.jsx)** — useLocalStorage reads the saved name initially and writes changes when the value changes.

Set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to an example ID from the table.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
