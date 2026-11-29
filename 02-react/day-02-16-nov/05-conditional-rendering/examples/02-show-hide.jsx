/**
 * Conditional Rendering | Show / Hide
 *
 * Goal: Render an optional information panel.
 *
 * How it works:
 * 1. The paragraph is omitted when state is false.
 * 2. After a click it becomes true and React renders the paragraph.
 * 3. A second click removes it.
 *
 * Try it: Toggle visibility twice and explain how the condition controls the paragraph.
 */

import { useState } from "react";

export default function ShowHide() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section>
      <button onClick={() => setShowDetails(value => !value)}>
        {showDetails ? "Hide" : "Show"} details
      </button>
      {showDetails && <p>Extra details appear only when requested.</p>}
    </section>
  );
}
