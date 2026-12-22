import { useEffect, useState } from "react";
import { loadStats } from "../game/stats";
import type { Stats } from "../game/stats";

export function useStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadStats().then((result) => {
      if (!cancelled) setStats(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const refresh = () => loadStats().then(setStats);

  return { stats, refresh };
}