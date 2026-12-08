import type { UpcomingEvent } from "@entities/announcement";

const todayInArkhangelsk = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Moscow",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const ROWS_PER_SLIDE = 3;

export const slidePages = <T>(rows: T[]): T[][] =>
  Array.from({ length: Math.ceil(rows.length / ROWS_PER_SLIDE) }, (_, page) =>
    rows.slice(page * ROWS_PER_SLIDE, (page + 1) * ROWS_PER_SLIDE)
  );

export const upcomingPages = (events: UpcomingEvent[], now = new Date()) => {
  const today = todayInArkhangelsk.format(now);
  const upcoming = events
    .filter(({ date }) => date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  return slidePages(upcoming).map((page) => {
    const byDate = new Map<string, string[]>();
    page.forEach(({ date, title }) => {
      const titles = byDate.get(date);
      if (titles) titles.push(title);
      else byDate.set(date, [title]);
    });
    return Array.from(byDate, ([date, titles]) => ({ date, titles }));
  });
};
