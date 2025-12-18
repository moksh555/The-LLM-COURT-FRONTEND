import React, { useEffect, useMemo, useRef, useState } from "react";
import axiosClient from "../../api/axiosClient";
import CourtRunMessage from "./messages/CourtRunMessage";
import {
  cn,
  uid,
  titleFrom,
  emptyStage,
  stageKeyFromType,
  isWaitingType,
  isDoneType,
  extractContent,
  extractReasoning,
} from "./utils/courtUtils";

export default function CourtDashBoard() {
  // Theme (no storage)
  const prefersDark = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? false
    );
  }, []);
  const [isDark, setIsDark] = useState(prefersDark);
  const [user_id, setUser_Id] = useState("test-user-1");
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [isDark]);

  const [chats, setChats] = useState(() => []);
  const [activeId, setActiveId] = useState(() => chats[0]?.id || null);

  const hydrateChatFromServer = (chatId, payload) => {
    const userMsg = {
      id: uid(),
      role: "user",
      text: payload?.case || "(no case text)",
      ts: Date.now(),
    };

    const assistantMsg = {
      id: uid(),
      role: "assistant",
      kind: "court_run",
      title: payload?.case_title || null,
      stages: {
        stage1: {
          label: "Stage 1 — Opening Statements",
          status: payload?.stage1_results?.length ?? 0 ? "done" : "idle",
          waitingText: "",
          blocks: payload?.stage1_results || [],
          error: "",
        },
        stage2: {
          label: "Stage 2 — Plaintiff & Defendant Arguments",
          status: payload?.stage2_results?.length ?? 0 ? "done" : "idle",
          waitingText: "",
          blocks: payload?.stage2_results || [],
          error: "",
        },
        stage3: {
          label: "Stage 3 — Closing Statements",
          status: payload?.stage3_results?.length ?? 0 ? "done" : "idle",
          waitingText: "",
          blocks: payload?.stage3_results || [],
          error: "",
        },
        stage4: {
          label: "Stage 4 — Jury Deliberation",
          status: payload?.stage4_results?.length ?? 0 ? "done" : "idle",
          waitingText: "",
          blocks: payload?.stage4_results || [],
          error: "",
        },
        stage5: {
          label: "Stage 5 — Judge Closing Remarks",
          status: payload?.stage5_results?.length ?? 0 ? "done" : "idle",
          waitingText: "",
          blocks: payload?.stage5_results || [],
          error: "",
        },
      },
      ts: Date.now(),
    };

    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              title: payload?.case_title || c.title,
              messages: [userMsg, assistantMsg],
            }
          : c
      )
    );
  };

  const loadChatById = async (chatId) => {
    try {
      const base = axiosClient?.defaults?.baseURL || "";
      const res = await fetch(`${base}/chats/${chatId}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      hydrateChatFromServer(chatId, payload);
    } catch (e) {
      console.error("Failed to load chat:", e);
    }
  };

  const selectChat = async (chatId) => {
    setActiveId(chatId);

    // If chat is persisted (exists in DynamoDB), fetch details.
    // If it's a brand-new local chat, this will 404; that's fine.
    await loadChatById(chatId);
  };

  const loadChatHistory = async () => {
    try {
      const base = axiosClient?.defaults?.baseURL || "";
      const res = await fetch(`${base}/users/${user_id}/chat_history`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const json = await res.json();
      const history = Array.isArray(json?.chat_history)
        ? json.chat_history
        : [];

      const nextChats = history.map((h) => ({
        id: h.case_id,
        title: h.case_title || "Untitled case",
        createdAt: h.case_created_at || "",
        messages: [], // (optional) you can fetch full case transcript later from chat_table
      }));

      setChats(nextChats);
      setActiveId((prev) => prev || nextChats[0]?.id || null);
      if (nextChats[0]?.id) loadChatById(nextChats[0].id);
    } catch (e) {
      console.error("Failed to load chat history:", e);
    }
  };

  useEffect(() => {
    if (!user_id) return;
    loadChatHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user_id]);

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeId) || null,
    [chats, activeId]
  );

  const createNewChat = () => {
    const c = { id: uid(), title: "New case", messages: [] };
    setChats((p) => [c, ...p]);
    setActiveId(c.id);
  };

  // const clearActiveChat = () => {
  //   if (!activeChat) return;
  //   setChats((p) =>
  //     p.map((c) => (c.id === activeChat.id ? { ...c, messages: [] } : c))
  //   );
  // };

  // Composer + send
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  const scrollerRef = useRef(null);
  const taRef = useRef(null);

  const hasMessages = (activeChat?.messages?.length || 0) > 0;

  // autogrow textarea (max height 180px)
  useEffect(() => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = "0px";
    const next = Math.min(el.scrollHeight, 180);
    el.style.height = next + "px";
  }, [input]);

  // auto-scroll when messages change
  useEffect(() => {
    if (!hasMessages) return;
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [hasMessages, activeChat?.messages?.length]);

  //   API call for chat message input

  console.log(setUser_Id);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isSending || !activeChat) return;
    if (!user_id) return;

    setIsSending(true);

    const chatId = activeChat.id;
    const courtRequest = { case_id: chatId, case: text, user_id };

    // Insert user msg + assistant streaming msg immediately
    const userMsg = { id: uid(), role: "user", text, ts: Date.now() };
    const assistantId = uid();
    const assistantMsg = {
      id: assistantId,
      role: "assistant",
      kind: "court_run",
      title: null,
      stages: {
        stage1: emptyStage("Stage 1 — Opening Statements"),
        stage2: emptyStage("Stage 2 — Plaintiff & Defendant Arguments"),
        stage3: emptyStage("Stage 3 — Closing Statements"),
        stage4: emptyStage("Stage 4 — Jury Deliberation"),
        stage5: emptyStage("Stage 5 — Judge Closing Remarks"),
      },
      ts: Date.now(),
    };

    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              title: titleFrom(text),
              messages: [...c.messages, userMsg, assistantMsg],
            }
          : c
      )
    );

    const updateAssistant = (fn) => {
      setChats((prev) =>
        prev.map((c) => {
          if (c.id !== chatId) return c;
          return {
            ...c,
            messages: c.messages.map((m) => {
              if (m.id !== assistantId) return m;
              return fn(m);
            }),
          };
        })
      );
    };

    const setChatTitle = (t) => {
      if (!t) return;
      setChats((prev) =>
        prev.map((c) => (c.id === chatId ? { ...c, title: t } : c))
      );
    };

    // Handle each SSE event IMMEDIATELY
    const handleEventObject = (obj) => {
      const t = obj?.type;
      const data = obj?.data;

      if (!t) return;

      // Title
      if (t === "court_title") {
        const title = obj?.data || null;
        if (title) setChatTitle(title);
        updateAssistant((m) => ({ ...m, title }));
        return;
      }

      // Error
      if (t === "error") {
        updateAssistant((m) => ({
          ...m,
          stages: {
            ...m.stages,
            stage5: {
              ...m.stages.stage5,
              status: "error",
              error: obj?.message || "Unknown error",
            },
          },
        }));
        return;
      }

      const key = stageKeyFromType(t);
      if (!key) return;

      // WAITING → show spinner + waiting text
      if (isWaitingType(t)) {
        updateAssistant((m) => ({
          ...m,
          stages: {
            ...m.stages,
            [key]: {
              ...m.stages[key],
              status: "waiting",
              waitingText: t,
              error: "",
              // keep blocks as-is (usually einmpty)
            },
          },
        }));
        return;
      }

      // DONE → overwrite waiting text with results
      if (isDoneType(t)) {
        updateAssistant((m) => ({
          ...m,
          stages: {
            ...m.stages,
            [key]: {
              ...m.stages[key],
              status: "done",
              waitingText: "",
              error: "",
              blocks: Array.isArray(data) ? data : [],
            },
          },
        }));
        return;
      }

      // Other non-stage signals: show them in stage5 footer or ignore
    };

    try {
      const base = axiosClient?.defaults?.baseURL || "";
      const res = await fetch(`${base}/court/case/stream`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
        },
        body: JSON.stringify(courtRequest),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new Error(`HTTP ${res.status}: ${errText || res.statusText}`);
      }
      if (!res.body)
        throw new Error("No response body (stream not available).");

      // Robust SSE parse for your backend: "data: {json}\n\n"
      const reader = res.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";

      const processBuffer = () => {
        const parts = buffer.split("\n\n");
        buffer = parts.pop() || "";

        for (const part of parts) {
          const dataLines = part
            .split("\n")
            .filter((line) => line.startsWith("data:"))
            .map((line) => line.slice(5).trim());

          if (!dataLines.length) continue;

          const dataStr = dataLines.join("\n");
          try {
            const obj = JSON.parse(dataStr);
            handleEventObject(obj); // render each event immediately
          } catch (e) {
            console.error("Failed to parse SSE JSON:", e, dataStr);
          }
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        processBuffer();
      }

      // flush tail
      if (buffer.trim()) {
        buffer += "\n\n";
        processBuffer();
      }

      updateAssistant((m) => ({ ...m, done: true }));
      await loadChatHistory();
      setInput("");
    } catch (err) {
      console.error(err);
      updateAssistant((m) => ({
        ...m,
        stages: {
          ...m.stages,
          stage5: { ...m.stages.stage5, status: "error", error: String(err) },
        },
      }));
    } finally {
      setIsSending(false);
    }
  };

  const onKeyDown = (e) => {
    // Ctrl/⌘ + Enter sends
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="h-screen w-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="h-full grid grid-cols-1 md:grid-cols-[320px_1fr]">
        {/* Sidebar */}
        <aside className="h-full flex flex-col bg-white dark:bg-zinc-950">
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
            <button
              onClick={createNewChat}
              className={cn(
                "w-full rounded-xl px-4 py-3 text-sm font-medium transition",
                "bg-zinc-900 text-white hover:bg-zinc-800",
                "dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              )}
            >
              New chat
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-2">
            <div className="px-2 pt-2 pb-1 text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Chats
            </div>

            <div className="space-y-1">
              {chats.map((c) => {
                const active = c.id === activeId;
                return (
                  <button
                    key={c.id}
                    onClick={() => selectChat(c.id)}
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

        {/* Main */}
        <div className="h-full flex flex-col border-l border-zinc-200 dark:border-zinc-800">
          {/* Top bar */}
          <header className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 backdrop-blur">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-sm text-zinc-500 dark:text-zinc-400">
                  Court
                </div>
                <div className="text-base font-semibold truncate">
                  {activeChat?.title || "Court"}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* <button
                  onClick={clearActiveChat}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm border transition",
                    "border-zinc-200 hover:bg-zinc-50",
                    "dark:border-zinc-800 dark:hover:bg-zinc-900"
                  )}
                  title="Clear messages (demo)"
                >
                  Clear
                </button> */}

                <button
                  onClick={() => setIsDark((v) => !v)}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm border transition",
                    "border-zinc-200 hover:bg-zinc-50",
                    "dark:border-zinc-800 dark:hover:bg-zinc-900"
                  )}
                  title="Toggle theme"
                >
                  {isDark ? "Light" : "Dark"}
                </button>
              </div>
            </div>
          </header>

          {/* Chat area (center composer until first send, then dock) */}
          <main className="flex-1 flex flex-col">
            <div
              className={cn(
                "flex-1 flex flex-col transition-all duration-500 ease-out",
                hasMessages ? "justify-end" : "justify-center"
              )}
            >
              {/* Messages */}
              <div
                ref={scrollerRef}
                className={cn(
                  "px-4 overflow-y-auto transition-all duration-500 ease-out",
                  hasMessages
                    ? "opacity-100 max-h-[calc(100vh-220px)] pb-4"
                    : "opacity-0 max-h-0 pointer-events-none"
                )}
              >
                <div className="max-w-3xl mx-auto space-y-3 pt-4">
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
              </div>

              {/* Composer + Empty state */}
              <div
                className={cn(
                  "w-full transition-all duration-500 ease-out",
                  hasMessages ? "pb-4" : "pb-0"
                )}
              >
                <div className="px-4">
                  <div className="max-w-3xl mx-auto">
                    {!hasMessages && (
                      <div className="mb-5 text-center">
                        <div className="text-2xl font-semibold tracking-tight">
                          Court Dashboard
                        </div>
                        <div className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                          Start a new case. After the first message, the
                          composer docks to the bottom.
                        </div>
                      </div>
                    )}

                    <div className="rounded-2xl border shadow-sm bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 transition-all duration-500 ease-out">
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
                            onClick={sendMessage}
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
                        Tip: Keep it structured—facts, timeline, claims, what
                        you want decided.
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
