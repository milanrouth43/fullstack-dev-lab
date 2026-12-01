
// Initial employee state
export const initialState = {
  employees: [],
  loading: true,
  error: ""
};

// Reducer function
export function employeeReducer(state, action) {
  switch (action.type) {
    // Store employees from API
    case "LOAD_EMPLOYEES":
      return {
        ...state,
        employees: action.payload,
        loading: false,
        error: ""
      };

    // Handle API loading error
    case "LOAD_ERROR":
      return {
        ...state,
        loading: false,
        error: "Unable to load employees."
      };

    // Add a new employee
    case "ADD_EMPLOYEE":
      return {
        ...state,
        employees: [...state.employees, action.payload]
      };

    // Update an existing employee
    case "UPDATE_EMPLOYEE":
      return {
        ...state,
        employees: state.employees.map((employee) =>
          String(employee.id) === String(action.payload.id)
            ? action.payload
            : employee
        )
      };

    // Delete an employee
    case "DELETE_EMPLOYEE":
      return {
        ...state,
        employees: state.employees.filter(
          (employee) =>
            String(employee.id) !== String(action.payload)
        )
      };

    // Keep current state for other actions
    default:
      return state;
  }
}
