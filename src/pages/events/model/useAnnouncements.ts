import { useEffect, useState } from "react";

import {
  DEFAULT_ANNOUNCEMENTS,
  requestAnnouncements,
} from "@entities/announcement";

export const useAnnouncements = () => {
  const [snapshot, setSnapshot] = useState(DEFAULT_ANNOUNCEMENTS);

  useEffect(() => {
    let request: AbortController | undefined;
    const refresh = async () => {
      request?.abort();
      const pending = new AbortController();
      request = pending;
      try {
        const loaded = await requestAnnouncements({ signal: pending.signal });
        if (!pending.signal.aborted) setSnapshot(loaded);
      } catch {
        // Keep showing the last available announcements during a network outage.
      }
    };

    refresh();
    const timer = window.setInterval(refresh, 30_000);
    return () => {
      request?.abort();
      window.clearInterval(timer);
    };
  }, []);

  return snapshot.content;
};
