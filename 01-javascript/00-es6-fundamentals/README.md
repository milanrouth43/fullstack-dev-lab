# ES6+ fundamentals

[← JavaScript index](../README.md)  ·  [Review questions](./QUESTIONS.md)  ·  [Full code](./es6-fundamentals.js)

---

## Overview

ES6 refers to ECMAScript 2015, which introduced features such as `let`, `const`, arrow functions, destructuring, and modules. **ES6+** also includes later features such as `async`/`await` and nullish coalescing. These features appear throughout modern JavaScript and React code.

### Key points

- `const` stores the employee list; neither the array nor its objects are frozen.
- Destructuring in callback parameters removes repeated property access.
- `filter()` chooses records, `map()` formats them, and `reduce()` counts them.
- `...employees` creates a new outer array; it does not clone every employee.

## Code example

```js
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
```

**Run it:** `node 00-es6-fundamentals/es6-fundamentals.js` from the `01-javascript` directory. 

### Execution flow

1. `employees` starts with three records.
2. `activeLabels` first removes inactive employees, then formats their names and teams.
3. `nextEmployees` contains a fourth record; the original list still has three.
4. `totalsByTeam` groups the four records under `UI`, `API`, and `QA`.

## Implementation notes

Do not treat ES6+ as one specific release. `async`/`await` was standardized in ES2017, and `??` was added later.

