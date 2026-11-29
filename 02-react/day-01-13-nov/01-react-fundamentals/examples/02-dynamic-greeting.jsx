/**
 * React Fundamentals | Dynamic Greeting
 *
 * Goal: Display different text using a regular JavaScript variable.
 *
 * How it works:
 * 1. Variables hold the name and topic.
 * 2. The expressions in braces read those variables.
 * 3. Changing the values and saving the file updates the output in Vite.
 *
 * Try it: Change `learner` and `topic`, then explain why `{learner}` shows the new value.
 */

export default function DynamicGreeting() {
  const learner = "Asha";
  const topic = "React";

  return (
    <section>
      <h1>Welcome, {learner}</h1>
      <p>Current topic: {topic}</p>
    </section>
  );
}
