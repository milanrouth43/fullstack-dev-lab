# Lifting State Up

When sibling components need the same changing value, move that state into their nearest common parent. Pass the value to one child and a callback to the other.

## Key points

- The parent becomes the single source of truth.
- Inputs can receive a value and an update callback.
- Derived data can be filtered from state without storing a second copy.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Shared Text](./examples/01-shared-text.jsx) | Type in one child and display the same value in another. | `day-03-18-nov/03-lifting-state-up/01-shared-text` |
| [Employee Search](./examples/02-employee-search.jsx) | Use a search child and a list child with shared query state. | `day-03-18-nov/03-lifting-state-up/02-employee-search` |

## How it works

- **[Shared Text](./examples/01-shared-text.jsx):** SharedText owns the message. TextInput reports changes to the parent.
- **[Employee Search](./examples/02-employee-search.jsx):** The parent stores the query in state. SearchBox changes it using a callback prop.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
