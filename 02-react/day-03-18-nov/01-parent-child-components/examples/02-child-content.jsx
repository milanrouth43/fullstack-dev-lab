/**
 * Parent and Child Components | Nested Child Content
 *
 * Goal: Pass JSX into a layout component.
 *
 * How it works:
 * 1. The parent supplies a title and nested JSX.
 * 2. React passes the nested elements as `children`.
 * 3. The Box component decides where to display them.
 *
 * Try it: Change the nested JSX and explain which component receives it as children.
 */

function Box({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function ChildContent() {
  return (
    <Box title="Meeting notes">
      <p>Review React component props.</p>
      <ul><li>Props</li><li>Composition</li></ul>
    </Box>
  );
}
