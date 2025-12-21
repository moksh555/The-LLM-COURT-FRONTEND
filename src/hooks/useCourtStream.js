import { useCallback, useRef, useState } from "react";
import { streamCase } from "../services/courtApi";

function nowTs() {
  return Date.now();
}

/**
 * Map your backend 'type' strings to a stable step key + stage label.
 * This is what lets us REPLACE "Waiting..." with "Done..." in the UI.
 */
const STEP_RULES = [
  { key: "stage1_opening", stage: "Stage 1", match: /opening statements/i },
  {
    key: "stage2_arguments",
    stage: "Stage 2",
    match:
      /(plaintiff.*defendant.*arguments|plaintiff and defendant arguments)/i,
  },
  { key: "stage3_closing", stage: "Stage 3", match: /closing statements/i },
  { key: "stage4_jury", stage: "Stage 4", match: /jury deliberation/i },
  { key: "stage5_judge", stage: "Stage 5", match: /judge closing remarks/i },
];

function classifyEventType(type) {
  const raw = typeof type === "string" ? type : String(type ?? "event");
  const lower = raw.toLowerCase();

  const status = lower.startsWith("waiting for")
    ? "waiting"
    : lower.startsWith("done with")
    ? "done"
    : "info";

  // Remove prefix for matching + prettier UI
  let label = raw;
  if (status === "waiting") label = raw.replace(/^waiting for\s*/i, "").trim();
  if (status === "done") label = raw.replace(/^done with\s*/i, "").trim();

  const rule = STEP_RULES.find((r) => r.match.test(label) || r.match.test(raw));

  return {
    raw,
    label,
    status,
    stage: rule?.stage || null,
    stepKey: rule?.key || null,
  };
}

export default function useCourtStream() {
  const [events, setEvents] = useState([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [courtTitle, setCourtTitle] = useState("");

  // track running stream
  const abortRef = useRef(null);

  // map stepKey -> index in events array so we can replace in-place
  const indexByKeyRef = useRef(new Map());

  const resetStream = useCallback(() => {
    // stop stream if running
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }

    setIsStreaming(false);
    setCourtTitle("");
    setEvents([]);
    indexByKeyRef.current = new Map();
  }, []);

  const upsertEvent = useCallback((evt) => {
    const key = evt._key || null;

    setEvents((prev) => {
      if (!key) return [...prev, evt];

      const map = indexByKeyRef.current;
      const existingIndex = map.get(key);

      // replace existing at same position
      if (typeof existingIndex === "number") {
        const next = prev.slice();
        // keep stable id so React doesn't re-mount the card
        const stableId = next[existingIndex]?.id || evt.id;
        next[existingIndex] = { ...evt, id: stableId };
        return next;
      }

      // append new & remember index
      map.set(key, prev.length);
      return [...prev, evt];
    });
  }, []);

  const startStream = useCallback(
    async ({ case_id, caseText }) => {
      // start fresh
      resetStream();

      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setIsStreaming(true);

      try {
        await streamCase(
          { case_id, caseText },
          (serverEvt) => {
            // serverEvt is like: { type: "...", data: ... }
            if (!serverEvt) return;

            // title event: keep separate state
            if (serverEvt.type === "court_title") {
              setCourtTitle(String(serverEvt.data || ""));
              return;
            }

            const meta = classifyEventType(serverEvt.type);

            // Use one stable key per stage step so waiting/done overwrite each other
            const key = meta.stepKey
              ? meta.stepKey
              : // For misc system events, we can still keep them unique (append)
                null;

            upsertEvent({
              id: crypto.randomUUID(),
              ts: nowTs(),
              stage: meta.stage, // "Stage 2", etc
              type: serverEvt.type, // keep raw text (your card title)
              data: serverEvt.data,
              raw: serverEvt,
              _key: key, // internal
            });
          },
          ctrl.signal
        );
      } finally {
        setIsStreaming(false);
        abortRef.current = null;
      }
    },
    [resetStream, upsertEvent]
  );

  return {
    events,
    isStreaming,
    courtTitle,
    startStream,
    resetStream,
  };
}
