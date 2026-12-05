import { useEffect, useState } from "react";

export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "dark");

  useEffect(() => {
    const background = getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
    if (background) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", background);
  }, [theme]);

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: light)");
    function followSystem() {
      try { if (localStorage.getItem("ram-theme")) return; } catch { /* Storage can be unavailable. */ }
      const next = system.matches ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      setTheme(next);
    }
    system.addEventListener("change", followSystem);
    return () => system.removeEventListener("change", followSystem);
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ram-theme", next); } catch { /* Apply theme for this session. */ }
    setTheme(next);
  }

  return { theme, toggleTheme };
}
