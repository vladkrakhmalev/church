export const GROUP_MEETINGS = [
  { place: "На Воскресенской", weekday: "Среда", time: "19:00–21:00" },
  { place: "На Минской", weekday: "Четверг", time: "19:00–21:00" },
  { place: "На Набережной", weekday: "Четверг", time: "18:30–20:30" },
] as const;

export const UPCOMING_EVENTS = [
  {
    date: "2026-12-06",
    titles: [
      "Хлебопреломление",
      "Рукоположение Андрея Сапельникова в\u00a0диаконы",
      "Членское собрание",
    ],
  },
  {
    date: "2026-12-13",
    titles: ["День рождения церкви"],
  },
  {
    date: "2026-12-20",
    titles: ["Сестринское собрание"],
  },
] as const;
