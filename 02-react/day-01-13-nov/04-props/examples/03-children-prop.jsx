/**
 * Props | Children Prop
 *
 * Goal: Wrap different content in the same container.
 *
 * How it works:
 * 1. Nested JSX is passed through the special `children` prop.
 * 2. Panel renders the title and then the supplied content.
 * 3. The wrapper is reusable with different nested elements.
 *
 * Try it: Place a list inside `Panel` and check how the `children` prop displays it.
 */

function Panel({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function ChildrenProp() {
  return (
    <Panel title="Notification">
      <p>Training starts at 10:00.</p>
      <strong>Bring a laptop.</strong>
    </Panel>
  );
}
