# React Router Basics — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is client-side routing?</summary>

Changing the displayed page component based on the URL without loading a separate HTML document on each click.

</details>

<details>
<summary>What does <code>BrowserRouter</code> provide?</summary>

Routing context for Link, Routes, useParams and other routing features.

</details>

<details>
<summary>What is the purpose of <code>&lt;Routes&gt;</code>?</summary>

It selects and renders the route matching the current URL.

</details>

<details>
<summary>What is the difference between <code>&lt;Link&gt;</code> and <code>&lt;a&gt;</code>?</summary>

Link navigates within the React Router application without a full document navigation.

</details>

<details>
<summary>What does <code>:id</code> mean in a route path?</summary>

It marks a dynamic segment, such as `/employees/101`.

</details>

## Code and behavior

<details>
<summary>What does <code>useParams()</code> return?</summary>

An object with the dynamic URL segment values, generally as strings.

</details>

<details>
<summary>Why compare employee IDs as strings in the example?</summary>

URL parameters are strings, and the example data stores its IDs as strings.

</details>

<details>
<summary>Why is <code>path=&quot;*&quot;</code> included?</summary>

It displays a fallback for unmatched URLs.

</details>

<details>
<summary>Can two BrowserRouters be nested?</summary>

No. Use one router for a given routing tree; these examples include their own router because the topic runner does not wrap them.

</details>

<details>
<summary>Does changing the URL with Link reload the page?</summary>

Normally no. React Router updates the history and renders the matching component.

</details>

<details>
<summary>Walk through <code>01-basic-routes.jsx</code> from start to finish.</summary>

BrowserRouter watches the URL. Link changes the URL without a document reload. Routes displays Home or About based on the path.

</details>

<details>
<summary>Walk through <code>02-route-parameters.jsx</code> from start to finish.</summary>

The route pattern accepts a dynamic `:id` segment. useParams reads the ID as a string. The component finds the employee and shows the matching details or a not-found message.

</details>
