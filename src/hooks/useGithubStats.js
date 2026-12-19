import { useEffect, useState } from "react";

export function useGithubStats(fallbackStats) {
  const [stats, setStats] = useState(fallbackStats);

  useEffect(() => {
    let active = true;
    const url = `${import.meta.env.BASE_URL}github-stats.json`;

    fetch(url, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setStats([
          { label: "Commits", value: data.commits, suffix: "" },
          { label: "Streak", value: data.streak, suffix: data.streak === 1 ? " Day" : " Days" },
          { label: "Repositories", value: data.repos, suffix: "" },
        ]);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return stats;
}