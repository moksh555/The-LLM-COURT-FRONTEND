import React from "react";
import { cn } from "../../utils/cn";

export default function AuthButton({
  children,
  isLoading,
  disabled,
  className,
  ...rest
}) {
  return (
    <button
      className={cn(
        "w-full rounded-xl px-4 py-3 text-sm font-medium transition",
        "bg-black text-white hover:bg-black/90",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        className
      )}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
          Loading…
        </span>
      ) : (
        children
      )}
    </button>
  );
}
