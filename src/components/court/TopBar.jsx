import React from "react";
import IconButton from "./IconButton";

export default function TopBar({ isDark, toggleTheme }) {
  return (
    <header
      className={`h-14 px-4 flex items-center justify-between ${
        isDark ? "border-b border-white/10" : "border-b border-black/10"
      }`}
    >
      <div className="font-semibold tracking-tight">LLM Court</div>

      <IconButton
        isDark={isDark}
        onClick={toggleTheme}
        aria-label="Toggle theme"
      >
        {isDark ? "Light" : "Dark"}
      </IconButton>
    </header>
  );
}
