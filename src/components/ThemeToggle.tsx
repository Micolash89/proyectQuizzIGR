"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const applyTheme = (newTheme: Theme) => {
  const html = document.documentElement;
  if (newTheme === "dark") {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme | null>(null);

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    // Al montar: leer localStorage o preferencia del sistema
    const storedTheme = localStorage.getItem("theme") as Theme | null;

    if (storedTheme) {
      // Usar preferencia guardada
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTheme(storedTheme);
      applyTheme(storedTheme);
    } else {
      // Usar preferencia del sistema
      const isDarkSystem = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const systemTheme: Theme = isDarkSystem ? "dark" : "light";
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTheme(systemTheme);
      applyTheme(systemTheme);

      // Escuchar cambios del sistema solo si no hay preferencia guardada
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = (e: MediaQueryListEvent) => {
        const newTheme: Theme = e.matches ? "dark" : "light";
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setTheme(newTheme);
        applyTheme(newTheme);
      };

      mediaQuery.addEventListener("change", handleChange);

      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);

  const toggleTheme = () => {
    if (theme === null) return;
    const newTheme: Theme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  if (theme === null) {
    return null; // Evitar hydration mismatch
  }

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 p-2 rounded-lg bg-card border border-border text-foreground hover:bg-muted transition-colors shadow-md"
      aria-label={`Cambiar a modo ${theme === "light" ? "oscuro" : "claro"}`}
    >
      {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
};

export default ThemeToggle;
