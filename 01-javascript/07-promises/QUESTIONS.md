# Promises — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./promises.js)

---

### What are the three states of a Promise?

Pending, fulfilled, and rejected. A settled Promise is either fulfilled or rejected and cannot change state afterward.

### What does `.then(employee => employee.name.toUpperCase())` return?

A new Promise that fulfills with the uppercase string if the callback succeeds, or rejects if the callback throws.

### When does `.catch()` run?

When a Promise earlier in that chain rejects or a callback throws. It can also return a recovery value to continue the chain.

### Will `.finally()` receive the employee value?

No. Its callback receives no fulfillment value or rejection reason; use it for cleanup that does not depend on the result.

### Does creating a Promise make JavaScript multithreaded?

No. Promises coordinate asynchronous completion; they do not automatically create another JavaScript thread.

### Why is `return reject(...)` used in the constructor?

It exits the executor function after rejecting so execution cannot continue to the `resolve()` line. The Promise would only settle once, but returning keeps the control flow clear.

### What gets logged for `getEmployee(0)`?

The rejection handler logs `Validation: Employee id must be positive`, because the guard rejects nonpositive IDs.

### What common mistake breaks error propagation in `.then()`?

Starting an asynchronous operation inside a callback without returning its Promise. The outer chain can finish before that inner operation and may not see its rejection.
