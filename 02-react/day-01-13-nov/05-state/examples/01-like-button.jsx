/**
 * State | Like Button
 *
 * Goal: Update a boolean value with state.
 *
 * How it works:
 * 1. State begins as `false`.
 * 2. Clicking the button passes the opposite boolean to `setLiked`.
 * 3. React re-renders the message and button label.
 *
 * Try it: Change the initial state to true and explain the first button label.
 */

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <section>
      <p>{liked ? "You liked this" : "Not liked yet"}</p>
      <button onClick={() => setLiked(!liked)}>
        {liked ? "Unlike" : "Like"}
      </button>
    </section>
  );
}
