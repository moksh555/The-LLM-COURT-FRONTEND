import React, { useMemo } from "react";
import { cn } from "../../utils/cn";
import { normalizeModelText } from "../../utils/normalizeModelText";

function labelRole(role) {
  const r = String(role || "").toLowerCase();
  if (r === "plaintiff") return "Plaintiff";
  if (r === "defense" || r === "defendant") return "Defense";
  if (r === "jury") return "Jury";
  if (r === "judge") return "Judge";
  return role || "Participant";
}

function shortModel(model) {
  if (!model) return "Unknown model";
  // e.g. openai/gpt-5.2-chat -> gpt-5.2-chat
  const parts = String(model).split("/");
  return parts[parts.length - 1];
}

export default function TranscriptMessageCard({ isDark, msg }) {
  // msg shape: { res: { content, reasoning_details, model }, role, ts }
  const role = labelRole(msg?.role);
  const model = msg?.res?.model || msg?.model;
  const contentRaw = msg?.res?.content ?? msg?.content ?? "";
  const reasoningRaw = msg?.res?.reasoning_details ?? msg?.reasoning_details;

  const content = normalizeModelText(contentRaw);
  const reasoning = normalizeModelText(reasoningRaw);

  const timeText = useMemo(() => {
    const t = msg?.ts;
    if (!t) return "";
    // ts might be ISO string already
    try {
      const d = typeof t === "string" ? new Date(t) : new Date(String(t));
      if (isNaN(d.getTime())) return String(t);
      return d.toLocaleString();
    } catch {
      return String(t);
    }
  }, [msg?.ts]);

  const chipBase = isDark
    ? "border-white/15 bg-white/5 text-white"
    : "border-black/15 bg-black/5 text-black";

  const cardBase = isDark
    ? "border-white/10 bg-black"
    : "border-black/10 bg-white";

  return (
    <div className={cn("rounded-2xl border p-4", cardBase)}>
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn("text-xs px-2 py-1 rounded-full border", chipBase)}
            >
              {role}
            </span>

            <span
              className={cn("text-xs px-2 py-1 rounded-full border", chipBase)}
            >
              {shortModel(model)}
            </span>

            {timeText ? (
              <span
                className={cn(
                  "text-xs",
                  isDark ? "text-white/50" : "text-black/50"
                )}
              >
                {timeText}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className={cn(
          "mt-3 text-sm leading-relaxed whitespace-pre-wrap",
          isDark ? "text-white/85" : "text-black/85"
        )}
      >
        {content}
      </div>

      {/* Reasoning dropdown */}
      {reasoning ? (
        <details className="mt-3">
          <summary
            className={cn(
              "cursor-pointer text-xs underline underline-offset-4",
              isDark ? "text-white/60" : "text-black/60"
            )}
          >
            Reasoning details
          </summary>
          <pre
            className={cn(
              "mt-2 whitespace-pre-wrap wrap-break-word rounded-xl p-3 text-xs overflow-auto",
              isDark ? "bg-white/5 text-white/80" : "bg-black/5 text-black/80"
            )}
          >
            {String(reasoning)}
          </pre>
        </details>
      ) : null}
    </div>
  );
}
