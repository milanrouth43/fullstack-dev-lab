/**
 * Forms in React | Basic Form
 *
 * Goal: Read and display a submitted name.
 *
 * How it works:
 * 1. Typing updates name state.
 * 2. Submit prevents the page from reloading.
 * 3. The trimmed submitted name appears below the form.
 *
 * Try it: Enter spaces only and submit. Explain why the submitted text is trimmed.
 */

import { useState } from "react";

export default function NameForm() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(name.trim());
  }

  return (
    <section>
      <h1>Name form</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="full-name">Name</label>
        <input id="full-name" value={name} onChange={event => setName(event.target.value)} />
        <button type="submit">Submit</button>
      </form>
      {submitted && <p>Submitted: {submitted}</p>}
    </section>
  );
}
