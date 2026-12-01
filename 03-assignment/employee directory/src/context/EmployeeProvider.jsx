
import { useState, useEffect, useReducer } from "react";

import { EmployeeContext } from "./EmployeeContext";

import {
  initialState,
  employeeReducer
} from "../reducers/employeeReducer";

import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from "../services/employeeService";

import useFetch from "../hooks/useFetch";

function EmployeeProvider({ children }) {
  // Manage employee state with useReducer
  const [state, dispatch] = useReducer(
    employeeReducer,
    initialState
  );

  // Search state
  const [search, setSearch] = useState("");

  // Load employees using custom Hook
  const {
    data,
    loading,
    error
  } = useFetch(getEmployees);

  // Store API results in reducer state
  useEffect(() => {
    if (loading) {
      return;
    }

    if (error) {
      dispatch({
        type: "LOAD_ERROR"
      });
    } else if (data !== null) {
      dispatch({
        type: "LOAD_EMPLOYEES",
        payload: data
      });
    }
  }, [data, loading, error]);

  // POST - Add employee
  async function addEmployee(newEmployee) {
    const savedEmployee = await createEmployee(newEmployee);

    dispatch({
      type: "ADD_EMPLOYEE",
      payload: savedEmployee
    });

    setSearch("");
  }

  // PUT - Update employee
  async function editEmployee(id, updatedData) {
    const savedEmployee = await updateEmployee(id, updatedData);

    dispatch({
      type: "UPDATE_EMPLOYEE",
      payload: savedEmployee
    });
  }

  // DELETE - Remove employee
  async function removeEmployee(id) {
    await deleteEmployee(id);

    dispatch({
      type: "DELETE_EMPLOYEE",
      payload: id
    });

    setSearch("");
  }

  return (
    <EmployeeContext.Provider
      value={{
        employees: state.employees,
        loading: state.loading,
        error: state.error,
        search,
        setSearch,
        addEmployee,
        editEmployee,
        removeEmployee
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export default EmployeeProvider;
