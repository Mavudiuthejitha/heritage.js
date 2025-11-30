"use client";

import { useEffect, useState } from "react";

const THEME_KEY = "site-theme";

export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState("light");

  // read saved theme (or prefers-color-scheme) on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
        return;
      }
    } catch (e) {}
    // fallback to OS preference
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = prefersDark ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
  }

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggle}
      className={`theme-toggle ${className}`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
    >
      {/* simple icon — you can replace with SVGs */}
      {theme === "dark" ? "🌞" : "🌜"}
    </button>
  );
}
