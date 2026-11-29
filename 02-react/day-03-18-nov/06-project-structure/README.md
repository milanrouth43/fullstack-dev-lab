# Project Structure Best Practices

As a React application grows, split responsibilities into clear files. Components display UI, pages organize screens, services handle data access, and utilities hold reusable pure functions.

## Key points

- Use predictable file names and small component responsibilities.
- Separate data or helper logic when it is used in multiple places.
- Keep topic examples focused; use separate folders for larger applications.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Single-File Component](./examples/01-one-file-example.jsx) | A small example that does not need extra folders. | `day-03-18-nov/06-project-structure/01-one-file-example` |
| [Separate Data Module](./examples/02-imported-data.jsx) | Read employee data from a separate JavaScript module. | `day-03-18-nov/06-project-structure/02-imported-data` |

## How it works

- **[Single-File Component](./examples/01-one-file-example.jsx):** The example uses two related components in one file. This is acceptable while the UI is small.
- **[Separate Data Module](./examples/02-imported-data.jsx):** The array lives in a separate team-data.js file. The component imports the data it needs.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
