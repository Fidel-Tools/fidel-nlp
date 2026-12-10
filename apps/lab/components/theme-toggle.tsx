"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const updateLocalState = () => {
      const saved = localStorage.getItem("fidel-theme") as "light" | "dark" | null;
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
      } else {
        setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
      }
    };

    updateLocalState();
    window.addEventListener("fidel-theme-changed", updateLocalState);
    return () => {
      window.removeEventListener("fidel-theme-changed", updateLocalState);
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    localStorage.setItem("fidel-theme", nextTheme);

    const root = document.documentElement;
    if (nextTheme === "dark") {
      root.classList.add("dark");
      document.body.classList.add("dark");
      document.body.style.backgroundColor = "#080809";
      document.body.style.color = "#f4f4f5";
    } else {
      root.classList.remove("dark");
      document.body.classList.remove("dark");
      document.body.style.backgroundColor = "#fafaf9";
      document.body.style.color = "#111110";
    }

    window.dispatchEvent(new Event("fidel-theme-changed"));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-md border border-[var(--hairline)] hover:bg-zinc-100 dark:hover:bg-zinc-900/60 text-[var(--fg-secondary)] hover:text-[var(--fg)] cursor-pointer transition-all duration-150 ease-out active:scale-[0.97]"
      aria-label="Toggle light/dark theme"
    >
      {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
    </button>
  );
}
