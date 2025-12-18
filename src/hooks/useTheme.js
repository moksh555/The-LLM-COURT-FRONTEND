import { useEffect, useMemo, useState } from "react";

export default function useTheme() {
  const prefersDark = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia?.("(prefers-color-scheme: dark)")?.matches ?? false
    );
  }, []);

  const [isDark, setIsDark] = useState(prefersDark);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [isDark]);

  const toggleTheme = () => setIsDark((v) => !v);

  return { isDark, toggleTheme };
}
