// Import JSX examples from the dated topic folders.
const files = import.meta.glob("../day-*/**/examples/*.jsx", { eager: true });

export const examples = {};

for (const path in files) {
  // Convert a file path into its example ID.
  const parts = path.replace("../", "").split("/");
  const day = parts[0];
  const topic = parts[1];
  const fileName = parts[3].replace(".jsx", "");

  examples[`${day}/${topic}/${fileName}`] = files[path].default;
}
