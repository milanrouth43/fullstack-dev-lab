
import React, {
  useState,
  useContext,
  useMemo,
  useCallback
} from "react";

import { EmployeeContext } from "../context/EmployeeContext";
import SearchBar from "../components/SearchBar";
import EmployeeCard from "../components/EmployeeCard";

// Avoid unnecessary re-renders when props are unchanged
const MemoSearchBar = React.memo(SearchBar);
const MemoEmployeeCard = React.memo(EmployeeCard);

function EmployeeList() {
  // Get employee data from Context
  const {
    employees,
    loading,
    error,
    search,
    setSearch
  } = useContext(EmployeeContext);

  // Local state for department filter
  const [department, setDepartment] = useState("All");

  // useMemo - Calculate unique departments
  const departments = useMemo(() => {
    return [
      ...new Set(
        employees.map((employee) => employee.department)
      )
    ];
  }, [employees]);

  // useMemo - Filter employees
  const filteredEmployees = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(searchText) ||
        employee.email.toLowerCase().includes(searchText);

      const matchesDepartment =
        department === "All" ||
        employee.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, search, department]);

  // useCallback - Handle search changes
  const handleSearchChange = useCallback(
    (value) => {
      setSearch(value);
    },
    [setSearch]
  );

  // Loading state
  if (loading) {
    return <p>Loading employees...</p>;
  }

  // Error state
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h2>Employee List</h2>

      {/* Search using memoized component */}
      <MemoSearchBar
        search={search}
        setSearch={handleSearchChange}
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

      {/* Display matching employees */}
      {employees.length === 0 ? (
        <p>No employees available.</p>
      ) : filteredEmployees.length === 0 ? (
        <p>No matching employees found.</p>
      ) : (
        filteredEmployees.map((employee) => (
          <MemoEmployeeCard
            key={employee.id}
            employee={employee}
          />
        ))
      )}
    </div>
  );
}

export default EmployeeList;
