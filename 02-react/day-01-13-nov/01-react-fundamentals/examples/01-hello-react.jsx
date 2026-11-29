/**
 * React Fundamentals | Hello React
 *
 * Goal: A component returning a heading and paragraph.
 *
 * How it works:
 * 1. The component is a JavaScript function.
 * 2. The return value is JSX.
 * 3. React displays the heading and paragraph inside the root element.
 *
 * Try it: Change the heading and add one more paragraph. Identify the JSX returned by the component.
 */

export default function HelloReact() {
  return (
    <section>
      <h1>Hello, React!</h1>
      <p>This content comes from a React component.</p>
    </section>
  );
}
