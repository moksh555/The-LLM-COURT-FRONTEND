import React from "react";
import IconButton from "./IconButton";
import ChatHistoryList from "./ChatHistoryList";
import { cn } from "../../utils/cn";
import UserMenu from "./UserMenu";

export default function Sidebar({
  isDark,
  displayName,
  onNewChat,
  showHistory,
  setShowHistory,
  history,
  historyLoading,
  onRefreshHistory,
  activeChatId,
  onSelectChat,
  onOpenProfile,
  onLogout,
}) {
  const initials = displayName?.trim()?.slice(0, 1)?.toUpperCase() || "U";

  return (
    <aside
      className={cn(
        "w-[320px] p-4 flex flex-col gap-4 border-r",
        isDark ? "border-white/10" : "border-black/10"
      )}
    >
      {/* user */}
      <button
        className={cn(
          "w-full flex items-center gap-3 rounded-2xl border px-3 py-3 transition",
          isDark
            ? "border-white/10 hover:bg-white/10"
            : "border-black/10 hover:bg-black/5"
        )}
      >
        <UserMenu
          isDark={isDark}
          initials={initials}
          displayName={displayName}
          onProfile={onOpenProfile}
          onLogout={onLogout}
        />

        <div className="min-w-0">
          <div className="text-sm font-medium truncate">{displayName}</div>
          <div
            className={cn(
              "text-xs",
              isDark ? "text-white/55" : "text-black/50"
            )}
          >
            Signed in
          </div>
        </div>
      </button>

      {/* actions */}
      <div className="grid grid-cols-2 gap-2">
        <IconButton isDark={isDark} onClick={onNewChat}>
          New chat
        </IconButton>
        <IconButton isDark={isDark} onClick={() => setShowHistory((v) => !v)}>
          {showHistory ? "Hide history" : "Chat history"}
        </IconButton>
      </div>

      {/* history panel */}
      {showHistory ? (
        <div className="flex-1 overflow-auto">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">History</div>
            <button
              className={cn(
                "text-xs underline underline-offset-4 transition",
                isDark
                  ? "text-white/60 hover:text-white"
                  : "text-black/60 hover:text-black"
              )}
              onClick={onRefreshHistory}
              disabled={historyLoading}
            >
              {historyLoading ? "Loading…" : "Refresh"}
            </button>
          </div>

          <ChatHistoryList
            isDark={isDark}
            items={history}
            activeId={activeChatId}
            onSelect={onSelectChat}
          />
        </div>
      ) : (
        <div className="flex-1" />
      )}

      <div
        className={cn("text-xs", isDark ? "text-white/40" : "text-black/40")}
      >
        Tip: each new chat accepts one prompt (your “one input per chat” rule).
      </div>
    </aside>
  );
}
