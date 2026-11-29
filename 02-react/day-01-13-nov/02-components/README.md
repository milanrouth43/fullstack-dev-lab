# Components

Components divide an interface into smaller parts. A parent component can render child components and reuse the same child with different data.

## Key points

- Component names start with an uppercase letter.
- Keep each component focused on one piece of UI.
- Pass changing values through props rather than duplicating component code.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Header and Footer](./examples/01-simple-components.jsx) | Compose small components into one page. | `day-01-13-nov/02-components/01-simple-components` |
| [Reusable Cards](./examples/02-reusable-card.jsx) | Use one component to show multiple team members. | `day-01-13-nov/02-components/02-reusable-card` |

## How it works

- **[Header and Footer](./examples/01-simple-components.jsx):** `Header` and `Footer` each return one UI fragment. `SimpleComponents` renders both child components.
- **[Reusable Cards](./examples/02-reusable-card.jsx):** `MemberCard` is declared once. Each use passes a different name and role.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
