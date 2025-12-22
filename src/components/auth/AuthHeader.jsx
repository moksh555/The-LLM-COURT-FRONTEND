import React from "react";
import { cn } from "../../utils/cn";

export default function AuthHeader({
  title,
  subtitle,
  kicker = "LLM Court",
  tone = "dark",
}) {
  const isDark = tone === "dark";

  return (
    <div className="mb-6">
      <div className="flex items-center gap-3">
        {/* Minimal monogram badge */}
        <div
          className={cn(
            "h-10 w-10 rounded-xl border flex items-center justify-center font-semibold tracking-tight",
            isDark ? "border-white/10 bg-white/5" : "border-black/10 bg-black/5"
          )}
        >
          LC
        </div>

        <div className="min-w-0">
          <div
            className={cn(
              "text-xs tracking-wider uppercase",
              isDark ? "text-white/60" : "text-black/50"
            )}
          >
            {kicker}
          </div>

          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            {title}
          </h1>
        </div>
      </div>

      {subtitle ? (
        <p
          className={cn(
            "mt-3 text-sm",
            isDark ? "text-white/60" : "text-black/60"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
