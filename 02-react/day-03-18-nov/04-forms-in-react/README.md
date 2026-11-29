# Forms in React

React forms usually use controlled inputs: input values are stored in state and changed through event handlers. A submit handler can validate the values before using them.

## Key points

- `value` and `onChange` keep the input synchronized with state.
- Prevent the browser’s default form submission when handling it in React.
- Validate trimmed values and display specific error messages.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Basic Form](./examples/01-name-form.jsx) | Read and display a submitted name. | `day-03-18-nov/04-forms-in-react/01-name-form` |
| [Employee Registration](./examples/02-registration-form.jsx) | Validate name, email and department. | `day-03-18-nov/04-forms-in-react/02-registration-form` |
| [Select and Checkbox](./examples/03-select-checkbox.jsx) | Handle different input types in one form. | `day-03-18-nov/04-forms-in-react/03-select-checkbox` |

## How it works

- **[Basic Form](./examples/01-name-form.jsx):** Typing updates name state. Submit prevents the page from reloading.
- **[Employee Registration](./examples/02-registration-form.jsx):** Each field is stored in one form state object. On submit, validation creates an errors object.
- **[Select and Checkbox](./examples/03-select-checkbox.jsx):** The select reads its value from state. The checkbox uses `checked` and `event.target.checked`.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
