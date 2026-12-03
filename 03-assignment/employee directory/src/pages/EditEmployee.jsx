
import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router";

import { EmployeeContext } from "../context/EmployeeContext";
import { validateEmployee } from "../utils/validateEmployee";

import Input from "../components/Input";
import Button from "../components/Button";

function EditEmployee() {
  const {
    employees,
    loading,
    error,
    editEmployee
  } = useContext(EmployeeContext);

  const { id } = useParams();
  const navigate = useNavigate();

  // Find the employee using the URL ID
  const employee = employees.find(
    (person) => String(person.id) === id
  );

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [saving, setSaving] = useState(false);

  // Load existing employee details into the form
  useEffect(() => {
    if (employee) {
      setName(employee.name);
      setEmail(employee.email);
      setDepartment(employee.department);
    }
  }, [employee]);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = {
      name,
      email,
      department
    };

    // Validate form, excluding current employee ID
    const formErrors = validateEmployee(
      form,
      employees,
      id
    );

    setErrors(formErrors);

    if (Object.keys(formErrors).length > 0) {
      return;
    }

    const updatedData = {
      name: name.trim(),
      email: email.trim(),
      department: department.trim()
    };

    setSaving(true);
    setApiError("");

    try {
      await editEmployee(id, updatedData);
      navigate(`/employees/${id}`);
    } catch (error) {
      setApiError("Unable to update employee.");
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

      {apiError && <p role="alert">{apiError}</p>}

      <form onSubmit={handleSubmit} noValidate>
        <Input
          label="Name:"
          id="edit-name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setErrors((previous) => ({
              ...previous,
              name: ""
            }));
          }}
          error={errors.name}
        />

        <Input
          label="Email:"
          id="edit-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setErrors((previous) => ({
              ...previous,
              email: ""
            }));
          }}
          error={errors.email}
        />

        <Input
          label="Department:"
          id="edit-department"
          value={department}
          onChange={(event) => {
            setDepartment(event.target.value);
            setErrors((previous) => ({
              ...previous,
              department: ""
            }));
          }}
          error={errors.department}
        />

        <Button type="submit" disabled={saving}>
          {saving ? "Updating..." : "Update Employee"}
        </Button>
      </form>

      <p>
        <Link to="/employees">Back to Employees</Link>
      </p>
    </div>
  );
}

export default EditEmployee;
