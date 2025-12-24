import React from "react";

export default function NextUpdates() {
  return (
    <section id="updates" className="mt-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Next updates
          </h2>
          <p className="mt-2 text-sm text-zinc-300 max-w-2xl">
            More control for power users: pick models, tune the workflow, and
            run cases your way.
          </p>
        </div>

        <span className="hidden md:inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          Coming soon
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <UpdateCard
          title="Choose your model"
          desc="Select the LLM you want for each role (Plaintiff, Defense, Jury, Judge) based on speed, cost, or quality."
          bullets={[
            "Per-role model assignment",
            "Model presets: Fast, Balanced, Deep",
            "Save your default setup",
          ]}
        />

        <UpdateCard
          title="Workflow Studio"
          desc="LLM Court is one workflow. Soon you’ll be able to run presets like Democracy or LLM Council or design your own reasoning pipeline from scratch."
          bullets={[
            "Presets: LLM Court, Democracy, LLM Council",
            "Design your own: chain stages + roles",
            "Voting rules + aggregation (majority, weighted, veto)",
            "Save, reuse, and share workflows",
          ]}
        />
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-zinc-300">
        <span className="font-semibold text-zinc-100">Why this matters:</span>{" "}
        different problems need different tradeoffs. Sometimes you want a fast
        sanity-check. Sometimes you want a slow, thorough trial with extra
        jurors.
      </div>
    </section>
  );
}

function UpdateCard({ title, desc, bullets }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm font-semibold text-zinc-100">{title}</div>
        <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-zinc-300">
          Roadmap
        </span>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-zinc-300">{desc}</p>

      <ul className="mt-4 space-y-2 text-sm text-zinc-300">
        {bullets.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-white/40" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
