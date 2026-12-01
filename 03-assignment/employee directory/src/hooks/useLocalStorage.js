
import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  // Get saved value from browser storage
  const [value, setValue] = useState(() => {
    try {
      const savedValue = localStorage.getItem(key);

      return savedValue !== null
        ? JSON.parse(savedValue)
        : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  // Save value whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Unable to save preference.", error);
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
