import { useEffect, useState } from "react";

export const SERVICE_START_HOUR = 11;

const churchClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Moscow",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

const secondsUntilService = (): number | null => {
  const { weekday, hour, minute, second } = Object.fromEntries(
    churchClock
      .formatToParts(Date.now())
      .map(({ type, value }) => [type, value])
  );
  if (weekday !== "Sun" || Number(hour) !== SERVICE_START_HOUR - 1) return null;
  return 3600 - Number(minute) * 60 - Number(second);
};

export const useServiceCountdown = (): number | null => {
  const [remaining, setRemaining] = useState(secondsUntilService);

  useEffect(() => {
    const update = () => setRemaining(secondsUntilService());
    // Re-read the wall clock after leaving an inactive tab.
    document.addEventListener("visibilitychange", update);
    const timer = window.setInterval(update, 250);
    return () => {
      document.removeEventListener("visibilitychange", update);
      window.clearInterval(timer);
    };
  }, []);

  return remaining;
};
