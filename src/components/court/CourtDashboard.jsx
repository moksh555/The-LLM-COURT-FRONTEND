import React, { useEffect, useMemo, useState } from "react";
import { cn } from "../../utils/cn";

import useCourtTheme from "../../hooks/useCourtTheme";
import useCourtUser from "../../hooks/useCourtUser";
import useCourtHistory from "../../hooks/useCourtHistory";
import useCourtStream from "../../hooks/useCourtStream";

import TopBar from "./TopBar";
import Sidebar from "./Sidebar";
import ChatArea from "./ChatArea";
import Composer from "./Composer";
import ProfileModal from "./ProfileModal";
import { getChatById, getMe } from "../../services/courtApi";

export default function CourtDashboard() {
  const { isDark, toggleTheme } = useCourtTheme();
  const { displayName } = useCourtUser();

  const {
    history,
    loading: historyLoading,
    refresh: refreshHistory,
  } = useCourtHistory();

  const { events, isStreaming, courtTitle, startStream, resetStream } =
    useCourtStream();

  const [showHistory, setShowHistory] = useState(true);

  const [activeChatId, setActiveChatId] = useState(null);
  const [input, setInput] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // History view state (for clicking old chats)
  const [historyTitle, setHistoryTitle] = useState("");
  const [historyEvents, setHistoryEvents] = useState([]);
  const [historyChatLoading, setHistoryChatLoading] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);
  const [meData, setMeData] = useState(null);

  async function openProfile() {
    try {
      const data = await getMe();
      setMeData(data);
      setProfileOpen(true);
    } catch (e) {
      // fallback: still open with whatever we have
      setMeData({ error: e?.message || "Failed to load profile" });
      setProfileOpen(true);
    }
  }

  async function logout() {
    try {
      // call your backend logout endpoint
      await fetch(`${import.meta.env.VITE_API_BASE_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      // simplest behavior for now: kick back to login
      window.location.href = "/login";
    }
  }

  // load history on mount
  useEffect(() => {
    refreshHistory().catch(() => {});
  }, [refreshHistory]);

  const themeShell = useMemo(() => {
    return isDark ? "bg-black text-white" : "bg-white text-black";
  }, [isDark]);

  const borderTheme = useMemo(() => {
    return isDark ? "border-white/10" : "border-black/10";
  }, [isDark]);

  function applyThemeClasses(base) {
    return cn(base, isDark ? "text-white" : "text-black");
  }

  function buildEventsFromSavedChat(chat) {
    const mk = (stage, type, data) => ({
      id: crypto.randomUUID(),
      ts: Date.now(),
      stage,
      type,
      data,
      raw: { stage, type, data },
    });

    const out = [];

    if (chat?.case) {
      out.push(mk(null, "Case prompt", chat.case));
    }

    out.push(mk("Stage 1", "Opening Statements", chat.stage1_results || []));
    out.push(
      mk(
        "Stage 2",
        "Plaintiff & Defendant Arguments",
        chat.stage2_results || []
      )
    );
    out.push(mk("Stage 3", "Closing Statements", chat.stage3_results || []));
    out.push(mk("Stage 4", "Jury Deliberation", chat.stage4_results || []));
    out.push(mk("Stage 5", "Judge Closing Remarks", chat.stage5_results || []));

    return out;
  }

  function newChat() {
    // stop/clear streaming
    resetStream();

    // clear selection + show composer
    setActiveChatId(null);
    setInput("");
    setHasSubmitted(false);

    // clear history-rendered view
    setHistoryTitle("");
    setHistoryEvents([]);
    setHistoryChatLoading(false);
  }

  async function sendCase() {
    const caseText = input.trim();
    if (!caseText) return;

    // One input per chat
    setHasSubmitted(true);

    // clear history view (we're starting fresh)
    setHistoryTitle("");
    setHistoryEvents([]);
    setHistoryChatLoading(false);

    const chatId = crypto.randomUUID();
    setActiveChatId(chatId);

    await startStream({ case_id: chatId, caseText });

    // After stream finishes, refresh history so sidebar picks it up
    refreshHistory().catch(() => {});
  }

  async function selectChat(chatId) {
    // selecting a past chat: hide composer (read-only view)
    setHasSubmitted(true);
    setActiveChatId(chatId);

    // stop any current stream
    resetStream();

    // load the saved transcript
    setHistoryChatLoading(true);
    setHistoryTitle("");
    setHistoryEvents([]);

    try {
      const chat = await getChatById(chatId);
      setHistoryTitle(chat?.case_title || "Saved case");
      setHistoryEvents(buildEventsFromSavedChat(chat));
    } catch (e) {
      setHistoryTitle("Saved case");
      setHistoryEvents([
        {
          id: crypto.randomUUID(),
          ts: Date.now(),
          stage: null,
          type: "error",
          data: { message: e?.message || "Failed to load chat" },
          raw: e,
        },
      ]);
    } finally {
      setHistoryChatLoading(false);
    }
  }

  const pageClass = cn(
    "min-h-screen w-full",
    themeShell,
    isDark ? "text-white" : "text-black"
  );

  // Decide what the right panel should show:
  // - if historyEvents exist: show saved chat
  // - else: show live stream events
  const rightTitle = historyTitle || courtTitle;
  const rightEvents = historyEvents.length ? historyEvents : events;
  const rightStreaming = historyEvents.length ? false : isStreaming;

  return (
    <div className={pageClass}>
      {/* Top bar */}
      <div className={cn("border-b", borderTheme)}>
        <TopBar isDark={isDark} toggleTheme={toggleTheme} />
      </div>

      {/* Body */}
      <div className={cn("flex h-[calc(100vh-56px)]", applyThemeClasses(""))}>
        {/* Sidebar */}
        <div className={cn(isDark ? "border-white/10" : "border-black/10")}>
          <Sidebar
            isDark={isDark}
            displayName={displayName}
            onNewChat={newChat}
            showHistory={showHistory}
            setShowHistory={setShowHistory}
            history={history}
            historyLoading={historyLoading}
            onRefreshHistory={refreshHistory}
            activeChatId={activeChatId}
            onSelectChat={selectChat}
            onOpenProfile={openProfile}
            onLogout={logout}
          />
        </div>

        {/* Right */}
        <div className="flex-1 flex flex-col min-w-0">
          <ChatArea
            isDark={isDark}
            title={rightTitle}
            events={rightEvents}
            isStreaming={rightStreaming}
          />

          {historyChatLoading ? (
            <div
              className={cn(
                "px-5 pb-3 text-xs",
                isDark ? "text-white/55" : "text-black/55"
              )}
            >
              Loading saved chat…
            </div>
          ) : null}

          {/* Composer: show only BEFORE first send on new chat */}
          {!hasSubmitted ? (
            <Composer
              isDark={isDark}
              value={input}
              onChange={setInput}
              onSend={sendCase}
              disabled={isStreaming}
            />
          ) : null}
        </div>
      </div>
      <ProfileModal
        isDark={isDark}
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        user={meData}
      />
    </div>
  );
}
