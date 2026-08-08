"use client";

import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const STORAGE_KEY = "theme";

const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    root.classList.toggle("dark", nextDark);
    setIsDark(nextDark);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !isDark;

    root.classList.toggle("dark", nextDark);
    localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    setIsDark(nextDark);
  };

  return (
    <button
      type="button"
      aria-label={mounted && isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-tcteal-dark bg-white/80 text-tcteal-dark shadow-sm transition-colors duration-200 hover:bg-white dark:border-tcgreen dark:bg-tcgreen-dark dark:text-tcgreen"
    >
      {mounted && isDark ? <FaSun size={16} /> : <FaMoon size={14} />}
    </button>
  );
};

export default ThemeToggle;
