import React from "react";

export function Card({ title, desc }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="text-sm font-semibold text-zinc-100">{title}</div>
      <div className="mt-2 text-sm leading-relaxed text-zinc-300">{desc}</div>
    </div>
  );
}

export function Feature({ title, desc }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 h-9 w-9 rounded-xl border border-white/10 bg-black/30 flex items-center justify-center">
          <span className="text-xs text-zinc-200">▣</span>
        </div>
        <div>
          <div className="text-sm font-semibold text-zinc-100">{title}</div>
          <div className="mt-1 text-sm leading-relaxed text-zinc-300">
            {desc}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Bubble({ role, tone, children }) {
  const toneMap = {
    emerald: "border-emerald-400/20 bg-emerald-400/10 text-emerald-100",
    rose: "border-rose-400/20 bg-rose-400/10 text-rose-100",
    violet: "border-violet-400/20 bg-violet-400/10 text-violet-100",
    amber: "border-amber-400/20 bg-amber-400/10 text-amber-100",
  };

  return (
    <div className={`rounded-2xl border p-4 ${toneMap[tone]}`}>
      <div className="text-xs font-semibold opacity-90">{role}</div>
      <div className="mt-1 text-sm leading-relaxed text-zinc-100/90">
        {children}
      </div>
    </div>
  );
}
