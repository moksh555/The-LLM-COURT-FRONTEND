import React from "react";
import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

export default function AuthHelperLinks({ variant, tone = "dark" }) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "mt-5 text-center text-sm",
        isDark ? "text-white/60" : "text-black/60"
      )}
    >
      {variant === "login" ? (
        <>
          No account yet?{" "}
          <Link
            className={cn(
              "underline underline-offset-4 hover:opacity-85",
              isDark ? "text-white" : "text-black"
            )}
            to="/register"
          >
            Create one
          </Link>
        </>
      ) : (
        <>
          Already have an account?{" "}
          <Link
            className={cn(
              "underline underline-offset-4 hover:opacity-85",
              isDark ? "text-white" : "text-black"
            )}
            to="/login"
          >
            Back to login
          </Link>
        </>
      )}
    </div>
  );
}
