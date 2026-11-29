/**
 * Introduction to Hooks | First Hook
 *
 * Goal: Use a hook to remember a count.
 *
 * How it works:
 * 1. `useState(0)` creates state for this component.
 * 2. Clicking the button schedules the next count.
 * 3. The new count appears after React renders.
 *
 * Try it: Click three times, then change the starting value and describe what `useState` returns.
 */

import { useState } from "react";

export default function FirstHook() {
  const [count, setCount] = useState(0);
  return (
    <section>
      <p>Clicks: {count}</p>
      <button onClick={() => setCount(value => value + 1)}>Click</button>
    </section>
  );
}
