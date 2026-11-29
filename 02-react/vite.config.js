import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Enable React JSX and fast refresh.
export default defineConfig({ plugins: [react()] });
