// This is a small API service file, separate from React components.
// You can override the URL using VITE_API_BASE_URL in a local .env file.
const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://jsonplaceholder.typicode.com";

export async function getUsers() {
  const response = await fetch(`${BASE_URL}/users?_limit=3`);
  if (!response.ok) throw new Error("Request failed");
  return response.json();
}

export async function createPost(post) {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post),
  });
  if (!response.ok) throw new Error("Request failed");
  return response.json();
}
