import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";

import { DEFAULT_ANNOUNCEMENTS } from "../src/entities/announcement/model/content.ts";
import type { AnnouncementStore } from "./announcementStore.ts";
import { parseAnnouncements } from "./validateAnnouncements.ts";

const MAX_BODY_BYTES = 64 * 1024;

const readBody = async (request: IncomingMessage): Promise<string | null> => {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    const bytes = Buffer.from(chunk);
    size += bytes.length;
    if (size > MAX_BODY_BYTES) {
      request.resume();
      return null;
    }
    chunks.push(bytes);
  }
  return Buffer.concat(chunks).toString("utf8");
};

const digest = (value: string) => createHash("sha256").update(value).digest();

export const createAnnouncementApi = (
  store: AnnouncementStore | null,
  adminKey: string | undefined
) => {
  const expected =
    adminKey && adminKey.length >= 24 ? digest(`Bearer ${adminKey}`) : null;

  return async (request: IncomingMessage, response: ServerResponse) => {
    const respond = (status: number, body: unknown) => {
      response.writeHead(status, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      });
      response.end(JSON.stringify(body));
    };

    try {
      const { method } = request;
      if (method === "GET") {
        respond(200, (await store?.read()) ?? DEFAULT_ANNOUNCEMENTS);
        return;
      }
      if (method !== "POST" && method !== "PUT") {
        response.setHeader("Allow", "GET, POST, PUT");
        respond(405, { error: "method" });
        return;
      }
      if (!expected || !store) {
        respond(503, { error: "unavailable" });
        return;
      }
      if (
        !timingSafeEqual(expected, digest(request.headers.authorization ?? ""))
      ) {
        respond(401, { error: "unauthorized" });
        return;
      }
      if (method === "POST") {
        respond(200, (await store.read()) ?? DEFAULT_ANNOUNCEMENTS);
        return;
      }
      if (
        request.headers["content-type"]?.split(";")[0] !== "application/json"
      ) {
        respond(415, { error: "content-type" });
        return;
      }
      const raw = await readBody(request);
      if (raw === null) {
        respond(413, { error: "size" });
        return;
      }
      let parsed: unknown;
      try {
        parsed = JSON.parse(raw);
      } catch {
        respond(400, { error: "invalid" });
        return;
      }
      const submitted = parseAnnouncements(parsed);
      if (!submitted) {
        respond(400, { error: "invalid" });
        return;
      }
      const snapshot = { ...submitted, revision: randomUUID() };
      if (!(await store.write(snapshot, submitted.revision))) {
        respond(409, { error: "conflict" });
        return;
      }
      respond(200, snapshot);
    } catch {
      console.error("Announcements API could not read or write content");
      respond(500, { error: "storage" });
    }
  };
};
