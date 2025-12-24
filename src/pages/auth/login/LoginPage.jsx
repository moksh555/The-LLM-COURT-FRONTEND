import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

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
    <AuthPage
      tone="dark"
      title="Welcome back"
      subtitle="Log in to continue your case history and ongoing trials."
      errorMsg={errorMsg}
      onSubmit={onSubmit}
      footerVariant="login"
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
  );
}
