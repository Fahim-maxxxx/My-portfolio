"use client";

import { useEffect, useState } from "react";

export function ThemeSwitch() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const checkDark = () => {
      const explicit = root.getAttribute("data-theme");
      if (explicit === "dark") return true;
      if (explicit === "light") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    };
    setIsDark(checkDark());
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const currentBg = getComputedStyle(root)
      .getPropertyValue("--bg")
      .trim()
      .toLowerCase();
    const currentlyDark =
      root.getAttribute("data-theme") === "dark" || currentBg === "#141d2b";
    const nextTheme = currentlyDark ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    setIsDark(nextTheme === "dark");
    try {
      localStorage.setItem("fahim-theme", nextTheme);
    } catch {
      // Ignore storage failures in private browsing
    }
  };

  return (
    <button
      type="button"
      className="theme-switch"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label="Switch between light and dark theme"
    />
  );
}
