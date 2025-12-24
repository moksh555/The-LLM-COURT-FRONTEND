import React from "react";
import { Bubble } from "./ui";

export default function Hero() {
  return (
    <section className="grid gap-10 md:grid-cols-2 md:items-center">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          Multi-agent reasoning • Full transcript • Majority verdict
        </div>

        <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
          Put AI ideas on trial.
          <span className="block text-zinc-300">
            Get a verdict you can actually inspect.
          </span>
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300">
          LLM Court turns a question or claim into a structured debate:
          plaintiff vs defense, jurors deliberate, and a judge rules. You see
          every stage — not just the final answer.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href="/login"
            className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-zinc-200 transition"
          >
            Log in to run a case
          </a>
          <a
            href="#how"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-100 hover:bg-white/10 transition"
          >
            See how it works
          </a>
        </div>

        <div className="mt-7 flex flex-wrap gap-3 text-xs text-zinc-400">
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            Transparent reasoning
          </span>
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            Fewer hallucinations (in practice)
          </span>
          <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            Built for high-stakes thinking
          </span>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)_inset]">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-zinc-100">
            Live Transcript
          </div>
          <div className="text-xs text-zinc-400">Stage 1 → Stage 5</div>
        </div>

        <div className="mt-4 space-y-3">
          <Bubble role="Plaintiff" tone="emerald">
            Core claim framed. Benefits + assumptions stated. Evidence
            requested.
          </Bubble>
          <Bubble role="Defense" tone="rose">
            Weak points identified. Risk surface mapped. Missing evidence
            highlighted.
          </Bubble>
          <Bubble role="Jury" tone="violet">
            Deliberation compares arguments, checks contradictions, calls out
            leaps.
          </Bubble>
          <Bubble role="Judge" tone="amber">
            Majority verdict issued with reasons and references to juror
            rationale.
          </Bubble>
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-4">
          <div className="text-xs text-zinc-400">Example output</div>
          <div className="mt-1 text-sm text-zinc-200">
            “Verdict: <span className="font-semibold">Mostly True</span> — with
            governance caveats.”
          </div>
        </div>
      </div>
    </section>
  );
}
