import { createServer } from "node:http";
import { isAbsolute } from "node:path";

import { createAnnouncementApi } from "./announcementApi.js";
import { createFileAnnouncementStore } from "./fileAnnouncementStore.js";

const file = process.env.ANNOUNCEMENTS_FILE;
const adminKey = process.env.ANNOUNCEMENTS_ADMIN_KEY;
if (!file || !isAbsolute(file) || !adminKey || adminKey.length < 24) {
  throw new Error(
    "Set ANNOUNCEMENTS_FILE to an absolute path and ANNOUNCEMENTS_ADMIN_KEY to a random key of at least 24 characters"
  );
}

const port = Number(process.env.ANNOUNCEMENTS_PORT ?? 3075);
const handle = createAnnouncementApi(
  createFileAnnouncementStore(file),
  adminKey
);

createServer((request, response) => {
  if (request.url?.split("?")[0] === "/api/announcements") {
    handle(request, response);
  } else {
    response.writeHead(404).end();
  }
}).listen(port, "127.0.0.1", () => {
  console.info(`Announcements API listening on 127.0.0.1:${port}`);
});
