import { useEffect, useState } from "react";
import axios from "axios";

export default function AxiosGet() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // axios puts the returned JSON inside response.data.
    axios.get("https://jsonplaceholder.typicode.com/users?_limit=3")
      .then(response => setUsers(response.data))
      .catch(() => setError("Could not fetch users"));
  }, []);

  if (error) return <p role="alert">{error}</p>;

  return (
    <section>
      <h2>Axios GET</h2>
      {users.length === 0 ? <p>Loading...</p> : users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </section>
  );
}
