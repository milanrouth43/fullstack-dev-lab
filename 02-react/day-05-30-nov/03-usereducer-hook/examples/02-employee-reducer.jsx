import { useReducer, useState } from "react";

const initialState = [
  { id: 1, name: "Riya" },
  { id: 2, name: "Aman" }
];

function employeeReducer(employees, action) {
  switch (action.type) {
    case "add":
      return [...employees, { id: action.id, name: action.name }];
    case "update":
      // Update only the selected employee.
      return employees.map(employee =>
        employee.id === action.id ? { ...employee, name: action.name } : employee
      );
    case "delete":
      // Keep every employee except the selected one.
      return employees.filter(employee => employee.id !== action.id);
    default:
      return employees;
  }
}

export default function EmployeeReducer() {
  const [employees, dispatch] = useReducer(employeeReducer, initialState);
  const [name, setName] = useState("");

  function addEmployee() {
    if (!name.trim()) return;
    dispatch({ type: "add", id: Date.now(), name: name.trim() });
    setName("");
  }

  function updateEmployee(employee) {
    // A fixed suffix keeps this example simple to test.
    dispatch({ type: "update", id: employee.id, name: employee.name + " (Updated)" });
  }

  return (
    <section>
      <h2>Employee Reducer</h2>
      <input value={name} onChange={event => setName(event.target.value)} placeholder="Employee name" />
      <button onClick={addEmployee}>Add</button>
      <ul>
        {employees.map(employee => (
          <li key={employee.id}>
            {employee.name}{" "}
            <button onClick={() => updateEmployee(employee)}>Update</button>{" "}
            <button onClick={() => dispatch({ type: "delete", id: employee.id })}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
