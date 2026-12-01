
import { useState, useEffect } from "react";

function useFetch(requestFunction) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      setLoading(true);
      setError("");

      try {
        const result = await requestFunction();

        if (!ignore) {
          setData(result);
        }
      } catch (error) {
        if (!ignore) {
          setError("Unable to load data.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      ignore = true;
    };
  }, [requestFunction]);

  return { data, loading, error };
}

export default useFetch;
