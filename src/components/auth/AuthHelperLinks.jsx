import React from "react";
import { Link } from "react-router-dom";

export default function AuthHelperLinks({ variant }) {
  return (
    <div className="mt-5 text-center text-sm text-black/60">
      {variant === "login" ? (
        <>
          No account yet?{" "}
          <Link
            className="text-black underline underline-offset-4 hover:opacity-80"
            to="/register"
          >
            Create one
          </Link>
        </>
      ) : (
        <>
          Already have an account?{" "}
          <Link
            className="text-black underline underline-offset-4 hover:opacity-80"
            to="/login"
          >
            Back to login
          </Link>
        </>
      )}
    </div>
  );
}
