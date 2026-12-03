/**
 * `npm run import:notion`: the one-time import of GitHub notes from Notion into this Vault.
 * Writes Entries (as Unsynced Changes) and a report to review before Sync.
 */
import { writeFile } from "node:fs/promises";
import { openVault } from "../vault/vault";
import { CATEGORY_PREFIXES, importFromNotion, renderReport } from "./importFromNotion";
import { ntnSource } from "./ntnSource";

/** Kept out of git (.gitignore): it holds the curator's notes and is not Vault data. */
const REPORT_FILE = "notion-import-report.md";

const source = ntnSource(Object.keys(CATEGORY_PREFIXES), (message) => console.log(message));
const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const report = await importFromNotion(source, openVault(process.cwd()), { timeZone });
await writeFile(REPORT_FILE, renderReport(report));

console.log(
  [
    `Imported ${report.imported.length} Entries (${report.merged.length} merged from several rows).`,
    `Repaired ${report.repaired.length}, skipped ${report.skipped.length}, conflicts ${report.conflicts.length}, incomplete Descriptions ${report.incomplete.length}.`,
    `Review ${REPORT_FILE}, then Sync from the editor.`,
  ].join("\n"),
);
