/**
 * Forms in React | Employee Registration
 *
 * Goal: Validate name, email and department.
 *
 * How it works:
 * 1. Each field is stored in one form state object.
 * 2. On submit, validation creates an errors object.
 * 3. Any invalid field gets a visible message; valid data shows a confirmation.
 * 4. The example does not send data to a backend.
 *
 * Try it: Submit with a missing field, correct it, and explain when the success message appears.
 */

import { useState } from "react";

export default function RegistrationForm() {
  const [form, setForm] = useState({ name: "", email: "", department: "" });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setSaved(false);
  }

  function handleSubmit(event) {
    // Handle submission in React without reloading the browser page.
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) nextErrors.email = "Enter a valid email.";
    if (!form.department.trim()) nextErrors.department = "Department is required.";
    setErrors(nextErrors);
    setSaved(Object.keys(nextErrors).length === 0);
  }

  return (
    <section>
      <h1>Employee registration</h1>
      <form onSubmit={handleSubmit} noValidate>
        {(["name", "email", "department"]).map(field => (
          <label key={field}>
            <span>{field[0].toUpperCase() + field.slice(1)}</span>
            <input name={field} type={field === "email" ? "email" : "text"}
              value={form[field]} onChange={updateField} />
            {errors[field] && <small role="alert">{errors[field]}</small>}
          </label>
        ))}
        <button type="submit">Register</button>
      </form>
      {saved && <p>Employee data is valid (not saved to a server).</p>}
    </section>
  );
}
