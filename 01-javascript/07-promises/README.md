# Promises

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./promises.js)

---

## Overview

A Promise represents the eventual outcome of an asynchronous operation. Fulfillment, rejection, and finalization can be handled through `.then()`, `.catch()`, and `.finally()`.

### Key points

- `getEmployee(1)` returns a fulfilled Promise with employee data.
- Each `.then()` returns a new Promise containing its callback result.
- `.catch()` deals with rejections from earlier stages.
- `.finally()` runs after resolution or rejection without replacing a value unless it throws.

## Code example

```js
function getEmployee(id) {
  return new Promise((resolve, reject) => {
    if (id < 1) return reject(new Error("Employee id must be positive"));
    resolve({ id, name: id === 1 ? "Asha" : "New employee" });
  });
}

getEmployee(1)
  .then(employee => employee.name.toUpperCase())
  .then(name => console.log("Loaded:", name))
  .catch(error => console.error("Could not load:", error.message))
  .finally(() => console.log("Request finished"));

getEmployee(0).catch(error => console.log("Validation:", error.message));
// A Promise settles once. `.then()` returns another Promise.
```

**Run it:** `node 07-promises/promises.js` from the `01-javascript` directory. 

### Execution flow

1. The first call transforms Asha’s name to uppercase and logs `Loaded: ASHA`.
2. Its `.finally()` logs `Request finished`.
3. The call with ID 0 rejects and its own catch logs the validation message.

## Implementation notes

Never assume a Promise has a value immediately. Also remember to return nested Promises from `.then()` callbacks so errors flow through the chain.

