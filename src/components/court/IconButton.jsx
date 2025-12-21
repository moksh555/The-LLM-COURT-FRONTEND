import React from "react";
import { cn } from "../../utils/cn";

export default function IconButton({ isDark, className, children, ...rest }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl border px-3 py-2 text-sm transition",
        isDark
          ? "border-white/15 bg-black text-white hover:bg-white/10"
          : "border-black/15 bg-white text-black hover:bg-black/5",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
