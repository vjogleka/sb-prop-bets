import { useState, useEffect, useCallback, useRef } from 'react';
import CONFIG, { getSheetUrl } from '../config';
import { parseDashboardCSV, assignRanks, groupPropsByTiming, extractPoolStats } from '../utils/csvParser';

export default function useSheetData() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);
  const abortRef = useRef(null);

  const fetchData = useCallback(async () => {
    // Abort any in-flight request
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const url = getSheetUrl(CONFIG.SHEET_DASHBOARD);
      const response = await fetch(url, { signal: controller.signal });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const csvText = await response.text();
      const parsed = parseDashboardCSV(csvText);

      const leaderboard = assignRanks(parsed.leaderboard);
      const propsByTiming = groupPropsByTiming(parsed.props);
      const poolStats = extractPoolStats(parsed.payouts);
      const totalResolved = parsed.props.filter(p => p.resolved).length;
      const totalProps = parsed.props.length;

      setData({
        leaderboard,
        props: parsed.props,
        propsByTiming,
        payouts: parsed.payouts,
        poolStats,
        totalResolved,
        totalProps,
      });
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, CONFIG.POLL_INTERVAL_MS);
    return () => {
      clearInterval(interval);
      if (abortRef.current) abortRef.current.abort();
    };
  }, [fetchData]);

  return { data, error, loading, lastUpdated, refresh: fetchData };
}
