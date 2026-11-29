# Event Handling Between Components

A parent can pass a callback to a child. The child calls it when an event happens, allowing the parent to update state without giving the child ownership of the data.

## Key points

- Functions can be passed as props.
- The child calls a callback rather than directly changing parent state.
- Pass the item ID to delete exactly the intended record.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Child Button Callback](./examples/01-child-button.jsx) | A button in a child updates the parent message. | `day-03-18-nov/02-component-event-handling/01-child-button` |
| [Add and Delete Items](./examples/02-add-delete.jsx) | The child requests deletion of a specific item. | `day-03-18-nov/02-component-event-handling/02-add-delete` |

## How it works

- **[Child Button Callback](./examples/01-child-button.jsx):** The parent defines an action as a function. It passes that function into ActionButton.
- **[Add and Delete Items](./examples/02-add-delete.jsx):** The parent keeps the items array in state. Adding creates a new item with a unique ID.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
