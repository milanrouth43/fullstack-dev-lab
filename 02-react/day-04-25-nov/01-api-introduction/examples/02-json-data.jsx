/**
 * Example: converting a JavaScript object into JSON text.
 * JSON.stringify(value, null, 2) adds readable indentation.
 */
export default function JsonData() {
  const employee = { id: 1, name: "Riya", department: "Support" };

  return (
    <section>
      <h2>JSON Example</h2>
      <pre>{JSON.stringify(employee, null, 2)}</pre>
    </section>
  );
}
