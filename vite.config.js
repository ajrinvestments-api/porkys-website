import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import { renderPage } from "./src/render.js";
import { site } from "./site.config.js";

function siteHtmlPlugin() {
  return {
    name: "porkys-site-html",
    transformIndexHtml(html, ctx) {
      const filename = ctx?.filename || "";
      const path = ctx?.path || "";
      const isHome = filename.endsWith("index.html") || path === "/" || path === "/index.html";
      if (!isHome) return html;
      const includeOgImage = existsSync(resolve("public/og.jpg"));
      return renderPage(site, { includeOgImage });
    },
  };
}

export default defineConfig({
  plugins: [siteHtmlPlugin()],
  appType: "mpa",
  build: {
    rollupOptions: {
      input: {
        main: resolve("index.html"),
        signup: resolve("signup.html"),
        redeem: resolve("redeem.html"),
      },
    },
  },
});
