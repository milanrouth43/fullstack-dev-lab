# State

State stores information that can change while a component is being used. Updating state asks React to render the component again.

## Key points

- `useState` returns the current state and a setter.
- Never assign directly to a state variable.
- Use the previous-state callback when the next value depends on the old value.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Like Button](./examples/01-like-button.jsx) | Update a boolean value with state. | `day-01-13-nov/05-state/01-like-button` |
| [Score Tracker](./examples/02-score-tracker.jsx) | Update a number safely using the previous value. | `day-01-13-nov/05-state/02-score-tracker` |

## How it works

- **[Like Button](./examples/01-like-button.jsx):** State begins as `false`. Clicking the button passes the opposite boolean to `setLiked`.
- **[Score Tracker](./examples/02-score-tracker.jsx):** State starts at zero. Add 5 uses the latest pending score.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
