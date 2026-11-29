/**
 * Conditional Rendering | Empty List State
 *
 * Goal: Show a message when there are no items.
 *
 * How it works:
 * 1. The empty array displays the empty message.
 * 2. Adding an item changes the array, so the list appears.
 * 3. Clear resets the array and restores the empty message.
 *
 * Try it: Remove the sample entries and check which empty-state message appears.
 */

import { useState } from "react";

export default function EmptyState() {
  const [items, setItems] = useState([]);

  return (
    <section>
      <h1>Items</h1>
      {items.length === 0 ? (
        <p>No items added yet.</p>
      ) : (
        <ul>{items.map(item => <li key={item.id}>{item.name}</li>)}</ul>
      )}
      <button onClick={() => setItems(current => [
        ...current,
        { id: current.length + 1, name: `Item ${current.length + 1}` }
      ])}>Add item</button>
      <button onClick={() => setItems([])}>Clear</button>
    </section>
  );
}
