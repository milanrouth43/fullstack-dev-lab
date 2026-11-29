/**
 * Component Lifecycle | Mount and Unmount
 *
 * Goal: Show and remove a child component.
 *
 * How it works:
 * 1. The child mounts when shown.
 * 2. Its effect writes a message to the browser console.
 * 3. Hiding the child triggers the effect cleanup.
 * 4. Development Strict Mode may run an extra setup/cleanup cycle to expose bugs.
 *
 * Try it: Open the browser console, hide and show the child, and note effect setup and cleanup messages.
 */

import { useEffect, useState } from "react";

function StatusMessage() {
  // Setup happens when the child mounts; cleanup happens when it unmounts.
  useEffect(() => {
    console.log("StatusMessage mounted");
    return () => console.log("StatusMessage cleanup");
  }, []);

  return <p>The child component is visible.</p>;
}

export default function MountUnmount() {
  const [visible, setVisible] = useState(true);

  return (
    <section>
      <button onClick={() => setVisible(current => !current)}>
        {visible ? "Hide" : "Show"} child
      </button>
      {/* Removing the child triggers its effect cleanup. */}
      {visible && <StatusMessage />}
    </section>
  );
}
