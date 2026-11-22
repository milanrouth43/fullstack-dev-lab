# ES6+ fundamentals — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./es6-fundamentals.js)

---

### What is the difference between ES6 and ES6+?

ES6 is ECMAScript 2015; ES6+ is an informal name for that release and later JavaScript language features. It is useful shorthand, not a separate runtime mode.

### Why does `filter().map()` work here?

`filter()` returns an array with the two active records, and `map()` transforms each remaining record into a label. Both methods return new arrays, so the original input remains unchanged.

### What does `({ name, team }) => ...` do?

It destructures each object parameter. This is equivalent to taking an employee argument and reading `employee.name` and `employee.team` inside the function.

### Why do the two arrays have different lengths?

Spread creates `nextEmployees` with the existing three references followed by one new object. The original `employees` array is not pushed into or reassigned.

### Does `const employees` prevent updates to employee records?

No. `const` prevents reassignment of the binding; an array and its nested objects can still be mutated. Prefer immutable updates in React to make changes visible and predictable.

### What is `totals[team] ?? 0` guarding against?

If a team key does not yet exist, its value is `undefined`, so `??` uses zero. An existing count of `0` remains valid, unlike careless use of `||` when falsy values matter.

### What changes when the same employee is appended twice?

The count for that person's team increases twice because the array holds two entries. The example is counting records, not deduplicating employee IDs.

### What is the execution order of this program?

Read `employees` first, then `activeLabels`, then `nextEmployees`, and finally the reducer. Each variable depends on the one above it, so logging intermediate arrays makes the transformation obvious.
