# Template literals — questions & answers

[← Topic notes](./README.md)  ·  [Source code](./template-literals.js)

---

### How are template literals different from quoted strings?

They use backticks and allow interpolation and literal line breaks. Ordinary single- or double-quoted strings require concatenation or escape sequences for those tasks.

### What can go inside `${...}`?

Any JavaScript expression, such as property access, arithmetic, or a function call, whose result can be converted to a string.

### Why are the line breaks preserved in `message`?

The backtick-delimited source literally spans multiple lines. JavaScript keeps those newline characters in the resulting string.

### Does a template literal automatically sanitize user input?

No. It is string formatting, not HTML escaping. Rendering untrusted content into HTML still needs the appropriate safety mechanism.

### How does `padStart(2, "0")` work?

It converts the number to a string, then pads it to at least two characters from the left with zeros.

### What happens if `${person.completed}` is a number?

JavaScript converts the number to its string representation when building the template result.

### How is a literal backtick included in a template literal?

Escape it using `\`` within the template literal, or use another quoting strategy.

### What is the output of `formatTopic(3, "Destructuring")`?

`03. Destructuring`. The number is converted to a string, padded to width two, then interpolated.
