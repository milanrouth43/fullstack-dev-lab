# JavaScript modules

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./demo.js)  ·  [Exported helpers](./modules.js)

---

## Overview

ECMAScript modules make dependencies explicit with `import` and `export`. Named exports are useful for reusable helpers with focused responsibilities.

### Key points

- `modules.js` exports two functions and one constant.
- `demo.js` imports only the names it uses.
- Each import path is resolved relative to the importing file.
- `01-javascript/package.json` enables ES module syntax for Node.js.

## Code example

```js
import { formatEmployee, defaultDepartment } from "./modules.js";

const employee = { name: "  Asha   Sen ", department: defaultDepartment };
console.log(formatEmployee(employee)); // Asha Sen (General)
```

**Run it:** `node 09-modules/demo.js` from the `01-javascript` directory. 

### Execution flow

1. The demo imports `formatEmployee` and the default department.
2. The formatter calls `normalizeName()` to trim and collapse internal whitespace.
3. Running `node 09-modules/demo.js` prints `Asha Sen (General)`.

## Implementation notes

Named exports require the exact exported name unless explicitly aliased. A missing `.js` extension can also fail in Node’s native ESM resolution.

