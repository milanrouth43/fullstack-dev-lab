
import { PreferencesContext } from "./PreferencesContext";
import useLocalStorage from "../hooks/useLocalStorage";

function PreferencesProvider({ children }) {
  // Save username in localStorage
  const [userName, setUserName] = useLocalStorage(
    "employee-username",
    "Guest"
  );

  // Save selected theme in localStorage
  const [theme, setTheme] = useLocalStorage(
    "employee-theme",
    "light"
  );

  // Switch between light and dark mode
  function toggleTheme() {
    setTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );
  }

  return (
    <PreferencesContext.Provider
      value={{
        userName,
        setUserName,
        theme,
        toggleTheme
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export default PreferencesProvider;
