// src/components/auth/GoogleOAuthButton.jsx
import React from "react";
import AuthButton from "./AuthButton";
import { startGoogleOAuth } from "../../services/authApi"; // adjust path if your folder differs

function googleSvg() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path d="M44.5 20H24v8.5h11.8C34.6 33.7 30 36.8 24 36.8c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.5 0 6.4 1.3 8.7 3.4l6-6C35.1 4.9 29.9 2.8 24 2.8 12.4 2.8 3 12.2 3 23.8S12.4 44.8 24 44.8c11.3 0 20.5-8.2 20.5-21 0-1.3-.1-2.3-.3-3.8z" />
    </svg>
  );
}

export default function GoogleOAuthButton({
  disabled = false,
  tone,
  className = "",
  label = "Continue with Google",
}) {
  const onGoogle = () => {
    // Modular: authApi handles the GET + redirect flow
    startGoogleOAuth();
  };

  return (
    <div className={className}>
      <div className="my-4 flex items-center gap-3">
        <div className="h-px w-full bg-white/10" />
        <span className="text-xs text-white/50">or</span>
        <div className="h-px w-full bg-white/10" />
      </div>

      <AuthButton
        type="button"
        tone={tone}
        disabled={disabled}
        onClick={onGoogle}
      >
        <span className="flex items-center justify-center gap-2">
          {googleSvg()}
          {label}
        </span>
      </AuthButton>
    </div>
  );
}
