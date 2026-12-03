
import React, {
  useState,
  useContext,
  useMemo,
  useCallback
} from "react";

import { EmployeeContext } from "../context/EmployeeContext";

import SearchBar from "../components/SearchBar";
import EmployeeCard from "../components/EmployeeCard";
import Table from "../components/Table";
import Button from "../components/Button";

// Memoized components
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

  // Local states
  const [department, setDepartment] = useState("All");
  const [sortBy, setSortBy] = useState("name-asc");
  const [viewMode, setViewMode] = useState("cards");

  // Get unique departments
  const departments = useMemo(() => {
    return [
      ...new Set(
        employees.map((employee) => employee.department)
      )
    ];
  }, [employees]);

  // Search, filter and sort employees
  const filteredEmployees = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    // Step 1: Search and filter
    const result = employees.filter((employee) => {
      const matchesSearch =
        employee.name.toLowerCase().includes(searchText) ||
        employee.email.toLowerCase().includes(searchText);

      const matchesDepartment =
        department === "All" ||
        employee.department === department;

      return matchesSearch && matchesDepartment;
    });

    // Step 2: Sort the filtered employees
    const sortedEmployees = [...result].sort((a, b) => {
      if (sortBy === "name-asc") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "name-desc") {
        return b.name.localeCompare(a.name);
      }

      if (sortBy === "department-asc") {
        return a.department.localeCompare(b.department);
      }

      if (sortBy === "department-desc") {
        return b.department.localeCompare(a.department);
      }

      return 0;
    });

    return sortedEmployees;
  }, [employees, search, department, sortBy]);

  // Stable search callback
  const handleSearchChange = useCallback(
    (value) => {
      setSearch(value);
    },
    [setSearch]
  );

  // Switch between Card and Table View
  function toggleView() {
    setViewMode((previous) =>
      previous === "cards" ? "table" : "cards"
    );
  }

  // Loading
  if (loading) {
    return <p>Loading employees...</p>;
  }

  // API error
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h2>Employee List</h2>

      {/* Search */}
      <MemoSearchBar
        search={search}
        setSearch={handleSearchChange}
      />

      {/* Department filter */}
      <div style={{ marginBottom: "15px" }}>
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

      {/* Sorting */}
      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="sort-by">
          Sort By:
        </label>

        <br />

        <select
          id="sort-by"
          value={sortBy}
          onChange={(event) =>
            setSortBy(event.target.value)
          }
          style={{
            padding: "10px",
            width: "200px",
            marginTop: "8px",
            border: "1px solid #bbb",
            borderRadius: "5px"
          }}
        >
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
          <option value="department-asc">
            Department: A to Z
          </option>
          <option value="department-desc">
            Department: Z to A
          </option>
        </select>
      </div>

      {/* Employee count */}
      <h3>Total Employees: {employees.length}</h3>

      <p>Showing {filteredEmployees.length} employees</p>

      {/* Card / Table switch */}
      <div style={{ marginBottom: "20px" }}>
        <Button onClick={toggleView}>
          {viewMode === "cards"
            ? "Show Table View"
            : "Show Card View"}
        </Button>
      </div>

      {/* Employee results */}
      {employees.length === 0 ? (
        <p>No employees available.</p>
      ) : filteredEmployees.length === 0 ? (
        <p>No matching employees found.</p>
      ) : viewMode === "table" ? (
        <Table employees={filteredEmployees} />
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
