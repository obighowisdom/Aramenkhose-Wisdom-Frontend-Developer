"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { ThemeType } from "@/app/types/theme";

interface ThemeContextProps {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setThemeState] = useState<ThemeType>("light");
  const [isLoading, setIsLoading] = useState(true);

  // Load theme from localStorage on mount
  useEffect(() => {
    const loadTheme = () => {
      try {
        const saved = localStorage.getItem("theme") as ThemeType;
        if (
          saved &&
          (saved === "light" || saved === "dark" || saved === "colorful")
        ) {
          setThemeState(saved);
        }
      } catch (error) {
        console.error("Error loading theme from localStorage:", error);
      }
      setIsLoading(false);
    };

    loadTheme();
  }, []);

  // Apply theme to document and save to localStorage
  useEffect(() => {
    if (isLoading) return; // Don't apply theme while loading

    document.documentElement.className = "";
    document.documentElement.classList.add(`theme-${theme}`);

    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      console.error("Error saving theme to localStorage:", error);
    }
  }, [theme, isLoading]);

  const setTheme = (newTheme: ThemeType) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, isLoading }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextProps => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
