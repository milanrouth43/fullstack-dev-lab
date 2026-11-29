/**
 * useState Hook | Controlled Input
 *
 * Goal: Mirror typed text using state.
 *
 * How it works:
 * 1. The input reads its displayed value from `name`.
 * 2. Each keystroke calls `setName`.
 * 3. Clear resets both the input and greeting.
 *
 * Try it: Type your name, clear the input, and explain how `value` and `onChange` work together.
 */

import { useState } from "react";

export default function InputHandling() {
  const [name, setName] = useState("");

  return (
    <section>
      <label htmlFor="name">Name</label>
      <input id="name" value={name} onChange={event => setName(event.target.value)} />
      <p>Hello, {name.trim() || "visitor"}!</p>
      <button onClick={() => setName("")}>Clear</button>
    </section>
  );
}
