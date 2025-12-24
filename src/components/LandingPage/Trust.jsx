import React from "react";

export default function Trust() {
  return (
    <section id="trust" className="mt-16">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <h2 className="text-2xl font-semibold tracking-tight">
          Trust, but verify
        </h2>

        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300">
          LLM Court doesn’t promise perfect truth. It promises a better process:
          clear claims, explicit assumptions, and multiple critiques before a
          verdict. Think “courtroom,” not “oracle.”
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="https://github.com/moksh555/The-LLM-Court-Backend/blob/main/README.md"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-100 hover:bg-white/10 transition"
          >
            Read docs (optional)
          </a>
        </div>
      </div>
    </section>
  );
}
