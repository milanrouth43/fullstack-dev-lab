/**
 * Lists and Keys | Render a List
 *
 * Goal: Display a list of names.
 *
 * How it works:
 * 1. map creates one list element for each array item.
 * 2. `key={person.id}` gives each item a stable identity.
 * 3. React renders three names.
 *
 * Try it: Add one more name with a unique key and check the list output.
 */

export default function RenderNames() {
  const names = [
    { id: 1, name: "Asha" },
    { id: 2, name: "Ravi" },
    { id: 3, name: "Neha" }
  ];

  return (
    <section>
      <h1>Team</h1>
      <ul>
        {names.map(person => <li key={person.id}>{person.name}</li>)}
      </ul>
    </section>
  );
}
