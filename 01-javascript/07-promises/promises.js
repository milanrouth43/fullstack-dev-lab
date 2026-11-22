function getEmployee(id) {
  return new Promise((resolve, reject) => {
    if (id < 1) return reject(new Error("Employee id must be positive"));
    resolve({ id, name: id === 1 ? "Asha" : "New employee" });
  });
}

getEmployee(1)
  .then(employee => employee.name.toUpperCase())
  .then(name => console.log("Loaded:", name))
  .catch(error => console.error("Could not load:", error.message))
  .finally(() => console.log("Request finished"));

getEmployee(0).catch(error => console.log("Validation:", error.message));
// A Promise settles once. `.then()` returns another Promise.
