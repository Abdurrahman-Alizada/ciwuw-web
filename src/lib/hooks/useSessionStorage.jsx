import { useState, useEffect } from "react";

const useSessionStorage = (key) => {
  const [value, setValue] = useState(() => {
    if (typeof window !== "undefined") {
      return JSON.parse(sessionStorage.getItem(key));
    }
    return null;
  });

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === key) {
        setValue(JSON.parse(event.newValue));
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [key]);

  const setSessionStorage = (newValue) => {
    setValue(newValue);
    sessionStorage.setItem(key, JSON.stringify(newValue));
    // Dispatch custom event
    window.dispatchEvent(new Event("local-storage-change"));
  };

  return [value, setSessionStorage];
};

export default useSessionStorage;
