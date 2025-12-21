const BASE_URL = import.meta.env.VITE_BASE_URL;

async function http(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    credentials: "include",
  });

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text || null;
  }

  if (!res.ok) {
    const msg = (data && (data.detail || data.message)) || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  return data;
}

export function getMe() {
  return http("/court/user/information/me", { method: "GET" });
}

export function getChatHistory() {
  return http("/court/users/chat_history", { method: "GET" });
}

export function getChatById(chatId) {
  return http(`/court/chats/${encodeURIComponent(chatId)}`, { method: "GET" });
}

/**
 * POST + streaming SSE parser.
 * Backend sends chunks like: "data: {json}\n\n"
 */
export async function streamCase({ case_id, caseText }, onEvent, signal) {
  const res = await fetch(`${BASE_URL}/court/case/stream`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ case_id, case: caseText }),
    signal,
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || `Stream failed: HTTP ${res.status}`);
  }

  if (!res.body) {
    throw new Error("Streaming not supported in this environment.");
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });

    // SSE events separated by blank line
    const parts = buffer.split("\n\n");
    buffer = parts.pop() || "";

    for (const part of parts) {
      const lines = part.split("\n");
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;

        const jsonStr = line.slice(5).trim();
        if (!jsonStr) continue;

        try {
          onEvent(JSON.parse(jsonStr));
        } catch {
          onEvent({ type: "raw", data: jsonStr });
        }
      }
    }
  }
}
