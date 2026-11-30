import { Component, useState } from "react";

// Error boundaries currently use a class component in React.
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    // Display a fallback when a child throws while rendering.
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <p role="alert">Something went wrong in the example.</p>
          <button onClick={() => this.setState({ hasError: false })}>Try Again</button>
        </div>
      );
    }

    return this.props.children;
  }
}

function EmployeePreview() {
  const [broken, setBroken] = useState(false);
  if (broken) throw new Error("Example render error");

  return <button onClick={() => setBroken(true)}>Simulate Render Error</button>;
}

export default function ErrorBoundaryExample() {
  return (
    <section>
      <h2>Error Boundary</h2>
      <ErrorBoundary>
        <EmployeePreview />
      </ErrorBoundary>
    </section>
  );
}
