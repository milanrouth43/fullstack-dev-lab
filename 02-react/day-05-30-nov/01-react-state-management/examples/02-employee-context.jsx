import { createContext, useContext, useState } from "react";

// The context makes employee data available to nested components.
const EmployeeContext = createContext(null);

function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(["Riya", "Aman"]);

  function addEmployee() {
    // A new array tells React that the employee list has changed.
    setEmployees(current => [...current, "Neha"]);
  }

  return (
    <EmployeeContext.Provider value={{ employees, addEmployee }}>
      {children}
    </EmployeeContext.Provider>
  );
}

function EmployeeList() {
  // Data comes from context instead of passing props through every level.
  const { employees, addEmployee } = useContext(EmployeeContext);

  return (
    <div>
      <button onClick={addEmployee}>Add Neha</button>
      <ul>
        {employees.map((name, index) => <li key={index}>{name}</li>)}
      </ul>
    </div>
  );
}

function EmployeeSection() {
  // This component does not need an employees prop.
  return <EmployeeList />;
}

export default function EmployeeContextExample() {
  return (
    <EmployeeProvider>
      <section>
        <h2>Employee Context</h2>
        <EmployeeSection />
      </section>
    </EmployeeProvider>
  );
}
