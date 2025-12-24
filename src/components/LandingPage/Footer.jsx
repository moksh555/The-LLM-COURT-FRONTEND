import React from "react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 pt-8 text-sm text-zinc-400">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center">
            <span className="text-xs font-semibold">LC</span>
          </div>
          <span>© {new Date().getFullYear()} LLM Court</span>
        </div>

        <div className="flex gap-5">
          <a className="hover:text-zinc-200 transition" href="/login">
            Login
          </a>
          <a className="hover:text-zinc-200 transition" href="#features">
            Features
          </a>
          <a className="hover:text-zinc-200 transition" href="#how">
            How it works
          </a>
        </div>
      </div>
    </footer>
  );
}
