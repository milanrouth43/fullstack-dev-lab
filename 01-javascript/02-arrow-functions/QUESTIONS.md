# Arrow functions — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./arrow-functions.js)

---

### What does an arrow function return when there are no braces?

Its expression result. For example, `x => x * 2` returns the multiplication result automatically.

### What changes when braces are added to the body?

A block body needs an explicit `return` for a value. Without it, a `map()` callback returns `undefined` for each item.

### Why does `score => score * 2` work inside `map()`?

`map()` invokes the callback for each array element, passes that element as `score`, and collects each returned value in a new array.

### How is arrow-function `this` determined?

It is captured lexically from the surrounding scope. Calling the arrow with `.call()` cannot give it a different `this`.

### Why does the example use a normal method for `introduce()`?

Method call syntax lets `this` refer to `learner`. An arrow assigned as an object property would not gain that object as its `this`.

### Can arrow functions be constructors?

No. They cannot be used with `new` and do not have their own `prototype` for construction.

### What happens if the reducer starts with `10` instead of `0`?

The total would become `33` instead of `23` because `reduce()` begins accumulation from the provided initial value.

### How does an arrow function implicitly return an object literal?

Wrap it in parentheses, such as `name => ({ name })`. Otherwise the braces are interpreted as a function block.
