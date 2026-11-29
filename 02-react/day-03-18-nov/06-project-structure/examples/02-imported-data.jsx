/**
 * Project Structure Best Practices | Separate Data Module
 *
 * Goal: Read employee data from a separate JavaScript module.
 *
 * How it works:
 * 1. The array lives in a separate team-data.js file.
 * 2. The component imports the data it needs.
 * 3. map renders one list item per team member.
 *
 * Try it: Add a member to `team-data.js` and confirm the JSX renders the new list item.
 */

import { teamMembers } from "./team-data.js";

export default function ImportedData() {
  return (
    <section>
      <h1>Team members</h1>
      <ul>{teamMembers.map(member => (
        <li key={member.id}>{member.name} — {member.role}</li>
      ))}</ul>
    </section>
  );
}
