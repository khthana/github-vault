# 14 — Fill gaps from Claude Code

**What to build:** The curator runs one command in Claude Code to work through Entries that lack a Summary, Description or Tags. Claude proposes a batch, the curator approves or corrects it, and Claude saves it and offers the next batch.

Spec: story 20; "MCP server".

**Blocked by:** 08 — Tags

**Status:** done

- [x] A tool lists Entries with gaps, by kind of gap, with a limit and the total remaining
- [x] A prompt runs the batches: it shows every proposed change, waits for approval, and saves only what was approved
- [x] Tags are proposed from the Entry's own Description first, without calling GitHub, and prefer Tags already in use
- [x] Missing Descriptions and Summaries are drafted from the README, as in ticket 07
- [x] It only fills gaps and never replaces text the curator wrote
- [x] It can be stopped at any point and picked up later
- [x] The README documents the command
- [x] One batch is tried in a temporary clone

## Comments

- The command is `/mcp__github-vault__fill_gaps`, optionally followed by `summary`, `description` or `tags`. The tools are `list_gaps` and `fill_empty_fields`.
- "Never replaces text the curator wrote" is enforced, not only asked for: `fill_empty_fields` refuses a field that has something in it, and then saves nothing of the batch. ADR-0003 records why this is a tool of its own.
- Nothing remembers what the curator turned down. Within a session Claude tells `list_gaps` to skip those Entries; a later run offers them again.
- **Gap** is a new term in the glossary.
- Tried with real Claude Code sessions in temporary clones. One batch of Tags: skipping one Entry and correcting another were followed, 8 Entries were saved, the next batch left out the skipped one, and stopping saved nothing more.
- Also tried, after the review: one batch of Descriptions, approving one of the two and turning the other down, and one of Summaries (all four). The Description saved is exactly the text that was shown, and the one turned down didn't come back in the next batch.
