const scores = [6, 8, 9];
const doubled = scores.map(score => score * 2);
const total = scores.reduce((sum, score) => sum + score, 0);

const learner = {
  name: "Milan",
  // Method syntax gets `this` from the object used to call it.
  introduce() { return `Hello, ${this.name}`; },
};

console.log(doubled); // [12, 16, 18]
console.log(total); // 23
console.log(learner.introduce()); // Hello, Milan

// Arrow functions capture `this` from their surrounding scope;
// they are not a drop-in replacement for object methods.
