import { memo, useCallback, useState } from "react";

// This child receives the same function reference between renders.
const ActionButton = memo(function ActionButton({ onSelect }) {
  console.log("ActionButton rendered");
  return <button onClick={onSelect}>Select Employee</button>;
});

export default function UseCallbackExample() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("No employee selected");

  // useCallback keeps the function stable while its dependencies stay the same.
  const selectEmployee = useCallback(() => setMessage("Riya selected"), []);

  return (
    <section>
      <h2>useCallback</h2>
      <p>{message}</p>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase Counter</button>
      <ActionButton onSelect={selectEmployee} />
      <p>Check the browser console to compare child renders.</p>
    </section>
  );
}
