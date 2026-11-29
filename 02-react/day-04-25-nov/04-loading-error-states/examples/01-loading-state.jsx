import { useEffect, useState } from "react";

export default function LoadingState() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // A timer simulates data taking time to load.
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section>
      <h2>Loading State</h2>
      {loading ? <p>Loading...</p> : <p>Data is ready!</p>}
    </section>
  );
}
