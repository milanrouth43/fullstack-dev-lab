# Template literals

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./template-literals.js)

---

## Overview

Template literals support string interpolation, multi-line strings, and readable dynamic output using backticks and `${...}` expressions.

### Key points

- Backticks preserve newlines in the `message` string.
- `${person.name}` evaluates an expression and inserts its string result.
- The helper combines a padded numeric index with a topic title.

## Code example

```js
const person = { name: "Milan", completed: 4 };
const report = `${person.name} completed ${person.completed} topics.`;
const message = `Learning log
------------
${report}
Next up: React practice.`;

const formatTopic = (index, title) => `${index.toString().padStart(2, "0")}. ${title}`;
console.log(report);
console.log(message);
console.log(formatTopic(3, "Destructuring")); // 03. Destructuring
// ${...} is an expression, not arbitrary code statements.
```

**Run it:** `node 05-template-literals/template-literals.js` from the `01-javascript` directory. 

### Execution flow

1. `report` becomes “Milan completed 4 topics.”
2. `message` includes that report between two lines of text.
3. `formatTopic(3, ...)` creates “03. Destructuring”.

## Implementation notes

`${...}` evaluates expressions, not arbitrary statements. Never confuse template interpolation with escaping HTML from untrusted input.

