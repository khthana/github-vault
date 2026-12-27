# 09 — GitHub Facts

**What to build:** Every Entry shows its repository's stars, main language, license and last push, with the date they were checked. A scheduled GitHub Actions run refreshes them weekly and redeploys the site. The curator gets them locally through the next Sync.

The facts are generated data, kept in one JSON file apart from the Entry files and written only by the refresh command. The curator's Entries are never touched. Upstream Status comes in ticket 10, but record everything it needs now: current full name, archived and missing flags, and missing folders.

Spec: stories 45–47, 54–59; "GitHub Facts", "GitHub authentication".

**Blocked by:** 01 — Checks gate the deploy; 07 — Draft and save an Entry from Claude Code

**Status:** done

- [x] The refresh records facts for every repository in the Vault, each fetched once even when several Entries share it, and checks in-repo folders
- [x] The file has a stable order, so a refresh with no news changes only the check dates
- [x] "Not found" is recorded as missing; any other failure keeps the previous facts
- [x] When more than a quarter of the repositories fail, nothing is written and the run fails visibly
- [x] The workflow runs weekly and by hand, commits only the facts file, copes with a push made in the meantime, and starts the deploy itself
- [x] Sync never stages the facts file, it never shows as an Unsynced Change, and pulling new facts merges cleanly with local edits
- [x] A dry run against the real GitHub prints what would change and writes nothing; without a token it explains the hourly limit
- [x] Cards and detail views show the facts; an Entry not checked yet looks normal
- [x] Sorting by most stars and by recently active works, with unchecked Entries last
- [x] The MCP tools include the facts
- [x] An unreadable facts file counts as "no facts" with a warning and doesn't block the deploy
- [x] ADR-0004 records the second writer and the return of live GitHub data; the glossary gains "GitHub Facts"; the README covers the refresh
- [x] Automated tests use a fake GitHub source. The dry run is done once by hand and its result noted in the Comments

## Comments

**Dry run against the real GitHub, 2026-12-27.** Read-only; nothing was written.

- With a token: all 157 repositories checked in about a minute and a half. 3 are not found (`JonusNattapong/Notebook-Git-Colab`, `LIDR-academy/lidr-specboot`, `TesslateAI/OpenSail`), 14 were renamed, and 7 are archived. No folder is missing. Ticket 10 marks these in the UI.
- Without a token: it explained the hourly limit at the start, stopped asking when GitHub refused, and ended with an error because more than a quarter could not be checked.
- `affaan-m/everything-claude-code` is now `affaan-m/ECC`, and the Vault has an Entry for each, so correcting the first one's URL will be refused as a duplicate (ticket 10).

**What the tests don't cover, checked by hand.** The workflow's commit step ran in a scratch clone against a bare repository that someone had pushed to in the meantime: it rebased and pushed only the facts file. The site and the editor were checked in headless Chrome at 1200 and 375 px, in light and dark, with the facts of the real Vault and one Entry not checked yet. The workflow itself can only run once it is on `main`; its first run also creates `github-facts.json`, which is not committed here because only the workflow writes it.

**Choices.**

- The date the facts were checked is on the Entry's own page and not on the cards, where it would be the same on nearly all of them.
- An Entry whose repository is not found shows no facts for now, like one not checked yet. Ticket 10 says "not found on GitHub".
- The file also records the topics, for the Tag suggestions in ticket 11. They are left out of what the UI and the MCP tools get, because they are written by strangers (ADR-0003).
- A dry run has its own command, `npm run refresh:dry-run`. With `npm run refresh -- --dry-run`, PowerShell can lose the `--`, and the run would then try to write.
- Only the workflow can write the file. The review showed that a copy written on the curator's machine blocks every later Sync, so `npm run refresh` refuses to run anywhere else.
