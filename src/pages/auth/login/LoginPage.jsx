import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthPage from "../../../components/auth/AuthPage";
import AuthTextField from "../../../components/auth/AuthTextField";
import AuthButton from "../../../components/auth/AuthButton";
import GoogleOAuthButton from "../../../components/auth/GoogleOAuthButton";
import { login, me } from "../../../services/authApi";

export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password) {
      setErrorMsg("Email and password are required.");
      return;
    }

    try {
      setIsLoading(true);
      await login({ email: email.trim(), password });
      await me();
      navigate("/dashboard");
    } catch (err) {
      setErrorMsg(err?.message || "Login failed.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100">
      <AuthPage
        tone="dark"
        title="Welcome back"
        subtitle="Log in to continue your case history and ongoing trials."
        errorMsg={errorMsg}
        onSubmit={onSubmit}
        footerVariant="login"
        topRight={
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-100 hover:bg-white/10 transition"
          >
            Home
          </Link>
        }
      >
        <AuthTextField
          tone="dark"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@domain.com"
          autoComplete="email"
          disabled={isLoading}
        />

        <AuthTextField
          tone="dark"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          autoComplete="current-password"
          disabled={isLoading}
        />

        <AuthButton tone="dark" type="submit" isLoading={isLoading}>
          Sign in
        </AuthButton>

        <GoogleOAuthButton tone="dark" disabled={isLoading} />
      </AuthPage>
    </div>
  );
}
