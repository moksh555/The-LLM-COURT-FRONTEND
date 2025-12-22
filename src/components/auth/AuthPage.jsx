import React from "react";
import AuthLayout from "./AuthLayout";
import AuthCard from "./AuthCard";
import AuthHeader from "./AuthHeader";
import AuthError from "./AuthError";
import AuthHelperLinks from "./AuthHelperLinks";

export default function AuthPage({
  tone = "dark",
  title,
  subtitle,
  errorMsg,
  onSubmit,
  footerVariant, // "login" | "register"
  children,
}) {
  return (
    <AuthLayout tone={tone}>
      <AuthCard tone={tone}>
        <AuthHeader tone={tone} title={title} subtitle={subtitle} />
        <AuthError tone={tone} message={errorMsg} />

        <form onSubmit={onSubmit} className="space-y-4">
          {children}
        </form>

        <AuthHelperLinks tone={tone} variant={footerVariant} />
      </AuthCard>
    </AuthLayout>
  );
}
