
import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);

    // Track whether a rendering error occurred
    this.state = {
      hasError: false
    };
  }

  // Update state when a child component crashes
  static getDerivedStateFromError() {
    return {
      hasError: true
    };
  }

  // Display error details in the browser console
  componentDidCatch(error, info) {
    console.error("React rendering error:", error);
    console.error("Component stack:", info.componentStack);
  }

  render() {
    // Show a fallback message if an error occurs
    if (this.state.hasError) {
      return (
        <div
          style={{
            maxWidth: "600px",
            margin: "50px auto",
            padding: "25px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            backgroundColor: "white"
          }}
        >
          <h2>Something went wrong.</h2>

          <p>
            There was a problem displaying the application.
          </p>

          <button
            type="button"
            onClick={() => window.location.assign("/")}
          >
            Go to Home
          </button>
        </div>
      );
    }

    // Display application normally
    return this.props.children;
  }
}

export default ErrorBoundary;
