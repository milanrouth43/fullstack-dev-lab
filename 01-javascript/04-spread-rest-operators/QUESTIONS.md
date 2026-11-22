# Spread and rest — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./spread-rest-operators.js)

---

### How can the same `...` syntax mean two things?

In a call or literal it is spread: values are expanded. In a parameter or destructuring position it is rest: remaining values are collected.

### Why does `[...original, newMember]` not mutate `original`?

It allocates a new array containing references copied from the original plus the new item. No `.push()` is called on `original`.

### Does `{ ...employee }` clone nested arrays too?

No. The outer object is new, but nested arrays and objects are still shared references unless copied separately.

### What value does `average()` return with no scores?

`0`, because the code checks the zero-length case before dividing, avoiding `NaN` from `0 / 0`.

### Is it safe to change `revisedFirst.name`?

Yes with respect to `original[0].name`, because object spread created a different outer object for the copied properties.

### How can an array item be updated without mutating the original array?

Use `map()` to return `{ ...item, name: "Updated" }` only for the matching ID and return the original object for the other items.

### Can a rest parameter appear before another parameter?

No. A rest parameter must be last in a function parameter list, because it collects the remaining arguments.

### What will `average(6, 8, 10)` print?

`8`. Rest produces `[6, 8, 10]`, reduce returns `24`, and the length is `3`.
