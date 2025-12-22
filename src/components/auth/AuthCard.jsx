import React from "react";
import { cn } from "../../utils/cn";

export default function AuthCard({ children, tone = "dark", className }) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "w-full max-w-md rounded-2xl border shadow-sm",
        isDark
          ? "border-white/10 bg-white/4 shadow-black/50 backdrop-blur-sm"
          : "border-black/10 bg-white shadow-sm",
        className
      )}
    >
      <div className="p-6 sm:p-8">{children}</div>
    </div>
  );
}
