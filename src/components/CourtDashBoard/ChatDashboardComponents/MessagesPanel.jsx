import React from "react";
import { cn } from "../utils/courtUtils";

export default function MessagesPanel({
  scrollerRef,
  activeChat,
  hasMessages,
  CourtRunMessage,
  extractContent,
  extractReasoning,
}) {
  return (
    <main className="flex-1 min-h-0">
      {/* ✅ this is the only scrolling region */}
      <div
        ref={scrollerRef}
        className="h-full min-h-0 overflow-y-auto overscroll-none px-4 pb-4"
      >
        <div className="max-w-3xl mx-auto">
          {!hasMessages && (
            <div className="py-20 text-center">
              <div className="text-2xl font-semibold tracking-tight">
                Court Dashboard
              </div>
              <div className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                Start a new case. After the first message, the composer docks to
                the bottom.
              </div>
            </div>
          )}

          {hasMessages && (
            <div className="space-y-3 pt-4">
              {(activeChat?.messages || []).map((m) => {
                const isUser = m.role === "user";
                return (
                  <div
                    key={m.id}
                    className={cn(
                      "flex",
                      isUser ? "justify-end" : "justify-start"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed border shadow-sm",
                        isUser
                          ? "bg-zinc-900 text-white border-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 dark:border-zinc-100"
                          : "bg-white text-zinc-900 border-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:border-zinc-800"
                      )}
                      style={{
                        whiteSpace: "pre-wrap",
                        wordBreak: "break-word",
                      }}
                    >
                      {m.kind === "court_run" ? (
                        <CourtRunMessage
                          msg={m}
                          extractContent={extractContent}
                          extractReasoning={extractReasoning}
                        />
                      ) : (
                        m.text
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
