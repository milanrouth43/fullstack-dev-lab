import { useState } from "react";
import axios from "axios";

export default function AxiosPost() {
  const [message, setMessage] = useState("");

  async function addPost() {
    setMessage("Sending request...");
    try {
      // This is a sample API: writes are simulated, not saved.
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        { title: "React practice", body: "Learning Axios", userId: 1 }
      );
      setMessage(`Server responded with post ID: ${response.data.id}`);
    } catch {
      setMessage("Request failed. Check your connection.");
    }
  }

  return <section><h2>Axios POST</h2><button onClick={addPost}>Add Post</button><p>{message}</p></section>;
}
