import React from "react";
import StageCard from "./StageCard";

export default function CourtRunMessage({
  msg,
  extractContent,
  extractReasoning,
}) {
  const stages = msg?.stages || {};
  return (
    <div className="space-y-3">
      {msg.title ? (
        <div className="text-sm font-semibold">Court Title: {msg.title}</div>
      ) : (
        <div className="text-sm text-zinc-500 dark:text-zinc-400">
          Court Title: (generating…)
        </div>
      )}

      <StageCard
        stage={stages.stage1}
        extractContent={extractContent}
        extractReasoning={extractReasoning}
      />
      <StageCard
        stage={stages.stage2}
        extractContent={extractContent}
        extractReasoning={extractReasoning}
      />
      <StageCard
        stage={stages.stage3}
        extractContent={extractContent}
        extractReasoning={extractReasoning}
      />
      <StageCard
        stage={stages.stage4}
        extractContent={extractContent}
        extractReasoning={extractReasoning}
      />
      <StageCard
        stage={stages.stage5}
        extractContent={extractContent}
        extractReasoning={extractReasoning}
      />
    </div>
  );
}
