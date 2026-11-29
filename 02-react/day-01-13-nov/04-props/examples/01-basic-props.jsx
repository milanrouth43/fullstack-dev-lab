/**
 * Props | Passing Props
 *
 * Goal: Pass name and department to a card.
 *
 * How it works:
 * 1. The parent supplies `name` and `department` attributes.
 * 2. The child receives them as props.
 * 3. JSX displays the prop values in the card.
 *
 * Try it: Render another `EmployeeCard` with a different name and department.
 */

function EmployeeCard({ name, department }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Department: {department}</p>
    </article>
  );
}

export default function BasicProps() {
  return <EmployeeCard name="Asha" department="Engineering" />;
}
