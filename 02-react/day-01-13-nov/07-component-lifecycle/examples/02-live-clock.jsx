/**
 * Component Lifecycle | Timer Cleanup
 *
 * Goal: Start an interval and stop it when the component disappears.
 *
 * How it works:
 * 1. The effect starts an interval when Clock mounts.
 * 2. Each tick updates the displayed time.
 * 3. Unmounting Clock clears the interval to avoid unnecessary work.
 *
 * Try it: Stop the clock and check that the displayed time stops changing until it is started again.
 */

import { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    // Start a timer and remember its ID so we can stop it later.
    const timerId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    // Without cleanup, the old timer could continue running.
    return () => clearInterval(timerId);
  }, []);

  return <p>Current time: {time}</p>;
}

export default function LiveClock() {
  const [running, setRunning] = useState(true);
  return (
    <section>
      <button onClick={() => setRunning(value => !value)}>
        {running ? "Stop clock" : "Start clock"}
      </button>
      {running && <Clock />}
    </section>
  );
}
