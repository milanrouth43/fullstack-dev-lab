/**
 * Functional Components | Greeting Component
 *
 * Goal: Return JSX from a plain function component.
 *
 * How it works:
 * 1. React renders the parent.
 * 2. The parent uses the Greeting function as a component.
 * 3. Greeting returns a heading.
 *
 * Try it: Rename the displayed greeting by changing only the function component’s returned JSX.
 */

function Greeting() {
  return <h1>Welcome to React</h1>;
}

export default function GreetingPage() {
  return <Greeting />;
}
