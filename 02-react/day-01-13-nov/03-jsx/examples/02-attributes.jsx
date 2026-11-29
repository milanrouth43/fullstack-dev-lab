/**
 * JSX | JSX Attributes
 *
 * Goal: Set a class name, accessible label and inline style.
 *
 * How it works:
 * 1. `className` sets a CSS class.
 * 2. `htmlFor` associates the label with the input ID.
 * 3. The style object chooses a font weight from a condition.
 *
 * Try it: Change `isImportant` to false and watch the text weight; inspect the label and input connection.
 */

export default function JsxAttributes() {
  const isImportant = true;

  return (
    <section className="notice">
      <label htmlFor="message">Message</label>
      <input id="message" defaultValue="Welcome" />
      <p style={{ fontWeight: isImportant ? "bold" : "normal" }}>
        JSX uses JavaScript expressions for dynamic styles.
      </p>
    </section>
  );
}
