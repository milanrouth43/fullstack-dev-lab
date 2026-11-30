import { useMemo, useState } from "react";

const employees = ["Riya", "Aman", "Neha", "Arjun"];

export default function UseMemoExample() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  // Recalculate the filtered list only when search changes.
  const filteredEmployees = useMemo(() => {
    console.log("Filtering employees");
    return employees.filter(name => name.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  return (
    <section>
      <h2>useMemo</h2>
      <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search employees" />
      <p>Unrelated counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <ul>{filteredEmployees.map(name => <li key={name}>{name}</li>)}</ul>
      <p>Check the browser console to see when filtering runs.</p>
    </section>
  );
}
