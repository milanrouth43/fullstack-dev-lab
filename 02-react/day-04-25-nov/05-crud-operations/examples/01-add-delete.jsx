import { useState } from "react";

export default function AddDelete() {
  const [name, setName] = useState("");
  const [people, setPeople] = useState([{ id: 1, name: "Riya" }]);

  function addPerson() {
    if (!name.trim()) return;
    // Create a new array, rather than modifying state directly.
    setPeople([...people, { id: Date.now(), name: name.trim() }]);
    setName("");
  }

  function deletePerson(id) {
    // Filter leaves out the selected item.
    setPeople(people.filter(person => person.id !== id));
  }

  return (
    <section>
      <h2>Add and Delete</h2>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter a name" />
      <button onClick={addPerson}>Add</button>
      {people.map(person => (
        <p key={person.id}>
          {person.name} <button onClick={() => deletePerson(person.id)}>Delete</button>
        </p>
      ))}
    </section>
  );
}
