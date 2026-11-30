import { useReducer } from "react";

// A reducer decides how state changes for each action.
function counterReducer(count, action) {
  switch (action.type) {
    case "increase":
      return count + 1;
    case "decrease":
      return count - 1;
    case "reset":
      return 0;
    default:
      return count;
  }
}

export default function CounterReducer() {
  const [count, dispatch] = useReducer(counterReducer, 0);

  return (
    <section>
      <h2>useReducer Counter</h2>
      <p>Count: {count}</p>
      {/* dispatch sends an action to the reducer. */}
      <button onClick={() => dispatch({ type: "increase" })}>Increase</button>
      <button onClick={() => dispatch({ type: "decrease" })}>Decrease</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </section>
  );
}
