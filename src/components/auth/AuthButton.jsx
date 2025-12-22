import React from "react";
import { cn } from "../../utils/cn";

export default function AuthButton({
  children,
  isLoading,
  disabled,
  className,
  tone = "dark",
  variant = "primary", // primary | ghost
  ...rest
}) {
  const isDark = tone === "dark";

  const base =
    "w-full rounded-xl px-4 py-3 text-sm font-medium transition focus:outline-none focus:ring-2";
  const state = "disabled:opacity-60 disabled:cursor-not-allowed";

  const styles =
    variant === "ghost"
      ? cn(
          "bg-transparent border",
          isDark
            ? "border-white/15 text-white hover:bg-white/5 focus:ring-white/10"
            : "border-black/15 text-black hover:bg-black/5 focus:ring-black/10"
        )
      : cn(
          isDark
            ? "bg-white text-black hover:bg-white/90 focus:ring-white/15"
            : "bg-black text-white hover:bg-black/90 focus:ring-black/10"
        );

  return (
    <button
      className={cn(base, styles, state, className)}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <span
            className={cn(
              "h-4 w-4 animate-spin rounded-full border-2",
              isDark
                ? "border-black/20 border-t-black"
                : "border-white/30 border-t-white"
            )}
          />
          Loading…
        </span>
      ) : (
        children
      )}
    </button>
  );
}
