const employees = [
  { id: 1, name: "Asha", department: "UI", active: true },
  { id: 2, name: "Ravi", department: "API", active: false },
  { id: 3, name: "Neha", department: "UI", active: true },
];

const activeNames = employees.filter(e => e.active).map(e => e.name);
const countByDepartment = employees.reduce((counts, { department }) => {
  counts[department] = (counts[department] ?? 0) + 1;
  return counts;
}, {});
const firstInactive = employees.find(e => !e.active);
const hasApiMember = employees.some(e => e.department === "API");

console.log(activeNames); // ['Asha', 'Neha']
console.log(countByDepartment); // { UI: 2, API: 1 }
console.log(firstInactive.name, hasApiMember); // Ravi true
console.log(employees.length); // 3; no mutation
