import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);

  // Share both the value and the function used to change it.
  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemePanel() {
  // Read shared state from the closest ThemeProvider.
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <div style={{ background: dark ? "#222" : "#eee", color: dark ? "white" : "black", padding: 16 }}>
      <p>Current theme: {dark ? "Dark" : "Light"}</p>
      <button onClick={() => setDark(current => !current)}>Switch Theme</button>
    </div>
  );
}

export default function ThemeContextExample() {
  return (
    <ThemeProvider>
      <section>
        <h2>Theme Context</h2>
        <ThemePanel />
      </section>
    </ThemeProvider>
  );
}
