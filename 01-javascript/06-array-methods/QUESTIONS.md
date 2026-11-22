# Array methods — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./array-methods.js)

---

### When is `map()` the appropriate array method?

Use `map()` when every input item needs a corresponding transformed output. The resulting array has the same length as the source.

### What makes `filter()` different?

It keeps only items whose callback returns a truthy value, so the resulting array may be shorter.

### What does `find()` return when no employee matches?

`undefined`. Code that reads `.name` should check for a missing result first.

### Why provide `{}` as the initial value to `reduce()`?

The calculation builds an object of department counts. The initial object gives the accumulator the correct shape and handles an empty array.

### Would `forEach()` return `activeNames`?

No. `forEach()` returns `undefined` and is intended for side effects. `map()` returns collected callback results.

### Does `filter()` mutate the employee list?

No. It creates a new array containing references to matching records; the original array length stays three.

### What does `some()` short-circuit on?

It stops as soon as the callback finds a truthy result and returns `true` without checking later elements.

### What happens to `countByDepartment` if a second API employee is added?

The reducer increments the `API` property twice, giving `{ UI: 2, API: 2 }` if no other data changes.
