
import { useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import "./App.css";

// Components
import Navbar from "./components/Navbar";
import PreferencesPanel from "./components/PreferencesPanel";
import ErrorBoundary from "./components/ErrorBoundary";

// Pages
import Home from "./pages/Home";
import EmployeeList from "./pages/EmployeeList";
import EmployeeDetails from "./pages/EmployeeDetails";
import AddEmployee from "./pages/AddEmployee";
import EditEmployee from "./pages/EditEmployee";

// Context and Providers
import EmployeeProvider from "./context/EmployeeProvider";
import PreferencesProvider from "./context/PreferencesProvider";
import { PreferencesContext } from "./context/PreferencesContext";

function AppRoutes() {
  // Get shared user preferences
  const { userName, theme } = useContext(PreferencesContext);

  const darkMode = theme === "dark";

  return (
    <BrowserRouter>
      <div>
        <h1>Employee Directory</h1>

        <Navbar />

        {/* User Preferences */}
        <PreferencesPanel />

        {/* Welcome message */}
        <div
          style={{
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            backgroundColor: darkMode ? "#263445" : "#e8edf3",
            color: darkMode ? "white" : "#222"
          }}
        >
          Welcome, {userName.trim() || "Guest"}!
        </div>

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* Employee List */}
          <Route
            path="/employees"
            element={<EmployeeList />}
          />

          {/* Employee Details */}
          <Route
            path="/employees/:id"
            element={<EmployeeDetails />}
          />

          {/* Add Employee */}
          <Route
            path="/add-employee"
            element={<AddEmployee />}
          />

          {/* Edit Employee */}
          <Route
            path="/employees/:id/edit"
            element={<EditEmployee />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <EmployeeProvider>
        <PreferencesProvider>
          <AppRoutes />
        </PreferencesProvider>
      </EmployeeProvider>
    </ErrorBoundary>
  );
}

export default App;
