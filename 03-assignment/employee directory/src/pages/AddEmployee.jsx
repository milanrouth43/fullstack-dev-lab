
import { useState, useContext } from "react";
import { useNavigate } from "react-router";

import { EmployeeContext } from "../context/EmployeeContext";

function AddEmployee() {
  // Get addEmployee function from Context
  const { addEmployee } = useContext(EmployeeContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    if (
      name.trim() === "" ||
      email.trim() === "" ||
      department.trim() === ""
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const newEmployee = {
      name: name.trim(),
      email: email.trim(),
      department: department.trim()
    };

    setSaving(true);
    setError("");

    try {
      await addEmployee(newEmployee);
      navigate("/employees");
    } catch (error) {
      setError("Unable to add employee. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h2>Add Employee</h2>

      {error && <p role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="employee-name">Name:</label>
        <input
          id="employee-name"
          type="text"
          placeholder="Enter employee name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="employee-email">Email:</label>
        <input
          id="employee-email"
          type="email"
          placeholder="Enter employee email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="employee-department">
          Department:
        </label>
        <input
          id="employee-department"
          type="text"
          placeholder="Enter department"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          required
        />

        <button type="submit" disabled={saving}>
          {saving ? "Adding..." : "Add Employee"}
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
