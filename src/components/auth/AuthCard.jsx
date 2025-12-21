import React from "react";

export default function AuthCard({ children }) {
  return (
    <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white shadow-sm">
      <div className="p-6 sm:p-8">{children}</div>
    </div>
  );
}
