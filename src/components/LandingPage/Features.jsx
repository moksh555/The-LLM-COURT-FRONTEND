import React from "react";
import { Feature } from "./ui";

export default function Features() {
  return (
    <section id="features" className="mt-16">
      <h2 className="text-2xl font-semibold tracking-tight">
        Built for clarity
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Feature
          title="Full transcript by stage"
          desc="You get every intermediate response so you can audit the reasoning chain."
        />
        <Feature
          title="More than one perspective"
          desc="Multiple jurors reduces single-model overconfidence and catches contradictions."
        />
        <Feature
          title="Good for research and writing"
          desc="Turn messy questions into structured arguments you can quote, test, and improve."
        />
        <Feature
          title="Simple login, fast runs"
          desc="Authenticate, submit a case, stream the stages, and save the run."
        />
      </div>
    </section>
  );
}
