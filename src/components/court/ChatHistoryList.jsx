import React from "react";
import { cn } from "../../utils/cn";

export default function ChatHistoryList({ isDark, items, activeId, onSelect }) {
  if (!items?.length) {
    return (
      <div
        className={cn(
          "text-sm mt-3",
          isDark ? "text-white/60" : "text-black/50"
        )}
      >
        No chats yet.
      </div>
    );
  }

  return (
    <div className="mt-3 space-y-1">
      {items.map((c) => {
        const id = c.case_id;
        const title = c.case_title || "Untitled case";
        const when = c.case_created_at || "";
        const active = id === activeId;

        return (
          <button
            key={id}
            onClick={() => onSelect(id)}
            className={cn(
              "w-full text-left rounded-xl border px-3 py-2 transition",
              isDark
                ? "border-white/10 hover:bg-white/10"
                : "border-black/10 hover:bg-black/5",
              active &&
                (isDark
                  ? "bg-white text-black border-white"
                  : "bg-black text-white border-black")
            )}
          >
            <div className="text-sm font-medium truncate">{title}</div>
            <div
              className={cn(
                "text-xs",
                active
                  ? isDark
                    ? "text-black/60"
                    : "text-white/70"
                  : isDark
                  ? "text-white/55"
                  : "text-black/50"
              )}
            >
              {when}
            </div>
          </button>
        );
      })}
    </div>
  );
}
