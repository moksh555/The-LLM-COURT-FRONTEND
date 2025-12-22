import React from "react";
import { cn } from "../../utils/cn";

export default function AuthError({ message, tone = "dark" }) {
  if (!message) return null;
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "mb-4 rounded-xl border px-4 py-3 text-sm",
        isDark
          ? "border-rose-400/20 bg-rose-500/10 text-rose-200"
          : "border-red-500/20 bg-red-50 text-red-700"
      )}
    >
      {message}
    </div>
  );
}
