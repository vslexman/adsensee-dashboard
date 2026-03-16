import { useState, useEffect, useCallback } from "react";
import { api } from "../services/api.js";

export function useReports(dateRange) {
  const [reports, setReports] = useState([]);
  const [topUnits, setTopUnits] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReports = useCallback(async () => {
    setLoading(true);
    try {
      const [reportsRes, unitsRes] = await Promise.all([
        api.get(`/api/adsense/reports?start=${dateRange.start}&end=${dateRange.end}`),
        api.get(`/api/adsense/top-units?start=${dateRange.start}&end=${dateRange.end}`),
      ]);
      setReports(reportsRes.data || []);
      setTopUnits(unitsRes.data || []);
    } catch (err) {
      console.error("Failed to fetch reports:", err.message);
    } finally {
      setLoading(false);
    }
  }, [dateRange.start, dateRange.end]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const sync = useCallback(async (range) => {
    setLoading(true);
    try {
      await api.post("/api/adsense/sync", {
        startDate: range.start,
        endDate: range.end,
      });
      await fetchReports();
    } catch (err) {
      console.error("Sync failed:", err.message);
    } finally {
      setLoading(false);
    }
  }, [fetchReports]);

  return { reports, topUnits, loading, sync, refetch: fetchReports };
}
