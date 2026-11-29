/**
 * Parent and Child Components | Employee Card
 *
 * Goal: Pass employee details from a parent into a child.
 *
 * How it works:
 * 1. The parent owns the employee object.
 * 2. The spread syntax passes object fields as props.
 * 3. The child displays the provided values.
 *
 * Try it: Pass different employee data to the same child component.
 */

function EmployeeCard({ name, email, department }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>{department}</p>
      <p>{email}</p>
    </article>
  );
}

export default function EmployeeCardExample() {
  const employee = { name: "Asha", email: "asha@example.com", department: "IT" };
  return <EmployeeCard {...employee} />;
}
