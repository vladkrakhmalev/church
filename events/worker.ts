// eslint-disable-next-line import/extensions -- Module is shared with the Node export script.
import { embedContent } from "./embed-content.mjs";

type Env = {
  EVENTS_USERNAME?: string;
  EVENTS_PASSWORD?: string;
  EVENTS_CONTENT?: string;
  ASSETS: { fetch(request: Request): Promise<Response> };
};

const root = "/events";
const encoder = new TextEncoder();
const challenge = 'Basic realm="Church events", charset="UTF-8"';
const subtle = crypto.subtle as SubtleCrypto & {
  timingSafeEqual(a: ArrayBuffer, b: ArrayBuffer): boolean;
};

async function hasCredentials(request: Request, expected: string) {
  const token = /^basic +([a-z\d+/]+={0,2})$/i.exec(
    request.headers.get("Authorization") ?? ""
  )?.[1];
  if (!token) return false;

  let received: Uint8Array<ArrayBuffer>;
  try {
    received = Uint8Array.from(atob(token), (byte) => byte.charCodeAt(0));
  } catch {
    return false;
  }

  const [presented, configured] = await Promise.all([
    subtle.digest("SHA-256", received),
    subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  return subtle.timingSafeEqual(presented, configured);
}

function privateResponse(response: Response) {
  const result = new Response(response.body, response);
  result.headers.set("Cache-Control", "private, no-store");
  result.headers.set("X-Robots-Tag", "noindex");
  return result;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== root && !url.pathname.startsWith(`${root}/`)) {
      return fetch(request);
    }
    if (url.pathname === root) {
      // Challenge under /events/ so browsers scope cached credentials to this directory.
      return privateResponse(
        new Response(null, {
          status: 308,
          headers: { Location: `${root}/${url.search}` },
        })
      );
    }
    const {
      EVENTS_USERNAME: username,
      EVENTS_PASSWORD: password,
      EVENTS_CONTENT: content,
    } = env;
    if (!username || username.includes(":") || !password || !content) {
      return privateResponse(
        new Response("Presentation unavailable", { status: 503 })
      );
    }
    if (!(await hasCredentials(request, `${username}:${password}`))) {
      return privateResponse(
        new Response("Authentication required", {
          status: 401,
          headers: { "WWW-Authenticate": challenge },
        })
      );
    }

    const { method } = request;
    if (method !== "GET" && method !== "HEAD") {
      return privateResponse(
        new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } })
      );
    }

    const path = url.pathname.slice(root.length);
    if (path === "/content.json") {
      return privateResponse(
        new Response(method === "HEAD" ? null : content, {
          headers: { "Content-Type": "application/json; charset=utf-8" },
        })
      );
    }

    const download = path === "/download";
    url.pathname = path === "/" || download ? "/index.html" : path;
    const asset = await env.ASSETS.fetch(new Request(url, { method }));
    if (url.pathname !== "/index.html" || !asset.ok)
      return privateResponse(asset);

    const headers = new Headers({ "Content-Type": "text/html; charset=utf-8" });
    if (download) {
      headers.set(
        "Content-Disposition",
        'attachment; filename="arhchurch-events.html"'
      );
    }
    const html =
      method === "HEAD" ? null : embedContent(await asset.text(), content);
    return privateResponse(new Response(html, { headers }));
  },
};
