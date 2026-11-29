import { useState } from "react";
import { createPost } from "./services.js";

export default function ServicePost() {
  const [message, setMessage] = useState("");

  async function handleClick() {
    setMessage("Sending...");
    try {
      // createPost handles the fetch request in another file.
      const post = await createPost({ title: "Hello API", body: "Practice", userId: 1 });
      setMessage(`Created sample post with ID ${post.id}`);
    } catch {
      setMessage("Could not send the request.");
    }
  }

  return <section><h2>Service POST</h2><button onClick={handleClick}>Send</button><p>{message}</p></section>;
}
