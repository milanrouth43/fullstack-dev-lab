import { useState } from "react";

export default function EditRecord() {
  const [people, setPeople] = useState([{ id: 1, name: "Riya" }]);
  const [newName, setNewName] = useState("");

  function updatePerson() {
    if (!newName.trim()) return;
    // map returns a new array with the matching record updated.
    setPeople(people.map(person =>
      person.id === 1 ? { ...person, name: newName.trim() } : person
    ));
    setNewName("");
  }

  return (
    <section>
      <h2>Edit a Record</h2>
      <p>Current name: {people[0].name}</p>
      <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="New name" />
      <button onClick={updatePerson}>Update</button>
    </section>
  );
}
