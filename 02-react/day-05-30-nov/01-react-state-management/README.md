# React State Management

React state stores information that changes over time. Local state belongs to one component; context can share state with components further down the tree.

## Key points

- Local state is useful when only one component needs the value.
- Shared state is useful when multiple components need the same value.
- Context can prevent passing the same prop through several intermediate components.
- Use context for genuinely shared values; not every value needs to be global.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-local-state.jsx](./examples/01-local-state.jsx) | Two counters manage independent local state. | `day-05-30-nov/01-react-state-management/01-local-state` |
| [02-employee-context.jsx](./examples/02-employee-context.jsx) | Share an employee list through a provider. | `day-05-30-nov/01-react-state-management/02-employee-context` |

## How it works

- **[01-local-state.jsx](./examples/01-local-state.jsx)** — Each Counter uses useState. Clicking one button does not change the other counter.
- **[02-employee-context.jsx](./examples/02-employee-context.jsx)** — EmployeeProvider stores the list. EmployeeList reads it with useContext without passing props through EmployeeSection.

Set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to an example ID from the table.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
