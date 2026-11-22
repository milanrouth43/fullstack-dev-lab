import { formatEmployee, defaultDepartment } from "./modules.js";

const employee = { name: "  Asha   Sen ", department: defaultDepartment };
console.log(formatEmployee(employee)); // Asha Sen (General)
