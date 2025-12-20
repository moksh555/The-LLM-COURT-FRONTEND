import React from "react";
import { cn } from "../utils/courtUtils";

export default function Sidebar({ chats, activeId, onNewChat, onSelectChat }) {
  return (
    <aside className="h-full flex flex-col bg-white dark:bg-zinc-950">
      <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
        <button
          onClick={onNewChat}
          className={cn(
            "w-full rounded-xl px-4 py-3 text-sm font-medium transition",
            "bg-zinc-900 text-white hover:bg-zinc-800",
            "dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          )}
        >
          New chat
        </button>
      </div>

      <div className="flex-1 overflow-y-auto overscroll-none p-2">
        <div className="px-2 pt-2 pb-1 text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Chats
        </div>

        <div className="space-y-1">
          {chats.map((c) => {
            const active = c.id === activeId;
            return (
              <button
                key={c.id}
                onClick={() => onSelectChat(c.id)}
                className={cn(
                  "w-full text-left rounded-xl px-3 py-3 border transition",
                  active
                    ? "border-zinc-300 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900"
                    : "border-transparent hover:border-zinc-200 hover:bg-zinc-50 dark:hover:border-zinc-800 dark:hover:bg-zinc-900/60"
                )}
              >
                <div className="text-sm font-medium leading-5 line-clamp-1">
                  {c.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
        LLM COURT@Moksh Vaghasia
      </div>
    </aside>
  );
}
