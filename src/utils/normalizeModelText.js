function stripCodeFences(s) {
  // removes ```json ... ``` or ``` ... ```
  const trimmed = s.trim();
  const m = trimmed.match(/^```[\w-]*\n([\s\S]*?)\n```$/);
  return m ? m[1].trim() : trimmed;
}

function tryParseJson(s) {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

export function normalizeModelText(input, depth = 0) {
  if (depth > 3)
    return typeof input === "string" ? input : JSON.stringify(input);

  if (input == null) return "";

  // already an object
  if (typeof input === "object") {
    if (typeof input.content === "string")
      return normalizeModelText(input.content, depth + 1);
    return JSON.stringify(input, null, 2);
  }

  // number/bool
  if (typeof input !== "string") return String(input);

  let s = input.trim();
  if (!s) return "";

  // strip ```...``` fences if present
  s = stripCodeFences(s);

  // If it looks like JSON, try parsing
  const looksJson =
    (s.startsWith("{") && s.endsWith("}")) ||
    (s.startsWith("[") && s.endsWith("]"));
  if (looksJson) {
    const parsed = tryParseJson(s);
    if (parsed) {
      // common pattern: { "content": "..." }
      if (typeof parsed?.content === "string") {
        return normalizeModelText(parsed.content, depth + 1);
      }
      // sometimes: { "content": { ... } }
      if (parsed?.content != null) {
        return normalizeModelText(parsed.content, depth + 1);
      }
      // fallback: show parsed json nicely
      return JSON.stringify(parsed, null, 2);
    }
  }

  // Sometimes the string begins with quotes and escaped sequences
  // Example: "{\n \"content\": \"...\" }" is still valid JSON (handled above),
  // but if it’s double-wrapped like "\"{...}\"", this catches it.
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    const maybe = tryParseJson(s);
    if (maybe) return normalizeModelText(maybe, depth + 1);
  }

  return s;
}
