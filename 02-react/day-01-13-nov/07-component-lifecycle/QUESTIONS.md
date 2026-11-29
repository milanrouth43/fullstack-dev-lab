# Component Lifecycle — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What does mounting mean?</summary>

React inserts a component into the rendered UI.

</details>

<details>
<summary>What does unmounting mean?</summary>

React removes the component from the rendered UI.

</details>

<details>
<summary>When does an effect with <code>[]</code> normally run?</summary>

After the initial mount, with cleanup on unmount; React Strict Mode may repeat setup and cleanup in development.

</details>

<details>
<summary>Why does the timer example return <code>clearInterval(timerId)</code>?</summary>

To stop the interval after the component unmounts.

</details>

## Code and behavior

<details>
<summary>What can happen if a timer is never cleaned up?</summary>

It may continue running unnecessarily after the component disappears.

</details>

<details>
<summary>Why is a console effect sometimes logged twice during development?</summary>

React Strict Mode can run an extra setup/cleanup cycle to check that effects clean up correctly.

</details>

<details>
<summary>Should an effect be used for every calculation?</summary>

No. Values derived from props and state can usually be calculated directly during render.

</details>

<details>
<summary>What causes the child to unmount in <code>MountUnmount</code>?</summary>

When `visible` becomes false, React stops rendering `<StatusMessage />`.

</details>

<details>
<summary>Walk through <code>01-mount-unmount.jsx</code> from start to finish.</summary>

The child mounts when shown. Its effect writes a message to the browser console. Hiding the child triggers the effect cleanup. Development Strict Mode may run an extra setup/cleanup cycle to expose bugs.

</details>

<details>
<summary>Walk through <code>02-live-clock.jsx</code> from start to finish.</summary>

The effect starts an interval when Clock mounts. Each tick updates the displayed time. Unmounting Clock clears the interval to avoid unnecessary work.

</details>
