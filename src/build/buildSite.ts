/**
 * `npm run build:site`: the public read-only site for GitHub Pages. Builds the Snapshot first, so
 * invalid data fails the build before anything is produced; then the read-only UI; then writes the
 * Snapshot files next to it. VAULT_SITE_URL is the address the site will have, which the deploy workflow
 * passes in; without it, the site is for the root of any address, and has no Atom feed and no preview image.
 */
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { build } from "vite";
import { atomFeed, FEED_FILE } from "../vault/feed";
import { LISTING_FILE } from "../vault/shared";
import { openVault, VaultError } from "../vault/vault";
import { SITE_MODE, SITE_OUT_DIR } from "../../vite.config";
import { reportProblems } from "./report";
import { siteHead, siteUrlFrom } from "./siteHead";

const siteUrl = siteUrlFrom(process.env.VAULT_SITE_URL);

const vault = openVault(process.cwd());
let snapshot;
try {
  snapshot = await vault.buildSnapshot();
} catch (e) {
  if (e instanceof VaultError && e.code === "invalid-vault") {
    reportProblems(e.details.problems ?? []);
    process.exit(1);
  }
  throw e;
}

await build({
  mode: SITE_MODE,
  logLevel: "warn",
  // Pages serves a project site under /<repository>/.
  base: siteUrl ? new URL(siteUrl).pathname : "/",
  plugins: siteUrl ? [{ name: "site-head", transformIndexHtml: () => siteHead(siteUrl) }] : [],
});
const { listing, descriptions } = snapshot;
await writeFile(join(SITE_OUT_DIR, LISTING_FILE), JSON.stringify(listing));
await writeFile(join(SITE_OUT_DIR, listing.descriptionsFile), JSON.stringify(descriptions));
if (siteUrl) await writeFile(join(SITE_OUT_DIR, FEED_FILE), atomFeed(listing.entries, siteUrl));
console.log(`Built the read-only site in ${SITE_OUT_DIR}: ${listing.entries.length} Entries.`);
