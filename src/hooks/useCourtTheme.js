import { useEffect, useState } from "react";

export default function useCourtTheme() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("court_theme");
    return saved ? saved === "dark" : true; // default dark (change if you want)
  });

  useEffect(() => {
    const cls = document.body.classList;

    // remove both, then add current
    cls.remove("bg-black", "bg-white", "text-black", "text-white");
    cls.add(isDark ? "bg-black" : "bg-white");
    cls.add(isDark ? "text-white" : "text-black");

    localStorage.setItem("court_theme", isDark ? "dark" : "light");
  }, [isDark]);

  function toggleTheme() {
    setIsDark((v) => !v);
  }

  return { isDark, toggleTheme };
}
