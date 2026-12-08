export type GroupMeeting = { place: string; weekday: string; time: string };
export type UpcomingEvent = { date: string; title: string };

export type AnnouncementContent = {
  groups: GroupMeeting[];
  events: UpcomingEvent[];
};

export type AnnouncementSnapshot = {
  revision: string | null;
  content: AnnouncementContent;
};

export const WEEKDAYS = [
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
  "Воскресенье",
] as const;

export const ANNOUNCEMENT_LIMITS = {
  groups: 24,
  events: 60,
  place: 64,
  time: 32,
  title: 120,
} as const;

export const DEFAULT_ANNOUNCEMENTS: AnnouncementSnapshot = {
  revision: null,
  content: {
    groups: [
      { place: "На Воскресенской", weekday: "Среда", time: "19:00–21:00" },
      { place: "На Минской", weekday: "Четверг", time: "19:00–21:00" },
      { place: "На Набережной", weekday: "Четверг", time: "18:30–20:30" },
    ],
    events: [
      { date: "2026-12-06", title: "Хлебопреломление" },
      {
        date: "2026-12-06",
        title: "Рукоположение Андрея Сапельникова в\u00a0диаконы",
      },
      { date: "2026-12-06", title: "Членское собрание" },
      { date: "2026-12-13", title: "День рождения церкви" },
      { date: "2026-12-20", title: "Сестринское собрание" },
    ],
  },
};
