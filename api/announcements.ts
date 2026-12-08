import { BlobPreconditionFailedError, get, put } from "@vercel/blob";

import { createAnnouncementApi } from "../server/announcementApi.js";
import {
  type AnnouncementStore,
  parseStoredAnnouncements,
} from "../server/announcementStore.js";

const pathname = "church/announcements.json";

const readBlob = async () => {
  const result = await get(pathname, { access: "private", useCache: false });
  if (result?.statusCode !== 200) return null;
  return {
    snapshot: parseStoredAnnouncements(
      await new Response(result.stream).text()
    ),
    etag: result.blob.etag,
  };
};

const store: AnnouncementStore = {
  read: async () => (await readBlob())?.snapshot ?? null,
  write: async (snapshot, previousRevision) => {
    const current = await readBlob();
    if ((current?.snapshot.revision ?? null) !== previousRevision) return false;
    try {
      await put(pathname, JSON.stringify(snapshot), {
        access: "private",
        contentType: "application/json",
        allowOverwrite: Boolean(current),
        ifMatch: current?.etag,
      });
      return true;
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) {
        return false;
      }
      // A concurrent first write has no ETag to match.
      if (!current && (await readBlob())) return false;
      throw error;
    }
  },
};

const hasStore = Boolean(
  process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID
);

export default createAnnouncementApi(
  hasStore ? store : null,
  process.env.ANNOUNCEMENTS_ADMIN_KEY
);
