import React from "react";

export default function AuthError({ message }) {
  if (!message) return null;
  return (
    <div className="mb-4 rounded-xl border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
      {message}
    </div>
  );
}
