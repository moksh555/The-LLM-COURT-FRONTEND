import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import AuthCard from "../../../components/auth/AuthCard";
import AuthHeader from "../../../components/auth/AuthHeader";
import AuthTextField from "../../../components/auth/AuthTextField";
import AuthButton from "../../../components/auth/AuthButton";
import AuthHelperLinks from "../../../components/auth/AuthHelperLinks";
import AuthError from "../../../components/auth/AuthError";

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

      // Optional: sanity-check cookie auth works
      await me();

      // route change after login (we’ll refine “after story” later)
      navigate("/dashboard");
    } catch (err) {
      setErrorMsg(err?.message || "Login failed.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout>
      <AuthCard>
        <AuthHeader
          title="Welcome back"
          subtitle="Log in to continue your case history and ongoing trials."
        />

        <AuthError message={errorMsg} />

        <form onSubmit={onSubmit} className="space-y-4">
          <AuthTextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            autoComplete="email"
            disabled={isLoading}
          />

          <AuthTextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            autoComplete="current-password"
            disabled={isLoading}
          />

          <AuthButton type="submit" isLoading={isLoading}>
            Sign in
          </AuthButton>
        </form>

        <AuthHelperLinks variant="login" />
      </AuthCard>
    </AuthLayout>
  );
}
