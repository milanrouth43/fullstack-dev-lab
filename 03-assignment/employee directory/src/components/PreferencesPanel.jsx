
import { useContext } from "react";
import { PreferencesContext } from "../context/PreferencesContext";

function PreferencesPanel() {
  const {
    userName,
    setUserName,
    theme,
    toggleTheme
  } = useContext(PreferencesContext);

  const darkMode = theme === "dark";

  return (
    <div
      style={{
        padding: "12px",
        marginTop: "15px",
        marginBottom: "15px",
        borderRadius: "6px",
        backgroundColor: darkMode ? "#263445" : "#e8edf3",
        color: darkMode ? "white" : "#222"
      }}
    >
      <h3>User Preferences</h3>

      <p>Current Theme: {theme}</p>

      <label htmlFor="user-name">Username: </label>

      <input
        id="user-name"
        type="text"
        value={userName}
        onChange={(event) => setUserName(event.target.value)}
        placeholder="Enter username"
      />

      <p>
        <button type="button" onClick={toggleTheme}>
          Switch to {darkMode ? "Light" : "Dark"} Mode
        </button>
      </p>
    </div>
  );
}

export default PreferencesPanel;
