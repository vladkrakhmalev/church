import type { AnnouncementSnapshot } from "../src/entities/announcement/model/content.ts";
import { parseAnnouncements } from "./validateAnnouncements.ts";

export type AnnouncementStore = {
  read: () => Promise<AnnouncementSnapshot | null>;
  write: (
    snapshot: AnnouncementSnapshot,
    previousRevision: AnnouncementSnapshot["revision"]
  ) => Promise<boolean>;
};

export const parseStoredAnnouncements = (json: string) => {
  const snapshot = parseAnnouncements(JSON.parse(json));
  if (!snapshot?.revision) throw new Error("Invalid stored announcements");
  return snapshot;
};
