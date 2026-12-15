import React, { useEffect, useState } from "react";

function currentTheme() {
  try {
    const saved = localStorage.getItem("forma-theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // При запрете хранения используем системную тему.
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(currentTheme);
  const dark = theme === "dark";
  const label = dark ? "Включить светлую тему" : "Включить тёмную тему";

  useEffect(() => {
    function restore() {
      const value = currentTheme();
      document.documentElement.dataset.theme = value;
      setTheme(value);
    }
    window.addEventListener("pageshow", restore);
    window.addEventListener("storage", restore);
    return () => {
      window.removeEventListener("pageshow", restore);
      window.removeEventListener("storage", restore);
    };
  }, []);

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("forma-theme", next);
    } catch {
      // Переключение доступно и при отключённом localStorage.
    }
  }

  return (
    <button
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <span key={theme} aria-hidden="true">
        {dark ? "☀︎" : "☾"}
      </span>
    </button>
  );
}

document.documentElement.dataset.theme = currentTheme();
