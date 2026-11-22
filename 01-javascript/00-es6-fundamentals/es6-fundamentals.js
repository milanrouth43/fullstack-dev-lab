// Several modern JavaScript features working together.
const employees = [
  { id: 101, name: "Asha", team: "UI", active: true },
  { id: 102, name: "Ravi", team: "API", active: false },
  { id: 103, name: "Neha", team: "UI", active: true },
];

const describe = ({ name, team }) => `${name} works on ${team}`;
const activeLabels = employees.filter(({ active }) => active).map(describe);
const newEmployee = { id: 104, name: "Kabir", team: "QA", active: true };
const nextEmployees = [...employees, newEmployee];
const totalsByTeam = nextEmployees.reduce((totals, { team }) => {
  totals[team] = (totals[team] ?? 0) + 1;
  return totals;
}, {});

console.log(activeLabels); // ['Asha works on UI', 'Neha works on UI']
console.log(employees.length, nextEmployees.length); // 3 4
console.log(totalsByTeam); // { UI: 2, API: 1, QA: 1 }
