/**
 * `npm run build:site`: the public read-only site for GitHub Pages. Builds the snapshot first, so
 * invalid data fails the build before anything is produced; then the read-only UI; then writes the
 * snapshot next to it. Set VAULT_BASE (e.g. "/github-vault/") for a Pages project site.
 */
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { build } from "vite";
import { SNAPSHOT_FILE } from "../vault/shared";
import { openVault, VaultError } from "../vault/vault";
import { SITE_MODE, SITE_OUT_DIR } from "../../vite.config";
import { reportProblems } from "./report";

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

await build({ mode: SITE_MODE, logLevel: "warn" });
await writeFile(join(SITE_OUT_DIR, SNAPSHOT_FILE), JSON.stringify(snapshot));
console.log(`Built the read-only site in ${SITE_OUT_DIR}: ${snapshot.entries.length} Entries.`);
