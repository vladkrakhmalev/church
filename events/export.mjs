import { copyFile } from "node:fs/promises";

const output =
  process.argv[2] ?? new URL("arhchurch-events.local.html", import.meta.url);
await copyFile(new URL("dist/index.html", import.meta.url), output);
