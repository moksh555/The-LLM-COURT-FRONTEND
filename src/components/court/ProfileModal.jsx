import React, { useEffect } from "react";
import { cn } from "../../utils/cn";

function safePretty(v) {
  try {
    return JSON.stringify(
      {
        first_name: v?.first_name,
        last_name: v?.last_name,
        email: v?.email,
        date_of_birth: v?.date_of_birth,
      },
      null,
      2
    );
  } catch {
    return String(v);
  }
}

export default function ProfileModal({ isDark, open, onClose, user }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* backdrop */}
      <button
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        style={{ background: "rgba(0,0,0,0.55)" }}
        aria-label="Close profile modal"
      />

      {/* modal */}
      <div
        className={cn(
          "relative w-full max-w-2xl rounded-2xl border shadow-2xl",
          isDark
            ? "border-white/10 bg-black text-white"
            : "border-black/10 bg-white text-black"
        )}
      >
        <div
          className={cn(
            "px-5 py-4 border-b flex items-center justify-between",
            isDark ? "border-white/10" : "border-black/10"
          )}
        >
          <div>
            <div className="text-lg font-semibold">Profile</div>
            <div
              className={cn(
                "text-xs",
                isDark ? "text-white/55" : "text-black/55"
              )}
            >
              Your account details.
            </div>
          </div>

          <button
            className={cn(
              "rounded-xl border px-3 py-2 text-sm transition",
              isDark
                ? "border-white/15 hover:bg-white/10"
                : "border-black/15 hover:bg-black/5"
            )}
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <div className="p-5">
          <pre
            className={cn(
              "rounded-xl p-4 text-xs overflow-auto max-h-[60vh] whitespace-pre-wrap wrap-break-word",
              isDark ? "bg-white/5 text-white/85" : "bg-black/5 text-black/85"
            )}
          >
            {safePretty(user || {})}
          </pre>
        </div>
      </div>
    </div>
  );
}
