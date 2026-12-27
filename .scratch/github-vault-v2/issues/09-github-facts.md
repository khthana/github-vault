# 09 — GitHub Facts

**What to build:** Every Entry shows its repository's stars, main language, license and last push, with the date they were checked. A scheduled GitHub Actions run refreshes them weekly and redeploys the site. The curator gets them locally through the next Sync.

The facts are generated data, kept in one JSON file apart from the Entry files and written only by the refresh command. The curator's Entries are never touched. Upstream Status comes in ticket 10, but record everything it needs now: current full name, archived and missing flags, and missing folders.

Spec: stories 45–47, 54–59; "GitHub Facts", "GitHub authentication".

**Blocked by:** 01 — Checks gate the deploy; 07 — Draft and save an Entry from Claude Code

**Status:** ready-for-agent

- [ ] The refresh records facts for every repository in the Vault, each fetched once even when several Entries share it, and checks in-repo folders
- [ ] The file has a stable order, so a refresh with no news changes only the check dates
- [ ] "Not found" is recorded as missing; any other failure keeps the previous facts
- [ ] When more than a quarter of the repositories fail, nothing is written and the run fails visibly
- [ ] The workflow runs weekly and by hand, commits only the facts file, copes with a push made in the meantime, and starts the deploy itself
- [ ] Sync never stages the facts file, it never shows as an Unsynced Change, and pulling new facts merges cleanly with local edits
- [ ] A dry run against the real GitHub prints what would change and writes nothing; without a token it explains the hourly limit
- [ ] Cards and detail views show the facts; an Entry not checked yet looks normal
- [ ] Sorting by most stars and by recently active works, with unchecked Entries last
- [ ] The MCP tools include the facts
- [ ] An unreadable facts file counts as "no facts" with a warning and doesn't block the deploy
- [ ] ADR-0004 records the second writer and the return of live GitHub data; the glossary gains "GitHub Facts"; the README covers the refresh
- [ ] Automated tests use a fake GitHub source. The dry run is done once by hand and its result noted in the Comments
