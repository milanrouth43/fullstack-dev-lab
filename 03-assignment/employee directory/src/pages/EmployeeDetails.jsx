
import { useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router";

import { EmployeeContext } from "../context/EmployeeContext";

function EmployeeDetails() {
  // Get shared data from Context
  const {
    employees,
    loading,
    error,
    removeEmployee
  } = useContext(EmployeeContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  // Find selected employee
  const employee = employees.find(
    (person) => String(person.id) === id
  );

  // Delete employee
  async function handleDelete() {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
      return;
    }

    setDeleting(true);
    setDeleteError("");

    try {
      await removeEmployee(id);
      navigate("/employees");
    } catch (error) {
      setDeleteError("Unable to delete employee.");
    } finally {
      setDeleting(false);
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
      <h2>Employee Details</h2>

      <h3>{employee.name}</h3>
      <p>ID: {employee.id}</p>
      <p>Email: {employee.email}</p>
      <p>Department: {employee.department}</p>

      <p>
        <Link to={`/employees/${employee.id}/edit`}>
          Edit Employee
        </Link>
      </p>

      <p>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
        >
          {deleting ? "Deleting..." : "Delete Employee"}
        </button>
      </p>

      {deleteError && <p role="alert">{deleteError}</p>}

      <p>
        <Link to="/employees">Back to Employees</Link>
      </p>
    </div>
  );
}

export default EmployeeDetails;
