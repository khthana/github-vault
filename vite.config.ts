import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** `site`: the public read-only build for GitHub Pages. Any other mode: the local editor. */
export const SITE_MODE = "site";
export const SITE_OUT_DIR = fileURLToPath(new URL("./dist/site", import.meta.url));

export default defineConfig(({ mode }) => {
  const site = mode === SITE_MODE;
  return {
    root: "src/ui",
    // Pages serves a project site under /<repository>/; the deploy workflow passes it in.
    base: site ? process.env.VAULT_BASE || "/" : "/",
    plugins: [react()],
    resolve: {
      // The editor and the site share main.tsx; only the chosen app (and what it imports) is bundled,
      // so the site build contains no editing controls or edit-API code at all.
      alias: { "@app": fileURLToPath(new URL(site ? "./src/ui/SiteApp.tsx" : "./src/ui/App.tsx", import.meta.url)) },
    },
    build: site ? { outDir: SITE_OUT_DIR, emptyOutDir: true } : undefined,
  };
});
