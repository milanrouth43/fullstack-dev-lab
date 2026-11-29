# Props

Props are inputs passed from a parent component to a child. They allow the same component layout to display different information.

## Key points

- Props travel from parent to child.
- A child should not mutate the props it receives.
- Default values help when optional props are missing.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Passing Props](./examples/01-basic-props.jsx) | Pass name and department to a card. | `day-01-13-nov/04-props/01-basic-props` |
| [Optional Props](./examples/02-default-props.jsx) | Give an optional role a default value. | `day-01-13-nov/04-props/02-default-props` |
| [Children Prop](./examples/03-children-prop.jsx) | Wrap different content in the same container. | `day-01-13-nov/04-props/03-children-prop` |

## How it works

- **[Passing Props](./examples/01-basic-props.jsx):** The parent supplies `name` and `department` attributes. The child receives them as props.
- **[Optional Props](./examples/02-default-props.jsx):** Asha receives the role from the parent. Neha does not pass a role, so the default is used.
- **[Children Prop](./examples/03-children-prop.jsx):** Nested JSX is passed through the special `children` prop. Panel renders the title and then the supplied content.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
