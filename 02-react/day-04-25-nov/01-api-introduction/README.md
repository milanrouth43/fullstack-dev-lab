# API Introduction and REST Basics

An API lets an application request or send data. REST APIs often use HTTP methods and JSON.

## Key points

- GET reads data; POST creates data; PUT/PATCH update data; DELETE removes data.
- A request has a URL and method; a response has a status and usually some data.
- JSON is a text format commonly used to exchange objects and arrays.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-http-methods.jsx](./examples/01-http-methods.jsx) | See what GET, POST, PUT, and DELETE usually mean. | `day-04-25-nov/01-api-introduction/01-http-methods` |
| [02-json-data.jsx](./examples/02-json-data.jsx) | Display an employee-shaped JavaScript object as readable JSON. | `day-04-25-nov/01-api-introduction/02-json-data` |

## How it works

- **[01-http-methods.jsx](./examples/01-http-methods.jsx):** The component stores a list of methods, then uses map to display each method.
- **[02-json-data.jsx](./examples/02-json-data.jsx):** JSON.stringify turns an object into a string; <pre> keeps its line breaks.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
