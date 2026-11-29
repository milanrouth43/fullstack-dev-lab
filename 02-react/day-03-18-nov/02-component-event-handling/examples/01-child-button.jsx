/**
 * Event Handling Between Components | Child Button Callback
 *
 * Goal: A button in a child updates the parent message.
 *
 * How it works:
 * 1. The parent defines an action as a function.
 * 2. It passes that function into ActionButton.
 * 3. Clicking inside the child executes the parent’s state update.
 *
 * Try it: Change the message passed through the callback and identify which component owns the state.
 */

import { useState } from "react";

function ActionButton({ onAction }) {
  return <button onClick={onAction}>Notify parent</button>;
}

export default function ChildButton() {
  const [message, setMessage] = useState("Nothing happened yet");
  return (
    <section>
      <p>{message}</p>
      <ActionButton onAction={() => setMessage("Child button clicked")} />
    </section>
  );
}
