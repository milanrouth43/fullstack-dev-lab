/**
 * Lifting State Up | Employee Search
 *
 * Goal: Use a search child and a list child with shared query state.
 *
 * How it works:
 * 1. The parent stores the query in state.
 * 2. SearchBox changes it using a callback prop.
 * 3. The parent filters the array and passes results into EmployeeList.
 *
 * Try it: Search by department, then by name. Explain where the filtered list is calculated.
 */

import { useState } from "react";

const employees = [
  { id: 1, name: "Asha", department: "IT" },
  { id: 2, name: "Ravi", department: "HR" },
  { id: 3, name: "Neha", department: "IT" }
];

function SearchBox({ query, onQueryChange }) {
  return (
    <label>
      Search employees
      <input value={query} onChange={event => onQueryChange(event.target.value)} />
    </label>
  );
}

function EmployeeList({ items }) {
  if (items.length === 0) return <p>No matching employees.</p>;
  return <ul>{items.map(person => <li key={person.id}>{person.name} — {person.department}</li>)}</ul>;
}

export default function EmployeeSearch() {
  const [query, setQuery] = useState("");
  // This filtered result is derived from current state; no second state is needed.
  const filtered = employees.filter(person =>
    `${person.name} ${person.department}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  return (
    <section>
      <SearchBox query={query} onQueryChange={setQuery} />
      <EmployeeList items={filtered} />
    </section>
  );
}
