# Lists and Keys — Questions & Answers

[Topic overview](./README.md) · [Day overview](../README.md)

## Concepts

<details>
<summary>Why use <code>map()</code> for rendering lists?</summary>

It transforms every array item into a React element.

</details>

<details>
<summary>What is a React key?</summary>

A special prop React uses to identify list items across renders.

</details>

<details>
<summary>Why use <code>person.id</code> instead of an array index?</summary>

A stable ID stays associated with the same item when rows are inserted, deleted or reordered.

</details>

<details>
<summary>Does a child component receive <code>key</code> inside its props?</summary>

No. `key` is used by React and is not available as a normal child prop; pass `id` separately if needed.

</details>

## Code and behavior

<details>
<summary>Where should <code>key</code> be placed for <code>&lt;ProductCard /&gt;</code>?</summary>

On the `<ProductCard>` element created in the map.

</details>

<details>
<summary>How does the filtered list update?</summary>

The selected department changes state, React recalculates the filtered array, and renders the matching items.

</details>

<details>
<summary>What happens if a list is empty?</summary>

The map returns an empty array of elements, so nothing is displayed unless an empty-state message is added.

</details>

<details>
<summary>Must keys be globally unique?</summary>

No. They need to be unique among siblings in the same list.

</details>

<details>
<summary>Walk through <code>01-render-names.jsx</code> from start to finish.</summary>

map creates one list element for each array item. `key={person.id}` gives each item a stable identity. React renders three names.

</details>

<details>
<summary>Walk through <code>02-product-cards.jsx</code> from start to finish.</summary>

The array contains two products. The map creates two ProductCard elements. Each card receives its product as a prop and a stable key.

</details>

<details>
<summary>Walk through <code>03-filtered-list.jsx</code> from start to finish.</summary>

The selected department is state. filter returns matching employees. map renders only the filtered employees.

</details>
