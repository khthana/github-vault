# 09 — One-time import from Notion

**What to build:** The curator runs one command, and the GitHub notes from three Notion databases become Entries in the Vault, with a report to review before Sync. The databases are:
- RAG GitHub
- Claude Code: Coding Tools & Skills (GitHub)
- Claude : Design / Knowledge / Research (Github)

Notion is only read, never changed. See the spec's "Importing from Notion" stories (48–57) and the Notion import implementation decision.

**Blocked by:** 02 — Add an Entry; 04 — Manage Categories

**Status:** ready-for-agent

- [ ] Reads rows and each page's Markdown body from the three data sources through the authenticated Notion CLI (`ntn`), read-only
- [ ] The Notion source is injected, so the import logic is tested against a fake source
- [ ] Field mapping: Name becomes Display Name, URL becomes URL, Text becomes Summary (line breaks become spaces), page body becomes Description, Notion creation date becomes Added Date
- [ ] Category mapping: RAG GitHub becomes `RAG`; Claude Code: Coding Tools & Skills becomes `AI-Coding`; Claude : Design / Knowledge / Research becomes `Claude`. Each gets the suffix ` :: <ประเภทย่อย>` when the sub-type is set. Missing Categories are created
- [ ] Rows without a URL, or with a non-GitHub URL, are skipped
- [ ] A URL pasted twice back-to-back is repaired
- [ ] Rows sharing a Repo Slug merge into one Entry:
  - Added Date is the earliest creation date in the group
  - Category comes from the most recently edited row
  - Differing Descriptions are concatenated under headings naming each source row
- [ ] Entries are written through a Vault operation `importEntries` (the only path that can set Added Date); existing Entries are never overwritten and are reported as conflicts
- [ ] A Markdown import report lists merged, skipped, repaired and conflicting rows; it is not a Vault data file
- [ ] After the import, the editor shows the imported Entries and they appear as Unsynced Changes
