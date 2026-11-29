# API Introduction and REST Basics — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>What is an API?</summary>

An API is a way for one program to ask another program for information or an action.

</details>

<details>
<summary>What is a REST API?</summary>

A web API commonly organized around resources and HTTP methods such as GET and POST.

</details>

<details>
<summary>What does GET normally do?</summary>

Requests data without asking to change it.

</details>

<details>
<summary>What does a 404 response mean?</summary>

The requested resource was not found.

</details>

<details>
<summary>Is JSON the same as a JavaScript object?</summary>

No. JSON is a text format. JSON.parse converts JSON text into JavaScript data.

</details>

## Code and behavior

<details>
<summary>What happens in 01-http-methods.jsx?</summary>

The component stores a list of methods, then uses map to display each method.

Source: [01-http-methods.jsx](./examples/01-http-methods.jsx)

</details>

<details>
<summary>What happens in 02-json-data.jsx?</summary>

JSON.stringify turns an object into a string; <pre> keeps its line breaks.

Source: [02-json-data.jsx](./examples/02-json-data.jsx)

</details>
