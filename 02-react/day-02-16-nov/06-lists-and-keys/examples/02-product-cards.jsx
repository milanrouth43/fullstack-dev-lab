/**
 * Lists and Keys | Product Cards
 *
 * Goal: Repeat a component for multiple products.
 *
 * How it works:
 * 1. The array contains two products.
 * 2. The map creates two ProductCard elements.
 * 3. Each card receives its product as a prop and a stable key.
 *
 * Try it: Add a new product with a unique ID without duplicating the card layout.
 */

function ProductCard({ product }) {
  return (
    <article>
      <h2>{product.name}</h2>
      <p>₹{product.price}</p>
    </article>
  );
}

export default function ProductCards() {
  const products = [
    { id: "p1", name: "Notebook", price: 80 },
    { id: "p2", name: "Pen", price: 15 }
  ];
  return (
    <section>
      {products.map(product => <ProductCard key={product.id} product={product} />)}
    </section>
  );
}
