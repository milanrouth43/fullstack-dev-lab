/**
 * useEffect Hook | Document Title
 *
 * Goal: Update the browser tab title when a number changes.
 *
 * How it works:
 * 1. The component renders the counter.
 * 2. The effect sets the browser title after rendering.
 * 3. Changing count triggers the effect again because count is in the dependency array.
 *
 * Try it: Click the button and watch the browser tab title; explain the `[count]` dependency.
 */

import { useEffect, useState } from "react";

export default function DocumentTitle() {
  const [count, setCount] = useState(0);

  // The effect synchronizes the browser tab title with the latest count.
  useEffect(() => {
    document.title = `Clicks: ${count}`;
  }, [count]);

  return (
    <section>
      <h1>Document title</h1>
      <p>Clicks: {count}</p>
      <button onClick={() => setCount(value => value + 1)}>Click</button>
      <p>Look at the browser tab title.</p>
    </section>
  );
}
