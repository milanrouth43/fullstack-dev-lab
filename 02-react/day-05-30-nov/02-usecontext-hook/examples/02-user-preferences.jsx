import { createContext, useContext, useState } from "react";

const PreferencesContext = createContext(null);

function PreferencesProvider({ children }) {
  const [name, setName] = useState("Aman");

  return (
    <PreferencesContext.Provider value={{ name, setName }}>
      {children}
    </PreferencesContext.Provider>
  );
}

function Header() {
  const { name } = useContext(PreferencesContext);
  return <h3>Welcome, {name}</h3>;
}

function ProfileEditor() {
  const { name, setName } = useContext(PreferencesContext);
  return (
    <label>
      Display name: {" "}
      <input value={name} onChange={event => setName(event.target.value)} />
    </label>
  );
}

export default function UserPreferences() {
  return (
    <PreferencesProvider>
      <section>
        <h2>User Preferences</h2>
        <Header />
        <ProfileEditor />
      </section>
    </PreferencesProvider>
  );
}
