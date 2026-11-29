/**
 * Lifting State Up | Shared Text
 *
 * Goal: Type in one child and display the same value in another.
 *
 * How it works:
 * 1. SharedText owns the message.
 * 2. TextInput reports changes to the parent.
 * 3. The parent passes the current message to TextPreview.
 *
 * Try it: Type into the input and identify the component that owns the value used by both children.
 */

import { useState } from "react";

function TextInput({ value, onChange }) {
  return <input aria-label="Message" value={value} onChange={event => onChange(event.target.value)} />;
}

function TextPreview({ value }) {
  return <p>Preview: {value || "(empty)"}</p>;
}

export default function SharedText() {
  // State lives in the shared parent, not in either child.
  const [message, setMessage] = useState("");
  return (
    <section>
      <TextInput value={message} onChange={setMessage} />
      <TextPreview value={message} />
    </section>
  );
}
