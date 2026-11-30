# React Performance Optimization

React can render components again when state or props change. memo, useMemo, and useCallback help avoid unnecessary work in selected situations.

## Key points

- A parent re-render can also cause its children to render.
- React.memo can skip a child render when props are unchanged.
- useMemo caches a calculated value until its dependencies change.
- useCallback keeps a function reference stable until dependencies change.

## Examples

| File | Description | Example ID |
| --- | --- | --- |
| [01-react-memo.jsx](./examples/01-react-memo.jsx) | Observe when a memoized employee card renders. | `day-05-30-nov/04-performance-optimization/01-react-memo` |
| [02-usememo.jsx](./examples/02-usememo.jsx) | Filter an employee list when the search text changes. | `day-05-30-nov/04-performance-optimization/02-usememo` |
| [03-usecallback.jsx](./examples/03-usecallback.jsx) | Pass a stable click handler to a memoized child. | `day-05-30-nov/04-performance-optimization/03-usecallback` |

## How it works

- **[01-react-memo.jsx](./examples/01-react-memo.jsx)** — The parent counter changes. EmployeeCard has the same name prop, so memo can skip its render.
- **[02-usememo.jsx](./examples/02-usememo.jsx)** — useMemo recalculates the filtered list when search changes, not when an unrelated counter changes.
- **[03-usecallback.jsx](./examples/03-usecallback.jsx)** — useCallback keeps selectEmployee stable so ActionButton can skip unnecessary renders.

Set `selectedExample` in [`src/App.jsx`](../../src/App.jsx) to an example ID from the table.

[Questions and answers](./QUESTIONS.md) · [Day overview](../README.md)
