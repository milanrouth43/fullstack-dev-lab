# Component Lifecycle

A component mounts when it appears, updates when its inputs change, and unmounts when it is removed. Effects let functional components synchronize with external systems during that lifecycle.

## Key points

- Render should stay free from side effects.
- `useEffect` can set up work after rendering.
- Return a cleanup function for timers, subscriptions and other ongoing work.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [Mount and Unmount](./examples/01-mount-unmount.jsx) | Show and remove a child component. | `day-01-13-nov/07-component-lifecycle/01-mount-unmount` |
| [Timer Cleanup](./examples/02-live-clock.jsx) | Start an interval and stop it when the component disappears. | `day-01-13-nov/07-component-lifecycle/02-live-clock` |

## How it works

- **[Mount and Unmount](./examples/01-mount-unmount.jsx):** The child mounts when shown. Its effect writes a message to the browser console.
- **[Timer Cleanup](./examples/02-live-clock.jsx):** The effect starts an interval when Clock mounts. Each tick updates the displayed time.

To run an example, set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to its ID.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
