# let and const

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./let-const.js)

---

## Overview

`let` and `const` create block-scoped bindings. The key distinction is reassignment: `const` prevents rebinding, not mutation of an object stored in the binding.

### Key points

- `completedCount` is reassigned, so `let` is appropriate.
- The `for...of` variable is a fresh `const` binding for each iteration.
- `learner.topics.push()` changes the contents of the array without reassigning `learner`.
- A binding declared inside a block is not visible outside it.

## Code example

```js
const learner = { name: "Milan", topics: ["JavaScript"] };
let completedCount = 0;

for (const topic of learner.topics) {
  completedCount += 1;
  console.log(`Completed: ${topic}`);
}

// const protects the binding, not the contents of an object.
learner.topics.push("React");
console.log(completedCount); // 1
console.log(learner.topics); // ['JavaScript', 'React']

if (true) {
  const session = "ES6 practice";
  console.log(session);
}
// session is not available here: it was block-scoped.
```

**Run it:** `node 01-let-const/let-const.js` from the `01-javascript` directory. 

### Execution flow

1. The loop executes once because the array initially contains only `JavaScript`.
2. `completedCount` becomes `1`.
3. The push adds `React` to the topics array.
4. `session` is logged within its block; using it below would throw a `ReferenceError`.

## Implementation notes

A `const` object is **not immutable**. Also, accessing `let` or `const` before its declaration triggers the temporal dead zone.

