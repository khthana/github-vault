# 09 — One-time import from Notion

**What to build:** The curator runs one command, and the GitHub notes from three Notion databases become Entries in the Vault, with a report to review before Sync. The databases are:
- RAG GitHub
- Claude Code: Coding Tools & Skills (GitHub)
- Claude : Design / Knowledge / Research (Github)

Notion is only read, never changed. See the spec's "Importing from Notion" stories (48–57) and the Notion import implementation decision.

**Blocked by:** 02 — Add an Entry; 04 — Manage Categories

**Status:** done

- [x] Reads rows and each page's Markdown body from the three data sources through the authenticated Notion CLI (`ntn`), read-only
- [x] The Notion source is injected, so the import logic is tested against a fake source
- [x] Field mapping: Name becomes Display Name, URL becomes URL, Text becomes Summary (line breaks become spaces), page body becomes Description, Notion creation date becomes Added Date
- [x] Category mapping: RAG GitHub becomes `RAG`; Claude Code: Coding Tools & Skills becomes `AI-Coding`; Claude : Design / Knowledge / Research becomes `Claude`. Each gets the suffix ` :: <ประเภทย่อย>` when the sub-type is set. Missing Categories are created
- [x] Rows without a URL, or with a non-GitHub URL, are skipped
- [x] A URL pasted twice back-to-back is repaired
- [x] Rows sharing a Repo Slug merge into one Entry:
  - Added Date is the earliest creation date in the group
  - Category comes from the most recently edited row
  - Differing Descriptions are concatenated under headings naming each source row
- [x] Entries are written through a Vault operation `importEntries` (the only path that can set Added Date); existing Entries are never overwritten and are reported as conflicts
- [x] A Markdown import report lists merged, skipped, repaired and conflicting rows; it is not a Vault data file
- [x] After the import, the editor shows the imported Entries and they appear as Unsynced Changes

## Comments

- How to run it: `npm run import:notion`. It reads the three databases through `ntn` (search, query and `pages get` only; nothing is written to Notion), then writes `notion-import-report.md`, which is git-ignored.
  - It finds the databases by title, so no Notion IDs live in the public repo.
  - It retries with backoff when Notion rate-limits.
- Tests: `importFromNotion(source, vault, {timeZone})` is tested against a fake source and a real temp Vault (15 tests).
- `importEntries(entriesToImport)` is the Vault operation:
  - It returns one outcome per Entry to import (imported or conflict) and the Categories it created.
  - It checks everything before writing anything.
- Decisions the spec left open:
  - Added Date is the creation day in the machine's time zone.
  - Display Name, URL and Summary come from the most recently edited row, like Category. Names and Texts of other rows that differ are listed under "not kept" in the report.
  - Summaries over 300 characters are cut and listed under "Summaries shortened".
  - A doubled URL is repaired only when both copies point at the same repository.
  - Page bodies that Notion returns incomplete are listed for checking by hand.
- Trial run against the real workspace, in a temporary clone: 177 rows were read.
  - 154 Entries were imported; 8 of them were merged from several rows.
  - 4 URLs were repaired and 12 rows were skipped (11 with no URL, 1 Hugging Face link).
  - 3 conflicts: the 3 Entries already in the Vault.
  - Validation passed with 157 Entries.
  - One skipped row ("React Doctor") has `# ` before its URL in Notion. Fix it there, or add the Entry by hand.
