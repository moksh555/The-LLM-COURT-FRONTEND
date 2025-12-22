import React from "react";
import { cn } from "../../utils/cn";

export default function AuthTextField({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  disabled,
  error,
  tone = "dark",
  name,
  id,
}) {
  const isDark = tone === "dark";
  const inputId =
    id ||
    (label ? `auth_${label.toLowerCase().replace(/\s+/g, "_")}` : undefined);

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className={cn("text-sm", isDark ? "text-white/70" : "text-black/70")}
        >
          {label}
        </label>
      ) : null}

      <input
        id={inputId}
        name={name}
        className={cn(
          "w-full rounded-xl border px-4 py-3 text-sm outline-none transition",
          isDark
            ? "bg-white/5 border-white/10 text-white placeholder:text-white/35 focus:border-white/20 focus:ring-2 focus:ring-white/10"
            : "bg-white border-black/15 text-black placeholder:text-black/35 focus:border-black/30 focus:ring-2 focus:ring-black/5",
          disabled && "opacity-60 cursor-not-allowed",
          error &&
            (isDark
              ? "border-rose-400/35 focus:border-rose-400/45 focus:ring-rose-400/10"
              : "border-red-500/40 focus:border-red-500/50 focus:ring-red-500/10")
        )}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
      />

      {error ? (
        <p className={cn("text-xs", isDark ? "text-rose-200" : "text-red-600")}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
