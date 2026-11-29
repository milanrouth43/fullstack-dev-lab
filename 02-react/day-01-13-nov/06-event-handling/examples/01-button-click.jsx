/**
 * Event Handling | Button Click
 *
 * Goal: Respond to a click with an alert.
 *
 * How it works:
 * 1. `onClick` receives the function reference.
 * 2. The function runs only when the user clicks.
 * 3. The browser shows a message.
 *
 * Try it: Edit the text shown after the button is clicked, then locate the event handler.
 */

export default function ButtonClick() {
  function handleClick() {
    window.alert("Button clicked!");
  }

  return <button onClick={handleClick}>Click me</button>;
}
