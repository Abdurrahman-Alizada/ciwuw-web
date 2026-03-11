import { useEffect, useState } from "react";

const useLocalStorage = (key) => {
  const [value, setValue] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedValue = localStorage.getItem(key);
      setValue(storedValue);
    }
  }, [key]);

  const setLocalStorage = (newValue) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(key, newValue);
      setValue(newValue);
    }
  };
  const getLocalStorage = () => {
    if (typeof window !== "undefined") {
      localStorage.getItem(key);
      setValue(newValue);
    }
  };

  const removeLocalStorage = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(key);
      setValue(null);
    }
  };

  return [value, setLocalStorage, removeLocalStorage, getLocalStorage];
};

export default useLocalStorage;
