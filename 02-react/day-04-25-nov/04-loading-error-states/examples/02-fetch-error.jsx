import { useState } from "react";

export default function FetchError() {
  const [status, setStatus] = useState("idle");

  async function loadData() {
    setStatus("loading");
    try {
      // This path intentionally does not exist, to demonstrate an error.
      const response = await fetch("https://jsonplaceholder.typicode.com/not-found");
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section>
      <h2>Error Handling</h2>
      <button onClick={loadData}>Load / Retry</button>
      {status === "loading" && <p>Loading...</p>}
      {status === "error" && <p role="alert">Something went wrong.</p>}
      {status === "success" && <p>Success!</p>}
    </section>
  );
}
