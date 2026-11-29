# Event Handling

Event handlers are functions React calls when a user interacts with an element, such as clicking a button or typing in an input.

## Key points

- Pass a function to the event prop rather than calling it during render.
- React supplies an event object to handlers that accept it.
- Call `preventDefault()` when a form should not trigger normal browser submission.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Button Click](./examples/01-button-click.jsx) | Respond to a click with an alert. | `day-01-13-nov/06-event-handling/01-button-click` |
| [Input Events](./examples/02-event-object.jsx) | Read text from an input event. | `day-01-13-nov/06-event-handling/02-event-object` |

## How it works

- **[Button Click](./examples/01-button-click.jsx):** `onClick` receives the function reference. The function runs only when the user clicks.
- **[Input Events](./examples/02-event-object.jsx):** `onChange` calls the handler as the input changes. `event.target.value` contains the input’s current text.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
