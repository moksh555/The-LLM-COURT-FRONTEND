/** tiny helper */
export const cn = (...c) => c.filter(Boolean).join(" ");

export const uid = () =>
  Math.random().toString(36).slice(2) + Date.now().toString(36);

export const titleFrom = (text) => {
  const t = (text || "").trim().replace(/\s+/g, " ");
  if (!t) return "New case";
  return t.length > 36 ? t.slice(0, 36) + "…" : t;
};

// ---- Stage UI helpers ----
export const emptyStage = (label) => ({
  label,
  status: "idle", // "idle" | "waiting" | "done" | "error"
  waitingText: "",
  blocks: [], // array of TranscriptMessage objects from backend
  error: "",
});

export const stageKeyFromType = (type) => {
  if (!type) return null;
  if (type.includes("Opening Statements")) return "stage1";
  if (type.includes("Plaintiff and Defendant Arguments")) return "stage2";
  if (type.includes("Closing Statements")) return "stage3";
  if (type.includes("Jury Deliberation")) return "stage4";
  if (type.includes("Judge Closing Remarks")) return "stage5";
  return null;
};

export const isWaitingType = (type) =>
  typeof type === "string" && type.startsWith("Waiting for ");

export const isDoneType = (type) =>
  typeof type === "string" && type.startsWith("Done with ");

export const extractContent = (raw) => {
  if (!raw) return "";
  const s = String(raw).trim();

  // fenced ```json ... ```
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const inside = fence ? fence[1].trim() : s;

  // try parse json
  if (inside.startsWith("{") && inside.endsWith("}")) {
    try {
      const obj = JSON.parse(inside);
      return (obj.content || "").trim() || inside;
    } catch {
      return inside;
    }
  }
  return inside;
};

export const extractReasoning = (raw) => {
  if (!raw) return "";
  const s = String(raw).trim();
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const inside = fence ? fence[1].trim() : s;

  if (inside.startsWith("{") && inside.endsWith("}")) {
    try {
      const obj = JSON.parse(inside);
      return (obj.reasoning_details || obj.reasoning || "").trim();
    } catch {
      return "";
    }
  }
  return "";
};
