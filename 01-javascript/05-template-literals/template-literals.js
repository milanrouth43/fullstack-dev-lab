const person = { name: "Milan", completed: 4 };
const report = `${person.name} completed ${person.completed} topics.`;
const message = `Learning log
------------
${report}
Next up: React practice.`;

const formatTopic = (index, title) => `${index.toString().padStart(2, "0")}. ${title}`;
console.log(report);
console.log(message);
console.log(formatTopic(3, "Destructuring")); // 03. Destructuring
// ${...} is an expression, not arbitrary code statements.
