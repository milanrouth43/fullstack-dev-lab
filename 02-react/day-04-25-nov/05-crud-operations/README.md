# CRUD Operations

CRUD means Create, Read, Update and Delete. These small exercises first use local React state.

## Key points

- Create adds a record to an array.
- Read displays the array using map.
- Update replaces matching data; Delete removes it.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-add-delete.jsx](./examples/01-add-delete.jsx) | Add a name to a list and remove a name using local state. | `day-04-25-nov/05-crud-operations/01-add-delete` |
| [02-edit-record.jsx](./examples/02-edit-record.jsx) | Update one record using a text input. | `day-04-25-nov/05-crud-operations/02-edit-record` |

## How it works

- **[01-add-delete.jsx](./examples/01-add-delete.jsx):** useState stores the list; map displays items; filter removes a selected item.
- **[02-edit-record.jsx](./examples/02-edit-record.jsx):** map creates a new array with one object updated.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
