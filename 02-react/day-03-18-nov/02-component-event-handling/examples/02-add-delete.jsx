/**
 * Event Handling Between Components | Add and Delete Items
 *
 * Goal: The child requests deletion of a specific item.
 *
 * How it works:
 * 1. The parent keeps the items array in state.
 * 2. Adding creates a new item with a unique ID.
 * 3. The child calls `onDelete(item.id)` and the parent filters out that item.
 *
 * Try it: Add two items, delete the first, and explain why `filter` returns a new array.
 */

import { useState } from "react";

function ItemRow({ item, onDelete }) {
  return (
    <li>
      {item.name}
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </li>
  );
}

export default function AddDelete() {
  const [items, setItems] = useState([{ id: 1, name: "First item" }]);
  const [nextId, setNextId] = useState(2);

  function addItem() {
    // Create a NEW array; never push directly into React state.
    setItems(current => [...current, { id: nextId, name: `Item ${nextId}` }]);
    setNextId(current => current + 1);
  }

  function deleteItem(id) {
    // Keep all items except the item with the matching ID.
    setItems(current => current.filter(item => item.id !== id));
  }

  return (
    <section>
      <button onClick={addItem}>Add item</button>
      <ul>{items.map(item => <ItemRow key={item.id} item={item} onDelete={deleteItem} />)}</ul>
    </section>
  );
}
