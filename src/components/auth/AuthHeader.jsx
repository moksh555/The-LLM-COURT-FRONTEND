import React from "react";

export default function AuthHeader({ title, subtitle }) {
  return (
    <div className="mb-6">
      <div className="text-xs tracking-wider uppercase text-black/50">
        LLM Court
      </div>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">{title}</h1>
      {subtitle ? (
        <p className="mt-1 text-sm text-black/60">{subtitle}</p>
      ) : null}
    </div>
  );
}
