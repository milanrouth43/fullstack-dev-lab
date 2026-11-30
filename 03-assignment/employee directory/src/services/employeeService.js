
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// GET - Get all employees
export async function getEmployees() {
  const response = await axios.get(`${API_URL}/employees`);
  return response.data;
}

// POST - Add new employee
export async function createEmployee(employee) {
  const response = await axios.post(
    `${API_URL}/employees`,
    employee
  );

  return response.data;
}

// PUT - Update employee
export async function updateEmployee(id, employee) {
  const response = await axios.put(
    `${API_URL}/employees/${id}`,
    employee
  );

  return response.data;
}

// DELETE - Delete employee
export async function deleteEmployee(id) {
  await axios.delete(`${API_URL}/employees/${id}`);
}
