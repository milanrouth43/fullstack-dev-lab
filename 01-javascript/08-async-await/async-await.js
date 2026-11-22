function getEmployee(id) {
  return Promise.resolve({ id, name: "Asha" });
}

async function loadEmployee(id) {
  try {
    const employee = await getEmployee(id);
    return `${employee.id}: ${employee.name}`;
  } catch (error) {
    console.error("Could not load employee:", error.message);
    return null;
  }
}

async function main() {
  console.log("Starting request");
  const result = await loadEmployee(1);
  console.log("Loaded:", result);
}

main().catch(console.error);
// Await suspends this async function, not the JavaScript thread.
