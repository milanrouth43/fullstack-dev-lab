# Async / await — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./async-await.js)

---

### What does marking a function `async` change?

Its return value is always wrapped in a Promise, even if the function returns a plain string or `null`.

### What happens if an awaited Promise rejects?

The `await` expression throws inside the async function, so the nearest matching `catch` can handle it.

### Why does the second log happen after data is loaded?

`main()` awaits `loadEmployee(1)` before calling its last `console.log`, so it waits for the formatted result.

### Does `await` pause all JavaScript execution?

No. It pauses continuation of that async function and allows the event loop to handle other work.

### When is `Promise.all()` useful?

For independent asynchronous tasks that can proceed concurrently. It resolves when all succeed and rejects if one rejects.

### What happens if `loadEmployee()` catches an error and returns `null`?

Its Promise fulfills with `null`; callers will not see a rejection unless they handle the missing result explicitly.

### Can `await` be used outside an async function?

Top-level await is allowed in JavaScript modules supported by the runtime, but not in traditional scripts. Within code, `await` is normally used inside an async function.

### What order do the messages appear in the provided example?

First `Starting request`; after the Promise resolves, `Loaded: 1: Asha`. The awaited call controls that order.
