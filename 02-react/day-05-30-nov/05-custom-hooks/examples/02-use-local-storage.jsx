import { useEffect, useState } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    // Read the saved value once when the component starts.
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initialValue : JSON.parse(saved);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    // Save the latest value whenever it changes.
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export default function UseLocalStorageExample() {
  const [name, setName] = useLocalStorage("practice-display-name", "");

  return (
    <section>
      <h2>Custom useLocalStorage Hook</h2>
      <input value={name} onChange={event => setName(event.target.value)} placeholder="Enter a name" />
      <p>Saved name: {name || "None"}</p>
      <button onClick={() => setName("")}>Clear</button>
      <p>Refresh the page to check that the name is saved.</p>
    </section>
  );
}
