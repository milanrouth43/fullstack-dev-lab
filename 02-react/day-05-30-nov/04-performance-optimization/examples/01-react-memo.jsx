import { memo, useState } from "react";

// memo skips rendering when this component's props have not changed.
const EmployeeCard = memo(function EmployeeCard({ name }) {
  console.log("EmployeeCard rendered");
  return <p>Employee: {name}</p>;
});

export default function ReactMemoExample() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h2>React.memo</h2>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <EmployeeCard name="Riya" />
      <p>Open the browser console to observe renders.</p>
    </section>
  );
}
