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
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm text-black/70">{label}</label>
      <input
        className={cn(
          "w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition",
          "border-black/15 focus:border-black/30 focus:ring-2 focus:ring-black/5",
          disabled && "opacity-60 cursor-not-allowed",
          error &&
            "border-red-500/40 focus:border-red-500/50 focus:ring-red-500/10"
        )}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
      />
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
