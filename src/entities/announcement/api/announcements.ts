import type { AnnouncementSnapshot } from "../model/content";

export const ANNOUNCEMENTS_ENDPOINT = "/api/announcements";

export const requestAnnouncements = async (
  options?: RequestInit
): Promise<AnnouncementSnapshot> => {
  const response = await fetch(ANNOUNCEMENTS_ENDPOINT, {
    ...options,
    cache: "no-store",
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
};
