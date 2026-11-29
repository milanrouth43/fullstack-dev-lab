/**
 * Project Structure Best Practices | Single-File Component
 *
 * Goal: A small example that does not need extra folders.
 *
 * How it works:
 * 1. The example uses two related components in one file.
 * 2. This is acceptable while the UI is small.
 * 3. Splitting files is useful when a component grows or is reused.
 *
 * Try it: Identify which UI parts are defined in the same file and which are rendered by the parent.
 */

function Badge({ text }) {
  return <strong>{text}</strong>;
}

export default function OneFileExample() {
  return (
    <section>
      <h1>Small project structure</h1>
      <p>Status: <Badge text="Learning" /></p>
    </section>
  );
}
