/**
 * useState Hook | Basic Counter
 *
 * Goal: Increment, decrement and reset a number.
 *
 * How it works:
 * 1. The state starts at zero.
 * 2. Increase and Decrease calculate from the latest value.
 * 3. Reset sets the count back to zero.
 *
 * Try it: Change the initial count to 5; then click Increase, Decrease and Reset, explaining each `setCount` call.
 */

import { useState } from "react";

export default function BasicCounter() {
  // count is current state; setCount asks React to render with a new value.
  const [count, setCount] = useState(0);

  return (
    <section>
      <h1>Counter</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(current => current + 1)}>Increase</button>
      <button onClick={() => setCount(current => current - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </section>
  );
}
