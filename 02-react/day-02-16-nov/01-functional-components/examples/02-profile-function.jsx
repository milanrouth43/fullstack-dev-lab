/**
 * Functional Components | Profile Component
 *
 * Goal: Combine props with an ordinary formatting function.
 *
 * How it works:
 * 1. The parent creates two Profile elements.
 * 2. Each Profile receives props.
 * 3. The helper formats the name before JSX renders it.
 *
 * Try it: Add another profile using the same component and different values.
 */

function formatName(firstName, lastName) {
  return `${firstName} ${lastName}`.trim();
}

function Profile({ firstName, lastName, department }) {
  const fullName = formatName(firstName, lastName);
  return <p>{fullName} — {department}</p>;
}

export default function ProfilePage() {
  return (
    <section>
      <Profile firstName="Asha" lastName="Sen" department="IT" />
      <Profile firstName="Ravi" lastName="Shah" department="HR" />
    </section>
  );
}
