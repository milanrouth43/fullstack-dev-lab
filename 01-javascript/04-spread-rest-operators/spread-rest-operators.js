const original = [{ id: 1, name: "Asha" }];
const withNewMember = [...original, { id: 2, name: "Ravi" }];
const revisedFirst = { ...original[0], name: "Asha Sen" };

function average(...scores) {
  if (scores.length === 0) return 0;
  return scores.reduce((total, score) => total + score, 0) / scores.length;
}

console.log(original.length, withNewMember.length); // 1 2
console.log(revisedFirst, original[0]); // different name; original untouched
console.log(average(6, 8, 10)); // 8
// Spread copies one level; nested objects can still share references.
