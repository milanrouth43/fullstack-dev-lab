/**
 * Components | Reusable Cards
 *
 * Goal: Use one component to show multiple team members.
 *
 * How it works:
 * 1. `MemberCard` is declared once.
 * 2. Each use passes a different name and role.
 * 3. The parent renders two cards without duplicating the layout.
 *
 * Try it: Render a third `MemberCard` with a different role without copying the card markup.
 */

function MemberCard({ name, role }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Role: {role}</p>
    </article>
  );
}

export default function ReusableCards() {
  return (
    <section>
      <MemberCard name="Asha" role="Developer" />
      <MemberCard name="Ravi" role="Designer" />
    </section>
  );
}
