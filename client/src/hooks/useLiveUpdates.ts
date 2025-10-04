import { useState, useEffect } from "react";

export function useLiveUpdates<T>(initialData: T, updateInterval: number = 5000): T {
  const [data, setData] = useState<T>(initialData);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        if (Array.isArray(prev)) {
          return prev.map((item: any) => {
            if (item.status === "LIVE" && item.minute !== undefined) {
              return {
                ...item,
                minute: Math.min(item.minute + 1, 90),
                homeScore: Math.random() > 0.95 ? item.homeScore + 1 : item.homeScore,
                awayScore: Math.random() > 0.95 ? item.awayScore + 1 : item.awayScore,
              };
            }
            return item;
          }) as T;
        }
        return prev;
      });
    }, updateInterval);

    return () => clearInterval(interval);
  }, [updateInterval]);

  return data;
}
