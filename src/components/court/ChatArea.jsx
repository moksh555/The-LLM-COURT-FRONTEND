import React, { useEffect, useMemo, useRef } from "react";
import { cn } from "../../utils/cn";
import StageEventCard from "./StageEventCard";

export default function ChatArea({ isDark, title, events, isStreaming }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [events, isStreaming]);

  const headerTitle = useMemo(() => title || "New case", [title]);

  return (
    <section className="flex-1 flex flex-col min-w-0">
      <div
        className={cn(
          "px-5 py-4 border-b",
          isDark ? "border-white/10" : "border-black/10"
        )}
      >
        <div
          className={cn("text-sm", isDark ? "text-white/55" : "text-black/50")}
        >
          Case
        </div>
        <div className="text-xl font-semibold tracking-tight truncate">
          {headerTitle}
        </div>
        <div
          className={cn(
            "mt-1 text-xs",
            isDark ? "text-white/45" : "text-black/45"
          )}
        >
          {isStreaming ? "Streaming updates…" : "Idle"}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-auto p-5 space-y-3">
        {events.length === 0 ? (
          <div
            className={cn(
              "rounded-2xl border p-5 text-sm",
              isDark
                ? "border-white/10 text-white/60"
                : "border-black/10 text-black/60"
            )}
          >
            Submit a case to begin. You’ll see stage-by-stage streaming updates
            here.
          </div>
        ) : (
          events.map((evt) => (
            <StageEventCard key={evt.id} isDark={isDark} evt={evt} />
          ))
        )}
      </div>
    </section>
  );
}
