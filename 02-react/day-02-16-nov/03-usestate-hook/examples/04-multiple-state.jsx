/**
 * useState Hook | Multiple State Variables
 *
 * Goal: Track name and email independently.
 *
 * How it works:
 * 1. Each input has its own state variable.
 * 2. Typing in one field does not overwrite the other field.
 * 3. The summary displays the current values.
 *
 * Try it: Update each field and verify that changing one state variable does not reset the other.
 */

import { useState } from "react";

export default function MultipleState() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <section>
      <h1>Contact details</h1>
      <label htmlFor="contact-name">Name</label>
      <input id="contact-name" value={name} onChange={event => setName(event.target.value)} />
      <label htmlFor="contact-email">Email</label>
      <input id="contact-email" value={email} onChange={event => setEmail(event.target.value)} />
      <p>{name || "No name"} — {email || "No email"}</p>
    </section>
  );
}
