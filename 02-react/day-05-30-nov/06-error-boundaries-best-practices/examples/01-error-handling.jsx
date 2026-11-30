import { useState } from "react";

export default function ErrorHandlingExample() {
  const [input, setInput] = useState('{"name":"Riya"}');
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  function readJson() {
    try {
      // JSON.parse throws an error if the input is not valid JSON.
      const data = JSON.parse(input);
      setResult(data.name || "Name not found");
      setError("");
    } catch {
      setResult("");
      setError("Please enter valid JSON.");
    }
  }

  return (
    <section>
      <h2>Handling an Error</h2>
      <textarea value={input} onChange={event => setInput(event.target.value)} rows={3} />
      <button onClick={readJson}>Read JSON</button>
      {result && <p>Name: {result}</p>}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
