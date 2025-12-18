import React from "react";
import Spinner from "./Spinner";

export default function StageCard({ stage, extractContent, extractReasoning }) {
  if (!stage) return null;

  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold">{stage.label}</div>
        <div className="text-xs text-zinc-500 dark:text-zinc-400">
          {stage.status === "waiting"
            ? "Running"
            : stage.status === "done"
            ? "Done"
            : stage.status === "error"
            ? "Error"
            : ""}
        </div>
      </div>

      {stage.status === "waiting" && (
        <div className="mt-3 text-sm flex items-start text-zinc-700 dark:text-zinc-300">
          <Spinner />
          <span>{stage.waitingText}</span>
        </div>
      )}

      {stage.status === "error" && (
        <div className="mt-3 text-sm text-red-600 dark:text-red-400 whitespace-pre-wrap wrap-break-word">
          {stage.error || "Unknown error"}
        </div>
      )}

      {stage.status === "done" && (
        <div className="mt-3 space-y-3">
          {Array.isArray(stage.blocks) && stage.blocks.length > 0 ? (
            stage.blocks.map((b, idx) => {
              const model = b?.res?.model || "unknown-model";
              const role = b?.role || "unknown";
              const st = b?.stage || "unknown";
              const content = extractContent(b?.res?.content);
              const reasoning = (
                b?.res?.reasoning_details ||
                extractReasoning(b?.res?.content) ||
                ""
              ).trim();

              return (
                <div
                  key={b.chat_id || b.id || `${st}-${role}-${model}-${idx}`}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3"
                >
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {st} · {role} · {model}
                  </div>

                  <div className="mt-2 text-sm whitespace-pre-wrap wrap-break-word">
                    {content || "(empty content)"}
                  </div>

                  {reasoning ? (
                    <details className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <summary className="cursor-pointer select-none">
                        Reasoning
                      </summary>
                      <div className="mt-2 whitespace-pre-wrap wrap-break-word">
                        {reasoning}
                      </div>
                    </details>
                  ) : null}
                </div>
              );
            })
          ) : (
            <div className="text-sm text-zinc-500 dark:text-zinc-400">
              (no messages)
            </div>
          )}
        </div>
      )}

      {stage.status === "idle" && (
        <div className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          Not started yet.
        </div>
      )}
    </div>
  );
}
