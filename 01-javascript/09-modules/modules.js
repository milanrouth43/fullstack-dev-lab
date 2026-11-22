export function normalizeName(name) {
  return name.trim().replace(/\s+/g, " ");
}

export function formatEmployee({ name, department }) {
  return `${normalizeName(name)} (${department})`;
}

export const defaultDepartment = "General";
