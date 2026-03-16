import { useState, useEffect, useCallback } from "react";
import { api } from "../services/api.js";

export function useInsights() {
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/api/insights/latest")
      .then((res) => setInsight(res.data))
      .catch(() => {});
  }, []);

  const generate = useCallback(async (dateRange) => {
    setLoading(true);
    try {
      const res = await api.post("/api/insights/generate", {
        startDate: dateRange.start,
        endDate: dateRange.end,
      });
      setInsight(res.data);
    } catch (err) {
      console.error("Insight generation failed:", err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { insight, loading, generate };
}
