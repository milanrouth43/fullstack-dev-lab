# Arrow functions

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./arrow-functions.js)

---

## Overview

Arrow functions provide concise callback syntax for methods such as `map()`, `filter()`, and `reduce()`. Unlike ordinary functions, they do not define their own `this` binding.

### Key points

- `score => score * 2` implicitly returns a number.
- The reducer receives a running total and the current score.
- `introduce()` uses method syntax so that `this.name` comes from the calling object.
- Arrow functions do not have their own `arguments` or `this`.

## Code example

```js
const scores = [6, 8, 9];
const doubled = scores.map(score => score * 2);
const total = scores.reduce((sum, score) => sum + score, 0);

const learner = {
  name: "Milan",
  // Method syntax gets `this` from the object used to call it.
  introduce() { return `Hello, ${this.name}`; },
};

console.log(doubled); // [12, 16, 18]
console.log(total); // 23
console.log(learner.introduce()); // Hello, Milan

// Arrow functions capture `this` from their surrounding scope;
// they are not a drop-in replacement for object methods.
```

**Run it:** `node 02-arrow-functions/arrow-functions.js` from the `01-javascript` directory. 

### Execution flow

1. `map()` converts 6, 8 and 9 into 12, 16 and 18.
2. `reduce()` starts at zero and adds the three scores to produce 23.
3. `learner.introduce()` returns a message with the learner’s name.

## Implementation notes

Do not replace every object method with an arrow function. If the method needs a dynamically bound `this`, arrow syntax is the wrong tool.

