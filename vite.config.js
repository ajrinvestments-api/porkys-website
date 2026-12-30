import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import { renderPage } from "./src/render.js";
import { site } from "./site.config.js";

function siteHtmlPlugin() {
  return {
    name: "porkys-site-html",
    transformIndexHtml() {
      const includeOgImage = existsSync(resolve("public/og.jpg"));
      return renderPage(site, { includeOgImage });
    },
  };
}

export default defineConfig({
  plugins: [siteHtmlPlugin()],
  appType: "mpa",
});
