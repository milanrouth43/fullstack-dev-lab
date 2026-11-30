
import { useState } from "react";

import SearchBar from "../components/SearchBar";
import EmployeeCard from "../components/EmployeeCard";

function EmployeeList({
  employees,
  loading,
  error,
  search,
  setSearch
}) {
  // Store selected department
  const [department, setDepartment] = useState("All");

  // Get unique departments from employee data
  const departments = [
    ...new Set(employees.map((employee) => employee.department))
  ];

  // Filter employees by name, email and department
  const filteredEmployees = employees.filter((employee) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      employee.name.toLowerCase().includes(searchText) ||
      employee.email.toLowerCase().includes(searchText);

    const matchesDepartment =
      department === "All" ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  // Loading state
  if (loading) {
    return <p>Loading employees...</p>;
  }

  // API error state
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h2>Employee List</h2>

      {/* Search component */}
      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {/* Department filter */}
      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="department-filter">
          Filter by Department:
        </label>

        <br />

        <select
          id="department-filter"
          value={department}
          onChange={(event) =>
            setDepartment(event.target.value)
          }
          style={{
            padding: "10px",
            width: "200px",
            marginTop: "8px",
            border: "1px solid #bbb",
            borderRadius: "5px"
          }}
        >
          <option value="All">All Departments</option>

          {departments.map((departmentName) => (
            <option
              key={departmentName}
              value={departmentName}
            >
              {departmentName}
            </option>
          ))}
        </select>
      </div>

      <h3>Total Employees: {employees.length}</h3>

      <p>Showing {filteredEmployees.length} employees</p>

      {/* Display employees */}
      {employees.length === 0 ? (
        <p>No employees available.</p>
      ) : filteredEmployees.length === 0 ? (
        <p>No matching employees found.</p>
      ) : (
        filteredEmployees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
          />
        ))
      )}
    </div>
  );
}

export default EmployeeList;
