// AuthPage.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function AuthPage({
  // tone,
  title,
  subtitle,
  errorMsg,
  onSubmit,
  footerVariant,
  topRight,
  children,
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6">
        {/* header row */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-zinc-100">{title}</h1>
            {subtitle ? (
              <p className="mt-1 text-sm text-zinc-300">{subtitle}</p>
            ) : null}
          </div>

          {topRight ? <div className="shrink-0">{topRight}</div> : null}
        </div>

        {errorMsg ? (
          <div className="mt-4 rounded-xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
            {errorMsg}
          </div>
        ) : null}

        <form onSubmit={onSubmit} className="mt-5 space-y-4">
          {children}
        </form>
        {footerVariant === "login" ? (
          <div className="mt-5 text-sm text-zinc-400 text-center">
            New here?{" "}
            <Link
              to="/register"
              className="text-zinc-100 underline underline-offset-4 hover:text-white"
            >
              Create account
            </Link>
          </div>
        ) : footerVariant === "register" ? (
          <div className="mt-5 text-sm text-zinc-400">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-zinc-100 underline underline-offset-4 hover:text-white"
            >
              Log in
            </a>
          </div>
        ) : null}

        {/* your existing footerVariant logic stays here */}
      </div>
    </div>
  );
}
