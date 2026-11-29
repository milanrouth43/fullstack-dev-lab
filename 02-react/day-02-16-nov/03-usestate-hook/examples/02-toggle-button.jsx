/**
 * useState Hook | Toggle Button
 *
 * Goal: Show or hide a message with boolean state.
 *
 * How it works:
 * 1. The state starts as false.
 * 2. Clicking swaps true and false.
 * 3. The paragraph only renders when visible is true.
 *
 * Try it: Change the button labels and identify the boolean condition used for each label.
 */

import { useState } from "react";

export default function ToggleButton() {
  const [visible, setVisible] = useState(false);

  return (
    <section>
      <button onClick={() => setVisible(current => !current)}>
        {visible ? "Hide" : "Show"} details
      </button>
      {visible && <p>React remembers whether details are visible.</p>}
    </section>
  );
}
