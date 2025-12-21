import React, { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_BASE_URL;

async function me() {
  const res = await fetch(`${BASE_URL}/court/user/information/me`, {
    method: "GET",
    credentials: "include",
  });

  if (!res.ok) throw new Error("Unauthorized");
  return res.json();
}

export default function RequireAuth({ children }) {
  const location = useLocation();
  const [status, setStatus] = useState("loading"); // loading | authed | guest

  useEffect(() => {
    let alive = true;

    (async () => {
      try {
        await me();
        if (alive) setStatus("authed");
      } catch {
        if (alive) setStatus("guest");
      }
    })();

    return () => {
      alive = false;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-white text-black flex items-center justify-center">
        <div className="text-sm text-black/60">Checking session…</div>
      </div>
    );
  }

  if (status === "guest") {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}
