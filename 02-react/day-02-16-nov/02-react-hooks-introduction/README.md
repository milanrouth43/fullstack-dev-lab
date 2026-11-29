# Introduction to Hooks

Hooks are functions that connect functional components to React features such as state and effects. They must be called consistently at the top level of a component or custom hook.

## Key points

- Hook names start with `use`.
- Call hooks at the top level, not inside loops or conditional branches.
- Built-in hooks include `useState` and `useEffect`.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [First Hook](./examples/01-state-hook.jsx) | Use a hook to remember a count. | `day-02-16-nov/02-react-hooks-introduction/01-state-hook` |
| [Simple Custom Hook](./examples/02-custom-hook.jsx) | Extract reusable toggle state into a custom hook. | `day-02-16-nov/02-react-hooks-introduction/02-custom-hook` |

## How it works

- **[First Hook](./examples/01-state-hook.jsx):** `useState(0)` creates state for this component. Clicking the button schedules the next count.
- **[Simple Custom Hook](./examples/02-custom-hook.jsx):** `useToggle` calls the built-in state hook. It returns the value and a function for changing it.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
