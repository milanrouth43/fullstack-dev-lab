import { useEffect, useState } from "react";

export default function FetchUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Fetch runs once when this component loads.
    fetch("https://jsonplaceholder.typicode.com/users?_limit=3")
      .then(response => {
        if (!response.ok) throw new Error("Could not load users");
        return response.json();
      })
      .then(data => setUsers(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <section>
      <h2>User List</h2>
      {users.map(user => <p key={user.id}>{user.name}</p>)}
    </section>
  );
}
