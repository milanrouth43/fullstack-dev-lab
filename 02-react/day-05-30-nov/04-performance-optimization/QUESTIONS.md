# React Performance Optimization — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts and behavior

<details>
<summary>What causes a React component to render again?</summary>

Changes to its own state, its context, or a parent rendering can cause another render.

</details>

<details>
<summary>What does React.memo do?</summary>

It lets React skip a component render when the props compare equal.

</details>

<details>
<summary>Does memo stop every re-render?</summary>

No. A memoized component still updates when its own state or consumed context changes.

</details>

<details>
<summary>What does useMemo return?</summary>

The cached result of a calculation.

</details>

<details>
<summary>Why is search in the useMemo dependency array?</summary>

The filtered result depends on search, so React must recalculate when search changes.

</details>

<details>
<summary>What does useCallback return?</summary>

A cached function reference.

</details>

<details>
<summary>How is useCallback different from useMemo?</summary>

useCallback caches a function; useMemo caches a calculation result.

</details>

<details>
<summary>Why is memo used with useCallback in this example?</summary>

The memoized child can compare the stable callback prop across parent renders.

</details>

<details>
<summary>How can these examples be inspected?</summary>

Open the browser developer console and watch when the example log statements appear.

</details>

<details>
<summary>Should every component use memoization?</summary>

No. It adds complexity and is most useful when unnecessary rendering or calculations are measurable.

</details>

## Example walkthroughs

<details>
<summary>How does 01-react-memo.jsx work?</summary>

The parent counter changes. EmployeeCard has the same name prop, so memo can skip its render.

Source: [01-react-memo.jsx](./examples/01-react-memo.jsx)

</details>

<details>
<summary>How does 02-usememo.jsx work?</summary>

useMemo recalculates the filtered list when search changes, not when an unrelated counter changes.

Source: [02-usememo.jsx](./examples/02-usememo.jsx)

</details>

<details>
<summary>How does 03-usecallback.jsx work?</summary>

useCallback keeps selectEmployee stable so ActionButton can skip unnecessary renders.

Source: [03-usecallback.jsx](./examples/03-usecallback.jsx)

</details>
