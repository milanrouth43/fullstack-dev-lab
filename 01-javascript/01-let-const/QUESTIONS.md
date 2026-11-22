# let and const — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./let-const.js)

---

### What does `const` actually prevent?

Reassigning the variable to a different value. The object or array stored in the binding may still be mutated unless you apply separate protections.

### Why is `completedCount` declared with `let`?

`completedCount += 1` reassigns the number. A `const` binding would throw when that line tries to assign again.

### Can the array inside a `const` variable grow?

Yes. Calling `.push()` modifies the same array object; the variable still refers to the same array.

### How is `let` different from `var` in a loop?

`let` is block-scoped and gets a new binding per loop iteration when appropriate. `var` is function-scoped and can cause closures to share one loop variable.

### What is the temporal dead zone?

The interval between entering a block and executing a `let` or `const` declaration. Referencing that binding there throws rather than returning `undefined`.

### Does `const` guarantee deep immutability?

No. Even `Object.freeze()` is shallow. Nested objects require their own handling when immutability matters.

### What is the final `completedCount` in the source file?

`1`, because the loop visits the original single topic before `React` is appended afterward.

### Why can't the code read `session` after the `if` block?

Its lexical scope ends at the closing brace of the `if`. Moving a console log outside that block produces a `ReferenceError`.
