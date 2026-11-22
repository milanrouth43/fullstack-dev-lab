# Array methods

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./array-methods.js)

---

## Overview

Array methods express common collection operations directly: `filter()` selects items, `map()` transforms them, `find()` locates a match, and `reduce()` accumulates a result.

### Key points

- `filter()` keeps the active people; `map()` extracts their names.
- `reduce()` uses an object accumulator to count departments.
- `find()` returns the first inactive record or `undefined`.
- `some()` asks whether at least one record belongs to the API team.

## Code example

```js
const employees = [
  { id: 1, name: "Asha", department: "UI", active: true },
  { id: 2, name: "Ravi", department: "API", active: false },
  { id: 3, name: "Neha", department: "UI", active: true },
];

const activeNames = employees.filter(e => e.active).map(e => e.name);
const countByDepartment = employees.reduce((counts, { department }) => {
  counts[department] = (counts[department] ?? 0) + 1;
  return counts;
}, {});
const firstInactive = employees.find(e => !e.active);
const hasApiMember = employees.some(e => e.department === "API");

console.log(activeNames); // ['Asha', 'Neha']
console.log(countByDepartment); // { UI: 2, API: 1 }
console.log(firstInactive.name, hasApiMember); // Ravi true
console.log(employees.length); // 3; no mutation
```

**Run it:** `node 06-array-methods/array-methods.js` from the `01-javascript` directory. 

### Execution flow

1. Only Asha and Neha are active, so they appear in `activeNames`.
2. UI has two records, while API has one.
3. The first inactive person is Ravi; the API check is true.

## Implementation notes

Use stable IDs when changing records; `map`, `filter`, and `reduce` do not themselves mutate input arrays, but mutating referenced objects inside callbacks still can.


