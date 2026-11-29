import { useEffect, useState } from "react";

export default function FetchPost() {
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    // Get one post by its ID.
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then(response => {
        if (!response.ok) throw new Error("Post not found");
        return response.json();
      })
      .then(data => setPost(data))
      .catch(err => setError(err.message));
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (!post) return <p>Loading post...</p>;

  return <section><h2>{post.title}</h2><p>{post.body}</p></section>;
}
