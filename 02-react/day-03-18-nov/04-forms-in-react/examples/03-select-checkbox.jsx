/**
 * Forms in React | Select and Checkbox
 *
 * Goal: Handle different input types in one form.
 *
 * How it works:
 * 1. The select reads its value from state.
 * 2. The checkbox uses `checked` and `event.target.checked`.
 * 3. The summary updates when either input changes.
 *
 * Try it: Choose each department and toggle the checkbox; identify the two state variables.
 */

import { useState } from "react";

export default function SelectCheckbox() {
  const [department, setDepartment] = useState("IT");
  const [agreed, setAgreed] = useState(false);

  return (
    <section>
      <label htmlFor="department">Department</label>
      <select id="department" value={department} onChange={event => setDepartment(event.target.value)}>
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Finance">Finance</option>
      </select>
      <label>
        <input type="checkbox" checked={agreed} onChange={event => setAgreed(event.target.checked)} />
        Confirm details
      </label>
      <p>Department: {department}</p>
      <p>Confirmed: {agreed ? "Yes" : "No"}</p>
    </section>
  );
}
