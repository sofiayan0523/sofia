import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

function readInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(theme);
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [hydrated, setHydrated] = useState(false);
  const [english, setEnglish] = useState(false);

  // On mount, sync state with what's in DOM/localStorage. The inline script in
  // BaseLayout has already applied the right class before hydration so we don't
  // get a flash.
  useEffect(() => {
    const initial = readInitialTheme();
    setTheme(initial);
    setHydrated(true);
    const updateLanguage = () => setEnglish(document.documentElement.lang === "en");
    updateLanguage();
    document.addEventListener("sofia:language-change", updateLanguage);
    return () => document.removeEventListener("sofia:language-change", updateLanguage);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore quota / private mode errors
    }
  };

  const label = theme === "dark"
    ? (english ? "Switch to light theme" : "切換淺色主題")
    : (english ? "Switch to dark theme" : "切換深色主題");

  // Render a placeholder of the same size pre-hydration to avoid layout shift.
  return (
    <button
      type="button"
      aria-label={label}
      onClick={toggle}
      className="inline-flex items-center justify-center h-9 w-9 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
    >
      {hydrated && theme === "dark" ? (
        // sun icon
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        // moon icon
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}
