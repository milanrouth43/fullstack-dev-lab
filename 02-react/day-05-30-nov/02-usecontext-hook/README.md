# useContext Hook

useContext reads a value from the nearest matching context provider, allowing nested components to use shared data.

## Key points

- Create a context with createContext.
- Wrap consumers with a matching Provider.
- Read the value inside a component with useContext.
- Keep state in the provider and share only what consumers need.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-theme-context.jsx](./examples/01-theme-context.jsx) | Switch between light and dark panel styles. | `day-05-30-nov/02-usecontext-hook/01-theme-context` |
| [02-user-preferences.jsx](./examples/02-user-preferences.jsx) | Edit a shared display name. | `day-05-30-nov/02-usecontext-hook/02-user-preferences` |

## How it works

- **[01-theme-context.jsx](./examples/01-theme-context.jsx)** — ThemeProvider stores dark in state. ThemePanel reads dark and setDark from context.
- **[02-user-preferences.jsx](./examples/02-user-preferences.jsx)** — Header and ProfileEditor both consume PreferencesContext, so typing updates the heading.

Set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to an example ID from the table.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
