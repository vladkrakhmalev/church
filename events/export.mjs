import { readFile, writeFile } from "node:fs/promises";
import { embedContent } from "./embed-content.mjs";

const [html, content] = await Promise.all([
  readFile(new URL("dist/index.html", import.meta.url), "utf8"),
  readFile(new URL("content.local.json", import.meta.url), "utf8"),
]);
const output =
  process.argv[2] ?? new URL("arhchurch-events.local.html", import.meta.url);
await writeFile(output, embedContent(html, content), { mode: 0o600 });
