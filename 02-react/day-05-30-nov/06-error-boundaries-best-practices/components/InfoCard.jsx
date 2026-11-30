// A small reusable component kept in its own file.
export default function InfoCard({ title, description }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
