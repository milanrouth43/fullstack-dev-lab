/**
 * Example: common HTTP methods.
 * No network request is needed for this introduction.
 */
export default function HttpMethods() {
  const methods = [
    { method: "GET", use: "Read data" },
    { method: "POST", use: "Create data" },
    { method: "PUT", use: "Update data" },
    { method: "DELETE", use: "Delete data" },
  ];

  return (
    <section>
      <h2>Common HTTP Methods</h2>
      <ul>
        {methods.map(item => (
          <li key={item.method}><strong>{item.method}</strong>: {item.use}</li>
        ))}
      </ul>
    </section>
  );
}
