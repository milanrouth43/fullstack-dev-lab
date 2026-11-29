# Conditional Rendering

Conditional rendering chooses which JSX to display based on current values. It is useful for login states, toggles and loading or empty results.

## Key points

- Use a conditional (`condition ? a : b`) when there are two outcomes.
- Use `condition && element` for content that is either shown or omitted.
- Return early from the component for clearly distinct states.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Login / Logout](./examples/01-login-logout.jsx) | Switch between guest and signed-in views. | `day-02-16-nov/05-conditional-rendering/01-login-logout` |
| [Show / Hide](./examples/02-show-hide.jsx) | Render an optional information panel. | `day-02-16-nov/05-conditional-rendering/02-show-hide` |
| [Empty List State](./examples/03-empty-state.jsx) | Show a message when there are no items. | `day-02-16-nov/05-conditional-rendering/03-empty-state` |

## How it works

- **[Login / Logout](./examples/01-login-logout.jsx):** `loggedIn` starts false. The ternary chooses the greeting and button label.
- **[Show / Hide](./examples/02-show-hide.jsx):** The paragraph is omitted when state is false. After a click it becomes true and React renders the paragraph.
- **[Empty List State](./examples/03-empty-state.jsx):** The empty array displays the empty message. Adding an item changes the array, so the list appears.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
