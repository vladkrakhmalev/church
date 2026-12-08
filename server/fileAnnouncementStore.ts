import { randomUUID } from "node:crypto";
import { readFile, rename, rm, writeFile } from "node:fs/promises";

import {
  type AnnouncementStore,
  parseStoredAnnouncements,
} from "./announcementStore.js";

export const createFileAnnouncementStore = (
  file: string
): AnnouncementStore => {
  const read = async () => {
    try {
      return parseStoredAnnouncements(await readFile(file, "utf8"));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw error;
    }
  };

  let pending = Promise.resolve();
  return {
    read,
    write: (snapshot, previousRevision) => {
      const result = pending.then(async () => {
        const current = await read();
        if ((current?.revision ?? null) !== previousRevision) return false;

        const temporaryFile = `${file}.${randomUUID()}.tmp`;
        try {
          await writeFile(temporaryFile, JSON.stringify(snapshot), {
            mode: 0o600,
          });
          await rename(temporaryFile, file);
          return true;
        } finally {
          await rm(temporaryFile, { force: true });
        }
      });
      pending = result.then(
        () => undefined,
        () => undefined
      );
      return result;
    },
  };
};
