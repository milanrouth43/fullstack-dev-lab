# React Fundamentals — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What problem does React solve?</summary>

It helps build interfaces from reusable components and updates the rendered output when component state or props change.

</details>

<details>
<summary>What is a React component?</summary>

A function or class that describes part of the user interface. These examples use functions that return JSX.

</details>

<details>
<summary>Why is <code>HelloReact</code> capitalized?</summary>

React treats capitalized JSX tags as custom components; lowercase tags such as `<h1>` refer to built-in HTML elements.

</details>

<details>
<summary>Is React the same as HTML?</summary>

No. JSX resembles HTML, but it is processed as JavaScript and describes what React should render.

</details>

## Code and behavior

<details>
<summary>What renders the application into the web page?</summary>

`ReactDOM.createRoot(document.getElementById("root")).render(<App />)` in `src/main.jsx`.

</details>

<details>
<summary>What does <code>{learner}</code> do in JSX?</summary>

It evaluates the JavaScript variable `learner` and inserts its value in the rendered text.

</details>

<details>
<summary>Does changing a plain variable automatically trigger a re-render?</summary>

No. React re-renders in response to state updates, changed props from a parent, or other render triggers.

</details>

<details>
<summary>What is the difference between a component and an element?</summary>

A component is the function defining UI behavior; an element is the description produced by JSX such as `<HelloReact />`.

</details>

<details>
<summary>Walk through <code>01-hello-react.jsx</code> from start to finish.</summary>

The component is a JavaScript function. The return value is JSX. React displays the heading and paragraph inside the root element.

</details>

<details>
<summary>Walk through <code>02-dynamic-greeting.jsx</code> from start to finish.</summary>

Variables hold the name and topic. The expressions in braces read those variables. Changing the values and saving the file updates the output in Vite.

</details>
