import React from "react";
import { cn } from "../../utils/cn";

export default function AuthDivider({ text = "or", tone = "dark" }) {
  const isDark = tone === "dark";

  return (
    <div className="my-6 flex items-center gap-3">
      <div
        className={cn("h-px flex-1", isDark ? "bg-white/10" : "bg-black/10")}
      />
      <div
        className={cn(
          "text-xs uppercase tracking-wider",
          isDark ? "text-white/40" : "text-black/40"
        )}
      >
        {text}
      </div>
      <div
        className={cn("h-px flex-1", isDark ? "bg-white/10" : "bg-black/10")}
      />
    </div>
  );
}
