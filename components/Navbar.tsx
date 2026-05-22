"use client";

import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";
import { motion } from "framer-motion";
import { Moon, Sun, MapPin } from "lucide-react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [time, setTime] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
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

  if (!mounted) return null;

  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-4 z-50 max-w-[680px] mx-auto px-6 py-4 glass-panel rounded-2xl flex items-center justify-between shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 font-medium transition-colors duration-300">
          <MapPin size={16} className="text-amber-600 dark:text-amber-500" />
          <span className="hidden sm:inline">Abohar, Punjab</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400 font-medium transition-colors duration-300 border-l border-zinc-200 dark:border-white/10 pl-4">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider">Available</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-zinc-500 dark:text-zinc-400 font-mono transition-colors duration-300 bg-black/5 dark:bg-white/10 px-2 py-1 rounded-md">{time}</span>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full transition-all hover:bg-black/5 dark:hover:bg-white/10 text-zinc-900 dark:text-zinc-50"
          aria-label="Toggle theme"
          id="theme-toggle"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </motion.header>
  );
}
