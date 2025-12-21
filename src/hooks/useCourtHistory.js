import { useCallback, useState } from "react";
import { getChatHistory } from "../services/courtApi";

export default function useCourtHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const resp = await getChatHistory();
      setHistory(resp?.chat_history || []);
    } finally {
      setLoading(false);
    }
  }, []);

  return { history, loading, refresh };
}
