"use client";

import { useEffect, useState } from "react";
import { Sun, Scroll } from "lucide-react";

type Theme = "light" | "classic";

export default function ThemeSelector() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("stitch-theme");
    if (savedTheme === "classic") {
      setTheme("classic");
      applyTheme("classic");
    } else {
      setTheme("light");
      applyTheme("light");
    }
  }, []);

  function applyTheme(newTheme: Theme) {
    const root = document.documentElement;
    root.classList.remove("light", "dark", "classic");
    root.classList.add(newTheme);
    localStorage.setItem("stitch-theme", newTheme);
  }

  function handleToggle() {
    const nextTheme: Theme = theme === "light" ? "classic" : "light";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  }

  // Render a placeholder pill during SSR to avoid hydration mismatch
  if (!mounted) {
    return (
      <button
        type="button"
        disabled
        className="inline-flex h-9 items-center gap-1.5 md:gap-2 rounded-full bg-slate-50 border border-slate-100 px-3 md:px-4 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 opacity-60"
        aria-label="Theme toggle loading"
      >
        <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
        <span>Light</span>
      </button>
    );
  }

  const isClassic = theme === "classic";
  const label = isClassic ? "Classic" : "Light";

  return (
    <button
      type="button"
      onClick={handleToggle}
      style={
        isClassic
          ? {
              backgroundColor: "#efe6d2",
              borderColor: "#e8dec9",
              color: "#473a2b",
            }
          : undefined
      }
      className={`inline-flex h-9 items-center gap-1.5 md:gap-2 rounded-full border px-3 md:px-4 text-[10px] font-extrabold uppercase tracking-widest transition-all cursor-pointer ${
        isClassic
          ? "hover:brightness-95 shadow-xs"
          : "bg-slate-50 border-slate-100 hover:bg-slate-100 hover:border-slate-200 text-slate-700"
      }`}
      aria-label={`Toggle theme. Current theme: ${label}`}
    >
      {isClassic ? (
        <Scroll className="w-3.5 h-3.5 text-[#7a6855] shrink-0" />
      ) : (
        <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
      )}
      <span>{label}</span>
    </button>
  );
}
