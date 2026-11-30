import InfoCard from "../components/InfoCard.jsx";

export default function ReusableComponent() {
  // The same component is reused with different props.
  return (
    <section>
      <h2>Reusable Components</h2>
      <InfoCard title="Employees" description="View employee records." />
      <InfoCard title="Departments" description="View department details." />
    </section>
  );
}
