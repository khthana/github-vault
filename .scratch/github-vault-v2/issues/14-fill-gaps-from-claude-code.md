# 14 — Fill gaps from Claude Code

**What to build:** The curator runs one command in Claude Code to work through Entries that lack a Summary, Description or Tags. Claude proposes a batch, the curator approves or corrects it, and Claude saves it and offers the next batch.

Spec: story 20; "MCP server".

**Blocked by:** 08 — Tags

**Status:** ready-for-agent

- [ ] A tool lists Entries with gaps, by kind of gap, with a limit and the total remaining
- [ ] A prompt runs the batches: it shows every proposed change, waits for approval, and saves only what was approved
- [ ] Tags are proposed from the Entry's own Description first, without calling GitHub, and prefer Tags already in use
- [ ] Missing Descriptions and Summaries are drafted from the README, as in ticket 07
- [ ] It only fills gaps and never replaces text the curator wrote
- [ ] It can be stopped at any point and picked up later
- [ ] The README documents the command
- [ ] One batch is tried in a temporary clone
