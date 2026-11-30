import { useEffect, useState } from "react";

// Custom hooks start with "use" and may call built-in hooks.
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Request failed");
        setData(await response.json());
      } catch (err) {
        // A cancelled request should not show an error.
        if (err.name !== "AbortError") setError("Unable to load users.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadData();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

export default function UseFetchExample() {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users?_limit=3");

  return (
    <section>
      <h2>Custom useFetch Hook</h2>
      {loading && <p>Loading users...</p>}
      {error && <p role="alert">{error}</p>}
      {data && <ul>{data.map(user => <li key={user.id}>{user.name}</li>)}</ul>}
    </section>
  );
}
