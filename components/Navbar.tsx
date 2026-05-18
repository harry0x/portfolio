"use client";

import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      const offset = -now.getTimezoneOffset();
      const sign = offset >= 0 ? "+" : "-";
      const oh = String(Math.floor(Math.abs(offset) / 60));
      const om = String(Math.abs(offset) % 60).padStart(2, "0");
      setTime(`${h}:${m}:${s} GMT${sign}${oh}:${om}`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="max-w-[680px] mx-auto px-6 flex items-center justify-between py-5">
      <span className="text-sm text-zinc-500 dark:text-zinc-400 font-mono transition-colors duration-300">
        Abohar, Punjab
      </span>
      <div className="flex items-center gap-3">
        <span className="text-sm text-zinc-500 dark:text-zinc-400 font-mono transition-colors duration-300">{time}</span>
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-lg transition-colors hover:opacity-70 text-zinc-900 dark:text-zinc-50"
          aria-label="Toggle theme"
          id="theme-toggle"
        >
          {theme === "dark" ? (
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
