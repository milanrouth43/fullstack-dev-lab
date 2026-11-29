# JSX

JSX lets JavaScript code describe HTML-like elements. Curly braces embed expressions, attributes often use camelCase, and elements must be properly closed.

## Key points

- Use `{}` for JavaScript expressions inside JSX.
- Use `className` instead of `class` and `htmlFor` instead of `for`.
- JSX expressions can be computed values but not statements such as a bare `if`.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [JSX Expressions](./examples/01-expressions.jsx) | Show calculated values inside JSX. | `day-01-13-nov/03-jsx/01-expressions` |
| [JSX Attributes](./examples/02-attributes.jsx) | Set a class name, accessible label and inline style. | `day-01-13-nov/03-jsx/02-attributes` |

## How it works

- **[JSX Expressions](./examples/01-expressions.jsx):** JavaScript calculates `price * quantity` as 750. Braces insert that result into the JSX.
- **[JSX Attributes](./examples/02-attributes.jsx):** `className` sets a CSS class. `htmlFor` associates the label with the input ID.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
