# Destructuring

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./destructuring.js)

---

## Overview

Destructuring extracts values from arrays and objects into local bindings. It supports default values, renaming, and concise function parameters.

### Key points

- `name: employeeName` renames a property while extracting it.
- `role = "Developer"` runs only when the property value is `undefined`.
- Nested `{ contact: { city } }` reads a nested object.
- Array destructuring can skip positions and provide defaults.

## Code example

```js
const employee = {
  id: 41,
  name: "Asha",
  contact: { city: "Pune" },
};

const { name: employeeName, role = "Developer", contact: { city } } = employee;
const [first, , third = "Not assigned"] = ["React", "CSS"];

function renderBadge({ name, role = "Member" }) {
  return `${name} · ${role}`;
}

console.log(employeeName, role, city); // Asha Developer Pune
console.log(first, third); // React Not assigned
console.log(renderBadge({ name: "Neha" })); // Neha · Member
// Nested destructuring needs the nested object to exist.
```

**Run it:** `node 03-destructuring/destructuring.js` from the `01-javascript` directory. 

### Execution flow

1. The first declaration creates `employeeName`, `role`, and `city`.
2. `[first, , third]` reads index 0 and index 2 while skipping index 1.
3. `renderBadge()` destructures an argument and applies its own role default.

## Implementation notes

Nested destructuring from a missing object throws. If `contact` can be absent, use a safe default object before reading `city`.


