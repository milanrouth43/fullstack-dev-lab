# Async / await

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./async-await.js)

---

## Overview

`async`/`await` provides readable syntax for Promise-based operations. It supports sequential execution and familiar `try`/`catch` error handling while remaining asynchronous.

### Key points

- An `async` function always returns a Promise.
- `await getEmployee(id)` unwraps the eventual resolved value inside the function.
- `try/catch` handles a rejection from the awaited Promise.
- The outer `main()` has its own catch for unexpected failures.

## Code example

```js
function getEmployee(id) {
  return Promise.resolve({ id, name: "Asha" });
}

async function loadEmployee(id) {
  try {
    const employee = await getEmployee(id);
    return `${employee.id}: ${employee.name}`;
  } catch (error) {
    console.error("Could not load employee:", error.message);
    return null;
  }
}

async function main() {
  console.log("Starting request");
  const result = await loadEmployee(1);
  console.log("Loaded:", result);
}

main().catch(console.error);
// Await suspends this async function, not the JavaScript thread.
```

**Run it:** `node 08-async-await/async-await.js` from the `01-javascript` directory. 

### Execution flow

1. `main()` logs `Starting request` first.
2. `loadEmployee(1)` waits for employee data and returns a formatted string.
3. The last log is `Loaded: 1: Asha`.

## Implementation notes

Await does not block the entire JavaScript thread. Sequential awaits can unnecessarily slow independent tasks; use `Promise.all()` when operations can run together.

