/**
 * useEffect Hook | Interval and Cleanup
 *
 * Goal: A ticking timer that cleans up after itself.
 *
 * How it works:
 * 1. The effect creates an interval when running is true.
 * 2. Every second the interval increments state.
 * 3. Pause changes running, React cleans up the old interval, then the next effect does not start one.
 *
 * Try it: Pause the timer, reset it, and resume; identify when the interval is cleared.
 */

import { useEffect, useState } from "react";

export default function IntervalCleanup() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    // Paused? Do not start a new interval.
    if (!running) return;
    const timerId = setInterval(() => {
      setSeconds(current => current + 1);
    }, 1000);
    // Cleanup prevents multiple intervals from accumulating.
    return () => clearInterval(timerId);
  }, [running]);

  return (
    <section>
      <h1>Seconds: {seconds}</h1>
      <button onClick={() => setRunning(value => !value)}>
        {running ? "Pause" : "Resume"}
      </button>
      <button onClick={() => setSeconds(0)}>Reset</button>
    </section>
  );
}
