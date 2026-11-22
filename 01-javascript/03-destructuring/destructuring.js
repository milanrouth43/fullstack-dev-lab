const employee = {
  id: 41,
  name: "Asha",
  contact: { city: "Pune" },
};

const { name: employeeName, role = "Developer", contact: { city } } = employee;
const [first, , third = "Not assigned"] = ["React", "CSS"];

function renderBadge({ name, role = "Member" }) {
  return `${name} · ${role}`;
}

console.log(employeeName, role, city); // Asha Developer Pune
console.log(first, third); // React Not assigned
console.log(renderBadge({ name: "Neha" })); // Neha · Member
// Nested destructuring needs the nested object to exist.
