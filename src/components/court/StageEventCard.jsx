import React, { useMemo, useState } from "react";
import { cn } from "../../utils/cn";
import TranscriptMessageCard from "./TranscriptMessageCard";

function isTranscriptMessage(x) {
  return (
    x &&
    typeof x === "object" &&
    (x.res?.content || x.content) &&
    (x.res?.model || x.model) &&
    x.role
  );
}

function safeText(v) {
  if (v == null) return "";
  if (typeof v === "string") return v;
  try {
    return JSON.stringify(v, null, 2);
  } catch {
    return String(v);
  }
}

export default function StageEventCard({ isDark, evt }) {
  const [openRaw, setOpenRaw] = useState(false);

  const isError = evt.type === "error";
  const title = evt.stage ? `${evt.stage} • ${evt.type}` : evt.type;

  const cardBase = useMemo(() => {
    if (isError) {
      return isDark
        ? "border-white/15 bg-white text-black"
        : "border-black bg-black text-white";
    }
    return isDark ? "border-white/10" : "border-black/10";
  }, [isDark, isError]);

  const dataArr = Array.isArray(evt.data) ? evt.data : null;
  const looksLikeTranscript =
    dataArr && dataArr.every((x) => isTranscriptMessage(x));

  return (
    <div className={cn("rounded-2xl border px-4 py-3", cardBase)}>
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="text-sm font-medium">{title}</div>

        {/* raw toggle (only useful if not transcript, or for debugging) */}
        <button
          className={cn(
            "text-xs underline underline-offset-4",
            isError
              ? isDark
                ? "text-black/70"
                : "text-white/80"
              : isDark
              ? "text-white/60"
              : "text-black/60"
          )}
          onClick={() => setOpenRaw((v) => !v)}
        >
          {openRaw ? "Hide raw" : "Raw"}
        </button>
      </div>

      {/* Waiting preview */}
      {String(evt.type || "")
        .toLowerCase()
        .includes("waiting") ? (
        <div
          className={cn(
            "mt-1 text-sm",
            isDark ? "text-white/60" : "text-black/60"
          )}
        >
          {evt.type}
        </div>
      ) : null}

      {/* ✅ Transcript rendering */}
      {looksLikeTranscript ? (
        <div className="mt-4 space-y-3">
          {dataArr.map((msg, i) => (
            <TranscriptMessageCard
              key={msg.chat_id ? `${msg.chat_id}-${i}` : `${evt.id}-${i}`}
              isDark={isDark}
              msg={msg}
            />
          ))}
        </div>
      ) : null}

      {/* Raw debug */}
      {openRaw ? (
        <pre
          className={cn(
            "mt-3 overflow-auto rounded-xl p-3 text-xs",
            isError
              ? isDark
                ? "bg-black/5 text-black"
                : "bg-white/10 text-white"
              : isDark
              ? "bg-white/5 text-white"
              : "bg-black/5 text-black"
          )}
        >
          {safeText(evt.raw)}
        </pre>
      ) : null}
    </div>
  );
}
