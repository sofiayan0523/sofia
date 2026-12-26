import { useEffect, useRef, useState } from "react";

type Lang = "zh" | "en";

const STORAGE_KEY = "language";

function readInitialLang(): Lang {
  if (typeof window === "undefined") return "zh";
  return document.documentElement.lang === "en" ? "en" : "zh";
}

interface Props {
  labels?: { zh: string; en: string; zhName: string; enName: string; separator: string };
}

export default function LanguageSwitcher({ labels }: Props) {
  const [lang, setLang] = useState<Lang>("zh");
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLang(readInitialLang());
    setHydrated(true);
    const sync = () => setLang(readInitialLang());
    document.addEventListener("sofia:language-change", sync);
    return () => document.removeEventListener("sofia:language-change", sync);
  }, []);

  // Close menu on outside click / escape
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = (next: Lang) => {
    setLang(next);
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next === "en" ? "en" : "zh-TW";
    document.dispatchEvent(new Event("sofia:language-change"));
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore quota / private mode errors
    }
    setOpen(false);
    rootRef.current?.querySelector("button")?.focus();
  };

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        aria-label={lang === "en" ? "Change language" : "切換語言"}
        aria-haspopup="menu"
        aria-expanded={open}
        title={labels && [labels.zh, labels.en].join(labels.separator)}
        data-home-separator={labels?.separator}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-center h-9 w-9 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
      >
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
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      </button>

      {hydrated && open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 min-w-[140px] rounded-md border border-border bg-card shadow-lg overflow-hidden z-50"
        >
          <button
            type="button"
            role="menuitem"
            aria-label={labels?.zhName}
            data-home-copy={labels ? "nav.zh" : undefined}
            onClick={() => choose("zh")}
            className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-secondary ${
              lang === "zh" ? "bg-secondary font-medium" : ""
            }`}
          >
            {labels?.zh ?? "繁體中文"}
          </button>
          <button
            type="button"
            role="menuitem"
            aria-label={labels?.enName}
            data-home-copy={labels ? "nav.en" : undefined}
            onClick={() => choose("en")}
            className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-secondary ${
              lang === "en" ? "bg-secondary font-medium" : ""
            }`}
          >
            {labels?.en ?? "English"}
          </button>
        </div>
      )}
    </div>
  );
}
