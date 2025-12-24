import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import GoogleOAuthButton from "../../../components/auth/GoogleOAuthButton";
import AuthLayout from "../../../components/auth/AuthLayout";
import AuthCard from "../../../components/auth/AuthCard";
import AuthHeader from "../../../components/auth/AuthHeader";
import AuthTextField from "../../../components/auth/AuthTextField";
import AuthDOBField from "../../../components/auth/AuthDOBField";
import AuthButton from "../../../components/auth/AuthButton";
import AuthHelperLinks from "../../../components/auth/AuthHelperLinks";
import AuthError from "../../../components/auth/AuthError";

import { register } from "../../../services/authApi";

function validatePassword(pw) {
  if (!pw || pw.length < 8)
    return "Password must be at least 8 characters long.";
  if (!/[A-Z]/.test(pw))
    return "Password must include at least 1 uppercase letter.";
  if (!/[a-z]/.test(pw))
    return "Password must include at least 1 lowercase letter.";
  if (!/[0-9]/.test(pw)) return "Password must include at least 1 number.";
  return "";
}

export default function RegisterPage() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState(""); // "YYYY-MM-DD"

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg("First name and last name are required.");
      return;
    }

    if (!dob) {
      setErrorMsg("Date of birth is required.");
      return;
    }

    if (!email.trim() || !password) {
      setErrorMsg("Email and password are required.");
      return;
    }

    const pwErr = validatePassword(password);
    if (pwErr) {
      setErrorMsg(pwErr);
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    try {
      setIsLoading(true);

      await register({
        email: email.trim(),
        password,
        date_of_birth: dob,
        first_name: firstName.trim(),
        last_name: lastName.trim(),
      });

      navigate("/login");
    } catch (err) {
      setErrorMsg(err?.message || "Registration failed.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout>
      {/* Wrapper so we can place a button INSIDE the card area */}
      <div className="relative">
        {/* Top-right Home button (inside the card area) */}
        <div className="absolute right-4 top-4 z-10">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white hover:bg-white/10 transition"
          >
            Home
          </Link>
        </div>

        <AuthCard>
          <AuthHeader
            title="Create your account"
            subtitle="Start new cases, save transcripts, and revisit verdicts."
          />

          <AuthError message={errorMsg} />

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <AuthTextField
                label="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="John"
                autoComplete="given-name"
                disabled={isLoading}
              />
              <AuthTextField
                label="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Doe"
                autoComplete="family-name"
                disabled={isLoading}
              />
            </div>

            <AuthDOBField
              label="Date of birth"
              onChange={setDob}
              disabled={isLoading}
            />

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
              placeholder="Create a password"
              autoComplete="new-password"
              disabled={isLoading}
            />

            <p className="text-xs text-white/55 -mt-2">
              Must be at least{" "}
              <span className="font-medium text-white/75">8 characters</span>{" "}
              and include{" "}
              <span className="font-medium text-white/75">uppercase</span>,{" "}
              <span className="font-medium text-white/75">lowercase</span>, and
              a <span className="font-medium text-white/75">number</span>.
            </p>

            <AuthTextField
              label="Confirm password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              disabled={isLoading}
            />

            <AuthButton type="submit" isLoading={isLoading}>
              Create account
            </AuthButton>
          </form>

          <GoogleOAuthButton disabled={isLoading} label="Sign up with Google" />
          <AuthHelperLinks variant="register" />
        </AuthCard>
      </div>
    </AuthLayout>
  );
}
