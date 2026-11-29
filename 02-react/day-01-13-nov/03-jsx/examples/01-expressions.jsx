/**
 * JSX | JSX Expressions
 *
 * Goal: Show calculated values inside JSX.
 *
 * How it works:
 * 1. JavaScript calculates `price * quantity` as 750.
 * 2. Braces insert that result into the JSX.
 * 3. React displays the resulting text.
 *
 * Try it: Change `price` to 175 and `quantity` to 4. Predict the displayed total before saving.
 */

export default function JsxExpressions() {
  const price = 250;
  const quantity = 3;

  return (
    <section>
      <h1>Order summary</h1>
      <p>Price: ₹{price}</p>
      <p>Quantity: {quantity}</p>
      <strong>Total: ₹{price * quantity}</strong>
    </section>
  );
}
