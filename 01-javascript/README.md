# 01 · JavaScript

[← Home](../README.md) · [Combined revision questions](./QUESTIONS.md)

The ES6+ section introduces modern JavaScript syntax, common array operations, asynchronous programming, and modules. Each topic includes a runnable Node.js example and corresponding questions with answers.

## Topic notes

| # | Topic | Revision |
| ---: | :--- | :--- |
| 01 | [ES6+ fundamentals](./00-es6-fundamentals/) | [Questions](./00-es6-fundamentals/QUESTIONS.md) |
| 02 | [let / const](./01-let-const/) | [Questions](./01-let-const/QUESTIONS.md) |
| 03 | [Arrow functions](./02-arrow-functions/) | [Questions](./02-arrow-functions/QUESTIONS.md) |
| 04 | [Destructuring](./03-destructuring/) | [Questions](./03-destructuring/QUESTIONS.md) |
| 05 | [Spread and rest](./04-spread-rest-operators/) | [Questions](./04-spread-rest-operators/QUESTIONS.md) |
| 06 | [Template literals](./05-template-literals/) | [Questions](./05-template-literals/QUESTIONS.md) |
| 07 | [Array methods](./06-array-methods/) | [Questions](./06-array-methods/QUESTIONS.md) |
| 08 | [Promises](./07-promises/) | [Questions](./07-promises/QUESTIONS.md) |
| 09 | [Async / await](./08-async-await/) | [Questions](./08-async-await/QUESTIONS.md) |
| 10 | [Modules](./09-modules/) | [Questions](./09-modules/QUESTIONS.md) |

## Running these examples

From this folder:

```bash
node 00-es6-fundamentals/es6-fundamentals.js
node 01-let-const/let-const.js
node 06-array-methods/array-methods.js
node 09-modules/demo.js
```

The module example has **two** files: `modules.js` exports helpers, and `demo.js` imports and runs them. The package file sets `"type": "module"` so Node treats `.js` files as ECMAScript modules.

## Connections to React

- **Destructuring + props:** `function Card({ name })` is just parameter destructuring.
- **Spread + state:** copying an array before adding a record avoids modifying the previous React state array.
- **`map()` + keys:** React turns data collections into a list of elements.
- **Promises + effects:** asynchronous work is easier to manage when loading, error, and cleanup are explicit.


