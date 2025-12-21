import React from "react";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen w-full bg-white text-black">
      <div className="min-h-screen flex items-center justify-center p-6">
        {children}
      </div>
    </div>
  );
}
