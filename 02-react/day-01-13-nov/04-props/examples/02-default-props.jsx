/**
 * Props | Optional Props
 *
 * Goal: Give an optional role a default value.
 *
 * How it works:
 * 1. Asha receives the role from the parent.
 * 2. Neha does not pass a role, so the default is used.
 * 3. The component renders both with the same layout.
 *
 * Try it: Remove Asha’s role prop and explain the output produced by the default value.
 */

function Profile({ name, role = "Trainee" }) {
  return <p>{name} — {role}</p>;
}

export default function DefaultProps() {
  return (
    <section>
      <Profile name="Asha" role="Developer" />
      <Profile name="Neha" />
    </section>
  );
}
