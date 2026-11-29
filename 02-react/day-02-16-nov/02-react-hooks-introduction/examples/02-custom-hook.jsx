/**
 * Introduction to Hooks | Simple Custom Hook
 *
 * Goal: Extract reusable toggle state into a custom hook.
 *
 * How it works:
 * 1. `useToggle` calls the built-in state hook.
 * 2. It returns the value and a function for changing it.
 * 3. The component uses the returned function when the button is clicked.
 *
 * Try it: Change `useToggle(true)` to `useToggle(false)` and observe the initial message visibility.
 */

import { useState } from "react";

// Custom hooks start with "use" and can share stateful behavior.
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  function toggle() {
    setValue(current => !current);
  }
  return [value, toggle];
}

export default function CustomHook() {
  const [visible, toggleVisible] = useToggle(true);
  return (
    <section>
      <button onClick={toggleVisible}>Toggle message</button>
      {visible && <p>Custom hooks can share state logic.</p>}
    </section>
  );
}
