/**
 * Lists and Keys | Filter a List
 *
 * Goal: Show only selected departments.
 *
 * How it works:
 * 1. The selected department is state.
 * 2. filter returns matching employees.
 * 3. map renders only the filtered employees.
 *
 * Try it: Type a partial name, then clear the search; explain the filter result.
 */

import { useState } from "react";

const employees = [
  { id: 1, name: "Asha", department: "IT" },
  { id: 2, name: "Ravi", department: "HR" },
  { id: 3, name: "Neha", department: "IT" }
];

export default function FilteredList() {
  const [department, setDepartment] = useState("All");
  const visible = employees.filter(person => (
    department === "All" || person.department === department
  ));

  return (
    <section>
      <label htmlFor="department-filter">Department</label>
      <select id="department-filter" value={department} onChange={event => setDepartment(event.target.value)}>
        <option>All</option>
        <option>IT</option>
        <option>HR</option>
      </select>
      <ul>{visible.map(person => <li key={person.id}>{person.name}</li>)}</ul>
    </section>
  );
}
