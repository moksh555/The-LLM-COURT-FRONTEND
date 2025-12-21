import React from "react";

export default function AuthDivider({ text = "or" }) {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1 bg-white/10" />
      <div className="text-xs uppercase tracking-wider text-white/40">
        {text}
      </div>
      <div className="h-px flex-1 bg-white/10" />
    </div>
  );
}
