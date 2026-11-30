
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import "./App.css";

// Components
import Navbar from "./components/Navbar";

// Pages
import Home from "./pages/Home";
import EmployeeList from "./pages/EmployeeList";
import EmployeeDetails from "./pages/EmployeeDetails";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";

// API functions
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from "./services/employeeService";

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // GET - Load employees
  useEffect(() => {
    let ignore = false;

    async function loadEmployees() {
      try {
        const data = await getEmployees();

        if (!ignore) {
          setEmployees(data);
        }
      } catch (error) {
        if (!ignore) {
          setError("Unable to load employees.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadEmployees();

    return () => {
      ignore = true;
    };
  }, []);

  // POST - Add employee
  async function addEmployee(newEmployee) {
    const savedEmployee = await createEmployee(newEmployee);

    setEmployees((previousEmployees) => [
      ...previousEmployees,
      savedEmployee
    ]);

    setSearch("");
  }

  // PUT - Edit employee
  async function editEmployee(id, updatedData) {
    const savedEmployee = await updateEmployee(id, updatedData);

    setEmployees((previousEmployees) =>
      previousEmployees.map((employee) =>
        String(employee.id) === String(id)
          ? savedEmployee
          : employee
      )
    );
  }

  // DELETE - Remove employee
  async function removeEmployee(id) {
    await deleteEmployee(id);

    setEmployees((previousEmployees) =>
      previousEmployees.filter(
        (employee) => String(employee.id) !== String(id)
      )
    );

    setSearch("");
  }

  return (
    <BrowserRouter>
      <div>
        <h1>Employee Directory</h1>

        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/employees"
            element={
              <EmployeeList
                employees={employees}
                loading={loading}
                error={error}
                search={search}
                setSearch={setSearch}
              />
            }
          />

          <Route
            path="/employees/:id"
            element={
              <EmployeeDetails
                employees={employees}
                loading={loading}
                error={error}
                removeEmployee={removeEmployee}
              />
            }
          />

          <Route
            path="/add-employee"
            element={
              <AddEmployee
                addEmployee={addEmployee}
              />
            }
          />

          <Route
            path="/employees/:id/edit"
            element={
              <EditEmployee
                employees={employees}
                loading={loading}
                error={error}
                editEmployee={editEmployee}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
