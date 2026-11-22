# Spread and rest

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./spread-rest-operators.js)

---

## Overview

Spread expands iterable values or object properties into a new context. Rest collects remaining elements or properties. Both are frequently used for immutable React state updates.

### Key points

- Spread copies the outer employee array before appending a new member.
- Object spread creates a revised employee while keeping the old record untouched.
- A rest parameter (`...scores`) gathers any number of arguments.
- The reducer in `average()` totals all provided scores.

## Code example

```js
const original = [{ id: 1, name: "Asha" }];
const withNewMember = [...original, { id: 2, name: "Ravi" }];
const revisedFirst = { ...original[0], name: "Asha Sen" };

function average(...scores) {
  if (scores.length === 0) return 0;
  return scores.reduce((total, score) => total + score, 0) / scores.length;
}

console.log(original.length, withNewMember.length); // 1 2
console.log(revisedFirst, original[0]); // different name; original untouched
console.log(average(6, 8, 10)); // 8
// Spread copies one level; nested objects can still share references.
```

**Run it:** `node 04-spread-rest-operators/spread-rest-operators.js` from the `01-javascript` directory. 

### Execution flow

1. The original array keeps one member; `withNewMember` contains two.
2. `revisedFirst` has a different name from `original[0]`.
3. `average(6, 8, 10)` divides 24 by 3, giving 8.

## Implementation notes

Spread is shallow. Copying an object that contains an array does not copy that inner array, so nested updates need extra care.
