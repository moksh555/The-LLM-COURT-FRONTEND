import { useEffect, useState } from "react";
import { getMe } from "../services/courtApi";

export default function useCourtUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const me = await getMe();
        if (mounted) setUser(me);
      } catch {
        if (mounted) setUser(null);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const displayName = user
    ? [user.first_name, user.last_name].filter(Boolean).join(" ") ||
      user.email ||
      "User"
    : "User";

  return { user, displayName, loading };
}
