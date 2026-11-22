const learner = { name: "Milan", topics: ["JavaScript"] };
let completedCount = 0;

for (const topic of learner.topics) {
  completedCount += 1;
  console.log(`Completed: ${topic}`);
}

// const protects the binding, not the contents of an object.
learner.topics.push("React");
console.log(completedCount); // 1
console.log(learner.topics); // ['JavaScript', 'React']

if (true) {
  const session = "ES6 practice";
  console.log(session);
}
// session is not available here: it was block-scoped.
