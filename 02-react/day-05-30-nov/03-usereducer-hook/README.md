# useReducer Hook

useReducer manages state updates using a reducer function and named actions. It is useful when a component has several related update operations.

## Key points

- A reducer receives the current state and an action.
- dispatch sends actions such as add, update, and delete.
- The reducer returns the next state without modifying the old state.
- For a single simple value, useState is usually enough.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-counter-reducer.jsx](./examples/01-counter-reducer.jsx) | Increase, decrease, and reset with actions. | `day-05-30-nov/03-usereducer-hook/01-counter-reducer` |
| [02-employee-reducer.jsx](./examples/02-employee-reducer.jsx) | Add, update, and delete employee records locally. | `day-05-30-nov/03-usereducer-hook/02-employee-reducer` |

## How it works

- **[01-counter-reducer.jsx](./examples/01-counter-reducer.jsx)** — dispatch sends the action type. counterReducer returns the next number.
- **[02-employee-reducer.jsx](./examples/02-employee-reducer.jsx)** — employeeReducer handles three action types and returns a new employee array.

Set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to an example ID from the table.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
