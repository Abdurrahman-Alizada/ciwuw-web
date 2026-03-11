import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const getContrastTextColor = (color) => {
  // Convert color to lowercase to handle different formats
  color = color.toLowerCase();

  // Check if color is a hex color
  if (/^#([0-9A-F]{3}){1,2}$/i.test(color)) {
    // If hex color, calculate luminance
    const hexColor = color.substring(1); // Remove #
    const [r, g, b] = [
      parseInt(hexColor.substring(0, 2), 16),
      parseInt(hexColor.substring(2, 4), 16),
      parseInt(hexColor.substring(4, 6), 16),
    ];
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return luminance > 0.5 ? "text-black" : "text-white";
  } else {
    // If color is not hex, assume it's a named color
    // Check if it's a light or dark named color
    return isLightNamedColor(color) ? "text-black" : "text-white";
  }
};

// Helper function to determine if a named color is light or dark
const isLightNamedColor = (colorName) => {
  // Add more color names as needed
  const lightColors = ["white", "snow", "aliceblue", "lightgray"]; // Add more light colors if needed
  return lightColors.includes(colorName.toLowerCase());
};

export const successAction = (type, data) => ({
  type: `${type}_SUCCESS`,
  payload: data,
});

export const failureAction = (type, error) => ({
  type: `${type}_FAILURE`,
  payload: error,
});

export const successReducerType = (type) => `${type}_SUCCESS`;
export const failureReducerType = (type) => `${type}_FAILURE`;

export const setItemTolocalStorage = (key, value) => {
  if (typeof window !== "undefined") {
    return localStorage.setItem(key, value);
  }
};

export const getItemFromLocalStorage = (key) => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(key);
  }
};

export const removeItemFromLocalStorage = (key) => {
  if (typeof window !== "undefined") {
    return localStorage.removeItem(key);
  }
};

export const setItemToSessionStorage = (key, value) => {
  if (typeof window !== "undefined") {
    return sessionStorage.setItem(key, value);
  }
};

export const getItemFromSessionStorage = (key) => {
  if (typeof window !== "undefined") {
    return sessionStorage.getItem(key);
  }
};

export const removeItemFromSessionStorage = (key) => {
  if (typeof window !== "undefined") {
    return sessionStorage.removeItem(key);
  }
};
