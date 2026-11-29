import { useEffect, useState } from "react";
import { getUsers } from "./services.js";

export default function ServiceGet() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // UI only calls the service; the service owns the API URL.
    getUsers()
      .then(data => setUsers(data))
      .catch(() => setError("Cannot load users"));
  }, []);

  return (
    <section>
      <h2>Users from a Service</h2>
      {error && <p role="alert">{error}</p>}
      {!error && users.length === 0 && <p>Loading...</p>}
      {users.map(user => <p key={user.id}>{user.name}</p>)}
    </section>
  );
}
