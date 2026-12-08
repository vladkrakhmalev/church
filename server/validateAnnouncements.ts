import {
  ANNOUNCEMENT_LIMITS,
  WEEKDAYS,
  type AnnouncementSnapshot,
} from "../src/entities/announcement/model/content.js";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const cleanText = (value: unknown, maxLength: number) =>
  typeof value === "string" && value.trim().length <= maxLength
    ? value.trim()
    : "";

const isDate = (value: unknown): value is string =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) &&
  new Date(value).toISOString().slice(0, 10) === value;

export const parseAnnouncements = (
  value: unknown
): AnnouncementSnapshot | null => {
  if (!isRecord(value) || !isRecord(value.content)) return null;
  const { revision, content } = value;
  const { groups, events } = content;
  if (
    (revision !== null && typeof revision !== "string") ||
    !Array.isArray(groups) ||
    groups.length > ANNOUNCEMENT_LIMITS.groups ||
    !Array.isArray(events) ||
    events.length > ANNOUNCEMENT_LIMITS.events
  ) {
    return null;
  }

  const normalizedGroups = [];
  for (const group of groups) {
    if (!isRecord(group)) return null;
    const { weekday } = group;
    const place = cleanText(group.place, ANNOUNCEMENT_LIMITS.place);
    const time = cleanText(group.time, ANNOUNCEMENT_LIMITS.time);
    if (!place || !time || !WEEKDAYS.some((day) => day === weekday)) {
      return null;
    }
    normalizedGroups.push({ place, weekday: String(weekday), time });
  }

  const normalizedEvents = [];
  for (const event of events) {
    if (!isRecord(event) || !isDate(event.date)) return null;
    const title = cleanText(event.title, ANNOUNCEMENT_LIMITS.title);
    if (!title) return null;
    normalizedEvents.push({ date: event.date, title });
  }

  return {
    revision,
    content: { groups: normalizedGroups, events: normalizedEvents },
  };
};
