# Lists and Keys

React renders repeated elements from arrays with `map`. A stable key identifies each item across changes, helping React preserve the right elements.

## Key points

- Use `array.map(...)` to produce repeated elements.
- Use a unique stable identifier for `key`.
- Filtering an array before mapping is often clearer than conditional logic inside every item.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Render a List](./examples/01-render-names.jsx) | Display a list of names. | `day-02-16-nov/06-lists-and-keys/01-render-names` |
| [Product Cards](./examples/02-product-cards.jsx) | Repeat a component for multiple products. | `day-02-16-nov/06-lists-and-keys/02-product-cards` |
| [Filter a List](./examples/03-filtered-list.jsx) | Show only selected departments. | `day-02-16-nov/06-lists-and-keys/03-filtered-list` |

## How it works

- **[Render a List](./examples/01-render-names.jsx):** map creates one list element for each array item. `key={person.id}` gives each item a stable identity.
- **[Product Cards](./examples/02-product-cards.jsx):** The array contains two products. The map creates two ProductCard elements.
- **[Filter a List](./examples/03-filtered-list.jsx):** The selected department is state. filter returns matching employees.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
