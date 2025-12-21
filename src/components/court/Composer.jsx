import React from "react";
import { cn } from "../../utils/cn";

export default function Composer({
  isDark,
  value,
  onChange,
  onSend,
  disabled,
}) {
  return (
    <div
      className={cn(
        "p-3 border-t",
        isDark ? "border-white/10" : "border-black/10"
      )}
    >
      <div className="flex gap-2">
        <textarea
          className={cn(
            "flex-1 min-h-14 max-h-35 resize-none rounded-2xl border px-4 py-3 text-sm outline-none transition",
            isDark
              ? "border-white/15 bg-black text-white placeholder:text-white/30 focus:ring-2 focus:ring-white/10 focus:border-white/25"
              : "border-black/15 bg-white text-black placeholder:text-black/35 focus:ring-2 focus:ring-black/5 focus:border-black/25",
            disabled && "opacity-60 cursor-not-allowed"
          )}
          placeholder="Paste your case… (one prompt per chat)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        />

        <button
          className={cn(
            "rounded-2xl px-4 py-3 text-sm font-medium transition",
            isDark
              ? "bg-white text-black hover:bg-white/90"
              : "bg-black text-white hover:bg-black/90",
            "disabled:opacity-60 disabled:cursor-not-allowed"
          )}
          onClick={onSend}
          disabled={disabled || !value.trim()}
        >
          Send
        </button>
      </div>

      <div
        className={cn(
          "mt-2 text-xs",
          isDark ? "text-white/45" : "text-black/45"
        )}
      >
        After sending, the input disappears for this chat (by design).
      </div>
    </div>
  );
}
