# Destructuring — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./destructuring.js)

---

### What does `name: employeeName` mean?

Read the `name` property and store its value in a local variable named `employeeName`. It does not rename the property on the original object.

### When is a destructuring default used?

When the extracted value is `undefined`, including when the property is absent. `null`, `0`, and `false` do not trigger that default.

### Why is `third` equal to `Not assigned`?

The source array has no value at index 2. The skipped index 1 does not fill it, so the fallback is used.

### Does destructuring copy a nested object?

No. Extracting a nested reference still points at the same object unless you create a separate copy.

### What can go wrong with `{ contact: { city } }`?

If `contact` is missing or `null`, trying to read `city` throws. Use guarded access or a default when the shape is uncertain.

### How are renaming and default values combined in destructuring?

`const { role: jobTitle = "Member" } = employee;` reads `role`, stores it in `jobTitle`, and uses the fallback when the property is `undefined`.

### What exactly does `renderBadge({ name: "Neha" })` return?

`Neha · Member`, because the function parameter extracts the name and supplies `Member` for the absent role.

### How can destructuring improve component props?

A component can declare `function Card({ name, role })`, making its required inputs visible and avoiding repeated `props.name` access.
