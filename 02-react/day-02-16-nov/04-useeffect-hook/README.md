# useEffect Hook

`useEffect` synchronizes a component with something outside React, such as the document title, a timer or a network request. It runs after React commits a render.

## Key points

- The effect callback runs after rendering, according to its dependencies.
- A cleanup function stops work when dependencies change or the component unmounts.
- Fetching data usually needs loading, error and cancellation handling.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Document Title](./examples/01-document-title.jsx) | Update the browser tab title when a number changes. | `day-02-16-nov/04-useeffect-hook/01-document-title` |
| [Interval and Cleanup](./examples/02-interval-cleanup.jsx) | A ticking timer that cleans up after itself. | `day-02-16-nov/04-useeffect-hook/02-interval-cleanup` |
| [Fetch from a Public API](./examples/03-fetch-user.jsx) | Fetch a user and display loading, success or error. | `day-02-16-nov/04-useeffect-hook/03-fetch-user` |

## How it works

- **[Document Title](./examples/01-document-title.jsx):** The component renders the counter. The effect sets the browser title after rendering.
- **[Interval and Cleanup](./examples/02-interval-cleanup.jsx):** The effect creates an interval when running is true. Every second the interval increments state.
- **[Fetch from a Public API](./examples/03-fetch-user.jsx):** The effect sends an HTTP request after mount. The UI initially shows a loading message.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
