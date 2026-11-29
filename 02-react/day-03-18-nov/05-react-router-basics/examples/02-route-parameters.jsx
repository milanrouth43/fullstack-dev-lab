/**
 * React Router Basics | Employee Details Route
 *
 * Goal: Read an employee ID from the URL.
 *
 * How it works:
 * 1. The route pattern accepts a dynamic `:id` segment.
 * 2. useParams reads the ID as a string.
 * 3. The component finds the employee and shows the matching details or a not-found message.
 *
 * Try it: Open `/employees/101` and then `/employees/102`; identify the parameter read by `useParams`.
 */

import { BrowserRouter, Link, Route, Routes, useParams } from "react-router-dom";

const employees = [
  { id: "101", name: "Asha" },
  { id: "102", name: "Ravi" }
];

function EmployeeDetails() {
  // React Router reads :id from the current URL.
  const { id } = useParams();
  const employee = employees.find(person => person.id === id);
  if (!employee) return <p>Employee not found.</p>;
  return <h2>Employee: {employee.name}</h2>;
}

export default function RouteParameters() {
  return (
    <BrowserRouter>
      <section>
        <nav>
          <Link to="/employees/101">Asha</Link> | <Link to="/employees/102">Ravi</Link>
        </nav>
        <Routes>
          <Route path="/" element={<p>Select an employee above.</p>} />
          <Route path="/employees/:id" element={<EmployeeDetails />} />
          <Route path="*" element={<p>Unknown page.</p>} />
        </Routes>
      </section>
    </BrowserRouter>
  );
}
