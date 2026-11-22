# JavaScript modules — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./demo.js)

---

### How is a named export imported?

Use braces with the exported identifier, such as `import { formatEmployee } from "./modules.js"`. The named export must exist.

### Can a module have multiple named exports?

Yes. This example exports two functions and a constant that consumers can import separately.

### What is the difference between default and named exports?

A module can have one default export imported without braces and any number of named exports imported using braces; this example uses named exports only.

### Why do the two files not need global variables?

Modules have their own scope. Import/export provides explicit access without adding identifiers to the global object.

### Why does the import path include `.js`?

Node’s native ES module resolver requires an explicit file extension for relative file imports in this setup.

### What does `normalizeName()` do to two spaces between words?

It trims outer whitespace, then replaces runs of whitespace with one space, so `Asha   Sen` becomes `Asha Sen`.

### What command runs this example?

From `01-javascript`, run `node 09-modules/demo.js`. The local package configuration sets `type` to `module` for `.js` files.

### Can an import be given a different local name?

Yes. `import { formatEmployee as format } from "./modules.js"` binds the exported function under the local name `format`.
