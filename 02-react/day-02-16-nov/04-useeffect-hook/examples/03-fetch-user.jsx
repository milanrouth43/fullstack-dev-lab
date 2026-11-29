/**
 * useEffect Hook | Fetch from a Public API
 *
 * Goal: Fetch a user and display loading, success or error.
 *
 * How it works:
 * 1. The effect sends an HTTP request after mount.
 * 2. The UI initially shows a loading message.
 * 3. Success stores the returned user; failure displays an error.
 * 4. Cleanup aborts the request if the example unmounts.
 *
 * Try it: Disconnect the internet briefly and observe the error state. Reconnect and reload.
 */

import { useEffect, useState } from "react";

export default function FetchUser() {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    // Abort the request if this example is removed before it finishes.
    const controller = new AbortController();

    fetch("https://jsonplaceholder.typicode.com/users/1", {
      signal: controller.signal
    })
      .then(response => {
        // fetch only rejects for network problems, so also check HTTP status.
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then(data => {
        setUser(data);
        setStatus("success");
      })
      .catch(error => {
        if (error.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, []);

  if (status === "loading") return <p>Loading user...</p>;
  if (status === "error") return <p>Could not fetch the user. Check your internet connection.</p>;

  return (
    <section>
      <h1>User details</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </section>
  );
}
