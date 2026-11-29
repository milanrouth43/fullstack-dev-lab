/**
 * State | Score Tracker
 *
 * Goal: Update a number safely using the previous value.
 *
 * How it works:
 * 1. State starts at zero.
 * 2. Add 5 uses the latest pending score.
 * 3. Reset replaces the score with zero.
 *
 * Try it: Change the increment from 5 to 2. Click twice and explain the final state.
 */

import { useState } from "react";

export default function ScoreTracker() {
  const [score, setScore] = useState(0);

  return (
    <section>
      <h2>Score: {score}</h2>
      <button onClick={() => setScore(current => current + 5)}>Add 5</button>
      <button onClick={() => setScore(0)}>Reset</button>
    </section>
  );
}
