
import { useState, useContext } from "react";
import { useNavigate } from "react-router";

import { EmployeeContext } from "../context/EmployeeContext";
import useLocalStorage from "../hooks/useLocalStorage";
import { validateEmployee } from "../utils/validateEmployee";

import Input from "../components/Input";
import Button from "../components/Button";

const DRAFT_KEY = "employee-add-draft";

function AddEmployee() {
  const { employees, addEmployee } = useContext(EmployeeContext);
  const navigate = useNavigate();

  // Save unfinished form data in Local Storage
  const [form, setForm] = useLocalStorage(DRAFT_KEY, {
    name: "",
    email: "",
    department: ""
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [saving, setSaving] = useState(false);

  // Update a form field
  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    // Clear the error for the changed field
    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));
  }

  // Submit form
  async function handleSubmit(event) {
    event.preventDefault();

    // Validate using reusable function
    const formErrors = validateEmployee(form, employees);
    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      return;
    }

    const newEmployee = {
      name: form.name.trim(),
      email: form.email.trim(),
      department: form.department.trim()
    };

    setSaving(true);
    setApiError("");

    try {
      await addEmployee(newEmployee);

      // Clear saved draft after success
      localStorage.removeItem(DRAFT_KEY);

      navigate("/employees");
    } catch (error) {
      setApiError("Unable to add employee. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h2>Add Employee</h2>

      {apiError && <p role="alert">{apiError}</p>}

      <form onSubmit={handleSubmit} noValidate>
        <Input
          label="Name:"
          id="employee-name"
          name="name"
          value={form.name}
          placeholder="Enter employee name"
          onChange={(event) => {
            setForm((previous) => ({
              ...previous,
              name: event.target.value
            }));
            setErrors((previous) => ({
              ...previous,
              name: ""
            }));
          }}
          error={errors.name}
        />

        <Input
          label="Email:"
          id="employee-email"
          type="email"
          value={form.email}
          placeholder="Enter employee email"
          onChange={(event) => {
            setForm((previous) => ({
              ...previous,
              email: event.target.value
            }));
            setErrors((previous) => ({
              ...previous,
              email: ""
            }));
          }}
          error={errors.email}
        />

        <Input
          label="Department:"
          id="employee-department"
          value={form.department}
          placeholder="Enter department"
          onChange={(event) => {
            setForm((previous) => ({
              ...previous,
              department: event.target.value
            }));
            setErrors((previous) => ({
              ...previous,
              department: ""
            }));
          }}
          error={errors.department}
        />

        <Button type="submit" disabled={saving}>
          {saving ? "Adding..." : "Add Employee"}
        </Button>
      </form>
    </div>
  );
}

export default AddEmployee;
