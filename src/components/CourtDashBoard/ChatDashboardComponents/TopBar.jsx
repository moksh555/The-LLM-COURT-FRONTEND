import React from "react";
import { cn } from "../utils/courtUtils";

export default function TopBar({ title, isDark, toggleTheme }) {
  return (
    <header className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 backdrop-blur">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-sm text-zinc-500 dark:text-zinc-400">Court</div>
          <div className="text-base font-semibold truncate">{title}</div>
        </div>

        <button
          onClick={toggleTheme}
          className={cn(
            "rounded-xl px-3 py-2 text-sm border transition",
            "border-zinc-200 hover:bg-zinc-50",
            "dark:border-zinc-800 dark:hover:bg-zinc-900"
          )}
          title="Toggle theme"
        >
          {isDark ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
}
