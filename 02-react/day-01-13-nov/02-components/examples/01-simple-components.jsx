/**
 * Components | Header and Footer
 *
 * Goal: Compose small components into one page.
 *
 * How it works:
 * 1. `Header` and `Footer` each return one UI fragment.
 * 2. `SimpleComponents` renders both child components.
 * 3. React combines their output in the given order.
 *
 * Try it: Add a new `Navigation` component and render it between `Header` and the paragraph.
 */

function Header() {
  return <h1>Learning Dashboard</h1>;
}

function Footer() {
  return <p>End of dashboard</p>;
}

export default function SimpleComponents() {
  return (
    <section>
      <Header />
      <p>Two components share the same page.</p>
      <Footer />
    </section>
  );
}
