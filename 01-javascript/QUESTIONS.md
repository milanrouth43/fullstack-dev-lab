# JavaScript · cross-topic revision

[← JavaScript notes](./README.md)

Questions connecting the JavaScript topics, including features commonly used together in React.

### Why does `const` work with `arr.map()` even though it returns a new array?

`const` stops reassignment of the original binding. Calling `arr.map()` creates another array and stores it in a different binding; the original variable never needs to be reassigned.

### What is the difference between `map()`, `filter()`, and `reduce()` in one sentence each?

`map()` transforms every entry, `filter()` selects some entries, and `reduce()` accumulates entries into one result (a number, object, array, or anything else).

### Why does React code often use `[...items, newItem]`?

It creates a new outer array while preserving existing items. React state should be updated with new references rather than mutating the previous array with `push()`.

### Why is spread not enough for deeply nested state?

`{ ...oldState }` copies only the top-level object. Nested objects remain shared; update each changed nested level explicitly.

### How does `({ name }) => name` combine two features?

Arrow function syntax defines a callback, and destructuring extracts `name` from the parameter object. This pattern is common in `map()` calls and component props.

### What does a reducer need to count items by category?

An initial accumulator object, a category key for each record, and a rule to increment that key: `counts[key] = (counts[key] ?? 0) + 1`.

### Why does `.then()` not immediately return the settled value?

It registers a handler for a future settlement and returns a new Promise. The asynchronous result is only available inside the chain or through `await`.

### How does a rejection move through a Promise chain?

It skips fulfillment handlers until it reaches a rejection handler. If a `.then()` callback throws, that also turns the returned Promise into a rejection.

### When is `try/catch` useful with `await`?

When an awaited Promise may reject. The rejection becomes a thrown error inside the async function and can be handled in the catch block.

### Why does an `async` function return a Promise even with `return 5`?

The `async` keyword wraps its returned value as a fulfilled Promise, so callers await or chain it rather than treating it as an immediate synchronous result.

### How is a named import different from a default import?

Named imports use exported identifiers in braces, possibly with aliases. A default import has no braces and can choose a local name.

### How is the module example executed?

From `01-javascript`, run `node 09-modules/demo.js`. The demo imports named helpers from `modules.js`; the package's `type` setting enables ESM.

### Why might an arrow function be the wrong choice for an object method?

Arrow functions capture their `this` lexically instead of receiving it from the calling object, so they can surprise you when a method expects `this.name`.

### How can unexpected array method results be debugged?

Log the input, each callback result, and the final output. For `reduce()`, log the accumulator and current item so the progression becomes visible.

### What JavaScript skills show up directly in the Employee Directory?

Destructuring props, spreading state objects and arrays, filtering employee records, mapping employee cards, template literals for searches, Promises for mock loading, and named imports across files.
