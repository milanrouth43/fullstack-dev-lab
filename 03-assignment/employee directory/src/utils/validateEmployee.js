
// Validate employee form data
export function validateEmployee(form, employees, currentId = null) {
  const errors = {};

  const name = form.name.trim();
  const email = form.email.trim();
  const department = form.department.trim();

  // Name validation
  if (name === "") {
    errors.name = "Name is required.";
  } else if (name.length < 2) {
    errors.name = "Name must have at least 2 characters.";
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    errors.email = "Email is required.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Enter a valid email address.";
  } else {
    const emailExists = employees.some(
      (employee) =>
        employee.email.toLowerCase() === email.toLowerCase() &&
        String(employee.id) !== String(currentId)
    );

    if (emailExists) {
      errors.email = "This email is already registered.";
    }
  }

  // Department validation
  if (department === "") {
    errors.department = "Department is required.";
  } else if (department.length < 2) {
    errors.department = "Department must have at least 2 characters.";
  }

  return errors;
}
