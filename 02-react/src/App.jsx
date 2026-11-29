import { examples } from "./examples.js";

// Select the example to display.

const selectedExample = "day-01-13-nov/01-react-fundamentals/01-hello-react";

// const selectedExample = "day-04-25-nov/01-api-introduction/01-http-methods";


export default function App() {
  const Example = examples[selectedExample];

  if (!Example) {
    return <p>Example not found. Check the ID in App.jsx.</p>;
  }

  return (
    <main>
      <h1>React Examples</h1>
      <Example />
    </main>
  );
}
