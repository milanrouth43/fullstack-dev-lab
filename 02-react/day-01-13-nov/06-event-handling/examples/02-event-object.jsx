/**
 * Event Handling | Input Events
 *
 * Goal: Read text from an input event.
 *
 * How it works:
 * 1. `onChange` calls the handler as the input changes.
 * 2. `event.target.value` contains the input’s current text.
 * 3. The setter updates the message shown below the field.
 *
 * Try it: Type two different values and explain where `event.target.value` comes from.
 */

import { useState } from "react";

export default function InputEvents() {
  const [message, setMessage] = useState("");

  function handleChange(event) {
    setMessage(event.target.value);
  }

  return (
    <section>
      <label htmlFor="message">Type a message</label>
      <input id="message" value={message} onChange={handleChange} />
      <p>You typed: {message || "(nothing)"}</p>
    </section>
  );
}
