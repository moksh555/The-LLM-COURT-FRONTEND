import React from "react";
import { Card } from "./ui";

export default function HowItWorks() {
  return (
    <section id="how" className="mt-16">
      <div className="flex items-end justify-between gap-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            How it works
          </h2>
          <p className="mt-2 text-sm text-zinc-300 max-w-2xl">
            A predictable workflow that makes it harder for one model to
            confidently freestyle.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card
          title="1) Arguments"
          desc="Plaintiff and defense build the case, define terms, and challenge assumptions."
        />
        <Card
          title="2) Deliberation"
          desc="Multiple jurors weigh evidence, flag gaps, and compare internal consistency."
        />
        <Card
          title="3) Verdict"
          desc="A judge aggregates the jurors’ votes and summarizes the winning reasoning."
        />
      </div>
    </section>
  );
}
