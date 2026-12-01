
import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router";

import { EmployeeContext } from "../context/EmployeeContext";

function EditEmployee() {
  // Get employee data and edit function from Context
  const {
    employees,
    loading,
    error,
    editEmployee
  } = useContext(EmployeeContext);

  const { id } = useParams();
  const navigate = useNavigate();

  // Find employee using URL ID
  const employee = employees.find(
    (person) => String(person.id) === id
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  // Fill form with existing employee details
  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
      setDepartment(employee.department);
    }
  }, [employee]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (
      name.trim() === "" ||
      email.trim() === "" ||
      department.trim() === ""
    ) {
      setFormError("Please fill in all fields.");
      return;
    }

    const updatedData = {
      name: name.trim(),
      email: email.trim(),
      department: department.trim()
    };

    setSaving(true);
    setFormError("");

    try {
      await editEmployee(id, updatedData);
      navigate(`/employees/${id}`);
    } catch (error) {
      setFormError("Unable to update employee.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Loading employee details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!employee) {
    return <p>Employee not found.</p>;
  }

  return (
    <div>
      <h2>Edit Employee</h2>

      {formError && <p role="alert">{formError}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="edit-name">Name:</label>
        <input
          id="edit-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="edit-email">Email:</label>
        <input
          id="edit-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="edit-department">
          Department:
        </label>
        <input
          id="edit-department"
          type="text"
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          required
        />

        <button type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Employee"}
        </button>
      </form>

      <p>
        <Link to="/employees">Back to Employees</Link>
      </p>
    </div>
  );
}

export default EditEmployee;
