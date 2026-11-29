# Parent and Child Components

A parent component renders a child and supplies data through props. The child uses those inputs without owning the original data.

## Key points

- A parent can pass strings, numbers, arrays, objects or functions as props.
- The child displays its received props.
- Passing a component inside another component is composition.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Employee Card](./examples/01-employee-card.jsx) | Pass employee details from a parent into a child. | `day-03-18-nov/01-parent-child-components/01-employee-card` |
| [Nested Child Content](./examples/02-child-content.jsx) | Pass JSX into a layout component. | `day-03-18-nov/01-parent-child-components/02-child-content` |

## How it works

- **[Employee Card](./examples/01-employee-card.jsx):** The parent owns the employee object. The spread syntax passes object fields as props.
- **[Nested Child Content](./examples/02-child-content.jsx):** The parent supplies a title and nested JSX. React passes the nested elements as `children`.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
