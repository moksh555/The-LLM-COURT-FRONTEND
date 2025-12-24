import React, { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50",
        "transition-all duration-300",
        scrolled
          ? "bg-[#0A0A0A]/80 backdrop-blur border-b border-white/10"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
            <span className="text-sm font-semibold tracking-wide">LC</span>
          </div>
          <div className="leading-tight">
            <div className="text-base font-semibold">LLM Court</div>
            <div className="text-xs text-zinc-400">Reasoning you can audit</div>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          <a className="hover:text-white transition" href="#how">
            How it works
          </a>
          <a className="hover:text-white transition" href="#features">
            Features
          </a>
          <a className="hover:text-white transition" href="#trust">
            Trust
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/login"
            className="hidden md:inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-zinc-200 transition"
          >
            Get started
          </a>
        </div>
      </div>
    </header>
  );
}
