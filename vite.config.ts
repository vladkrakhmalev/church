import { defineConfig, type Connect, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const redirectEvents: Connect.NextHandleFunction = (
  request,
  response,
  next
) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  if (url.pathname !== "/events") return next();
  response.writeHead(308, { Location: `/events/${url.search}` });
  response.end();
};

const eventsEntry: Plugin = {
  name: "events-directory-entry",
  configureServer(server) {
    server.middlewares.use(redirectEvents);
  },
  configurePreviewServer(server) {
    server.middlewares.use(redirectEvents);
  },
  generateBundle: {
    order: "post",
    handler(_options, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset" || typeof index.source !== "string") {
        this.error("Missing index.html for the /events entry");
      }
      // Static hosts can serve the same React application at /events/.
      this.emitFile({
        type: "asset",
        fileName: "events/index.html",
        source: index.source.replace(
          "<head>",
          '<head>\n    <base href="../" />'
        ),
      });
    },
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), eventsEntry],
  base: "./",
  resolve: {
    alias: {
      "@app": path.resolve(__dirname, "./src/app"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@widgets": path.resolve(__dirname, "./src/widgets"),
      "@features": path.resolve(__dirname, "./src/features"),
      "@entities": path.resolve(__dirname, "./src/entities"),
      "@shared": path.resolve(__dirname, "./src/shared"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            return "vendor";
          }
        },
      },
    },
  },
});
