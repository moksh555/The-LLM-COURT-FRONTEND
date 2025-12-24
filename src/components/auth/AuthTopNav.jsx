import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function AuthTopNav() {
  const { pathname } = useLocation();
  const isLogin = pathname === "/login";
  const isRegister = pathname === "/register";

  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <Link
          to="/"
          className="flex items-center gap-3 hover:opacity-90 transition"
        >
          <div className="h-10 w-10 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
            <span className="text-sm font-semibold tracking-wide text-zinc-100">
              LC
            </span>
          </div>
          <div className="leading-tight">
            <div className="text-base font-semibold text-zinc-100">
              LLM Court
            </div>
            <div className="text-xs text-zinc-400">Back to home</div>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-100 hover:bg-white/10 transition"
          >
            Home
          </Link>

          {isLogin && (
            <Link
              to="/register"
              className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-zinc-200 transition"
            >
              Create account
            </Link>
          )}

          {isRegister && (
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-zinc-200 transition"
            >
              Log in
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
