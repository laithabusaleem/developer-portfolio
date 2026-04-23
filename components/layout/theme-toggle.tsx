"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function ThemeToggle() {
  const { theme, setTheme, systemTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const active = (resolvedTheme ?? systemTheme) === "dark" ? "dark" : "light";

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-9 w-9 rounded-md border border-zinc-200 dark:border-zinc-800" />
    );
  }

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(active === "dark" ? "light" : "dark")}
      className={cn(
        "relative h-9 w-9 overflow-hidden rounded-md border border-zinc-200",
        "bg-zinc-50 text-zinc-800 shadow-sm",
        "dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100",
      )}
    >
      <motion.span
        key={theme}
        className="absolute inset-0 flex items-center justify-center text-sm font-medium"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {active === "dark" ? "Dark" : "Light"}
      </motion.span>
    </button>
  );
}
