# useState Hook

`useState` lets a functional component remember values between renders. These examples move from a counter to toggles, controlled inputs and multiple state variables.

## Key points

- State is declared as `[value, setValue] = useState(initialValue)`.
- Call the setter to change UI state.
- Use a functional setter when the next value depends on the previous value.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Basic Counter](./examples/01-basic-counter.jsx) | Increment, decrement and reset a number. | `day-02-16-nov/03-usestate-hook/01-basic-counter` |
| [Toggle Button](./examples/02-toggle-button.jsx) | Show or hide a message with boolean state. | `day-02-16-nov/03-usestate-hook/02-toggle-button` |
| [Controlled Input](./examples/03-input-handling.jsx) | Mirror typed text using state. | `day-02-16-nov/03-usestate-hook/03-input-handling` |
| [Multiple State Variables](./examples/04-multiple-state.jsx) | Track name and email independently. | `day-02-16-nov/03-usestate-hook/04-multiple-state` |

## How it works

- **[Basic Counter](./examples/01-basic-counter.jsx):** The state starts at zero. Increase and Decrease calculate from the latest value.
- **[Toggle Button](./examples/02-toggle-button.jsx):** The state starts as false. Clicking swaps true and false.
- **[Controlled Input](./examples/03-input-handling.jsx):** The input reads its displayed value from `name`. Each keystroke calls `setName`.
- **[Multiple State Variables](./examples/04-multiple-state.jsx):** Each input has its own state variable. Typing in one field does not overwrite the other field.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
