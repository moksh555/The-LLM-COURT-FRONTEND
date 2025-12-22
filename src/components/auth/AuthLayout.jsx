import React from "react";
import { cn } from "../../utils/cn";

export default function AuthLayout({ children, tone = "dark" }) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "min-h-screen w-full relative overflow-hidden",
        isDark ? "bg-[#0B0B0C] text-white" : "bg-white text-black"
      )}
    >
      {/* Subtle “spotlight” background (matte, no neon) */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0",
          isDark
            ? "bg-[radial-gradient(60%_50%_at_50%_0%,rgba(255,255,255,0.10),transparent_60%),radial-gradient(35%_35%_at_18%_100%,rgba(255,255,255,0.06),transparent_55%)]"
            : "bg-[radial-gradient(60%_50%_at_50%_0%,rgba(0,0,0,0.06),transparent_60%)]"
        )}
      />
      {/* Very faint edge vignette */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0",
          isDark
            ? "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04),inset_0_0_140px_rgba(0,0,0,0.65)]"
            : "shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04),inset_0_0_120px_rgba(0,0,0,0.05)]"
        )}
      />

      <div className="relative min-h-screen flex items-center justify-center p-6">
        {children}
      </div>
    </div>
  );
}
