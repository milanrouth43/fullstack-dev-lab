/**
 * Conditional Rendering | Login / Logout
 *
 * Goal: Switch between guest and signed-in views.
 *
 * How it works:
 * 1. `loggedIn` starts false.
 * 2. The ternary chooses the greeting and button label.
 * 3. Clicking flips the boolean and updates both.
 *
 * Try it: Change the logged-in state’s initial value and note the corresponding button text.
 */

import { useState } from "react";

export default function LoginLogout() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <section>
      <h1>{loggedIn ? "Welcome back" : "Welcome, guest"}</h1>
      <button onClick={() => setLoggedIn(value => !value)}>
        {loggedIn ? "Logout" : "Login"}
      </button>
    </section>
  );
}
