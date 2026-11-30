import { useState } from "react";

// Each Counter has its own local state.
function Counter({ label }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>{label}: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase {label}</button>
    </div>
  );
}

export default function LocalState() {
  return (
    <section>
      <h2>Local State</h2>
      <p>These counters work independently.</p>
      <Counter label="Counter A" />
      <Counter label="Counter B" />
    </section>
  );
}
