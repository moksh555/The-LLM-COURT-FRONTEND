import React, { useEffect, useRef, useState } from "react";
import { cn } from "../../utils/cn";

export default function UserMenu({
  isDark,
  initials,
  displayName,
  onProfile,
  onLogout,
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target)) setOpen(false);
    }
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const btnClass = cn(
    "h-10 w-10 rounded-xl border flex items-center justify-center font-semibold transition select-none",
    isDark
      ? "border-white/15 bg-black text-white hover:bg-white/10"
      : "border-black/15 bg-white text-black hover:bg-black/5"
  );

  const menuClass = cn(
    "absolute left-0 mt-2 w-56 rounded-2xl border shadow-lg overflow-hidden z-50",
    isDark ? "border-white/10 bg-black" : "border-black/10 bg-white"
  );

  const itemClass = cn(
    "w-full text-left px-3 py-2 text-sm transition",
    isDark ? "text-white hover:bg-white/10" : "text-black hover:bg-black/5"
  );

  const subtle = isDark ? "text-white/55" : "text-black/55";

  return (
    <div ref={wrapRef} className="relative">
      <button
        className={btnClass}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        title={displayName || "Account"}
      >
        {initials}
      </button>

      {open ? (
        <div className={menuClass} role="menu">
          <div
            className={cn(
              "px-3 py-2 border-b",
              isDark ? "border-white/10" : "border-black/10"
            )}
          >
            <div className="text-sm font-medium truncate">
              {displayName || "Account"}
            </div>
            <div className={cn("text-xs", subtle)}>Signed in</div>
          </div>

          <button
            className={itemClass}
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onProfile?.();
            }}
          >
            Profile
          </button>

          <button
            className={cn(itemClass, isDark ? "text-white" : "text-black")}
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onLogout?.();
            }}
          >
            Logout
          </button>
        </div>
      ) : null}
    </div>
  );
}
