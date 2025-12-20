import React from "react";
import { cn } from "../utils/courtUtils";

export default function Composer({
  taRef,
  input,
  setInput,
  isSending,
  hasMessages,
  onKeyDown,
  onSend,
}) {
  return (
    <div
      className={cn(
        "shrink-0 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"
      )}
    >
      <div className="px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="rounded-2xl border shadow-sm bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800">
            <div className="p-3">
              <textarea
                ref={taRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Describe the case facts, parties, and what you want decided…"
                className={cn(
                  "w-full resize-none bg-transparent outline-none text-sm leading-relaxed",
                  "placeholder:text-zinc-400 dark:placeholder:text-zinc-500"
                )}
                rows={1}
              />

              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  Ctrl/⌘ + Enter to send
                </div>

                <button
                  onClick={onSend}
                  disabled={!input.trim() || isSending}
                  className={cn(
                    "rounded-xl px-4 py-2 text-sm font-medium transition",
                    !input.trim() || isSending
                      ? "bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400 cursor-not-allowed"
                      : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  )}
                >
                  {isSending ? "Sending…" : "Send"}
                </button>
              </div>
            </div>
          </div>

          {!hasMessages && (
            <div className="mt-3 text-center text-xs text-zinc-500 dark:text-zinc-400">
              Tip: Keep it structured—facts, timeline, claims, what you want
              decided.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
