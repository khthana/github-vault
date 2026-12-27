# 11 — Tag upkeep

**What to build:** The curator sees every Tag with its Entry count, and can rename a Tag, merge it into another, or remove it from all Entries, each in one action. The Entry form also suggests the repository's GitHub topics when they are known.

Spec: stories 31, 36, 37; "Tags".

**Blocked by:** 08 — Tags; 09 — GitHub Facts

**Status:** ready-for-agent

- [ ] The editor lists all Tags with counts
- [ ] Renaming a Tag updates every Entry that has it; the new name is put in normal form
- [ ] Renaming to a Tag already in use merges them, after the UI says how many Entries are affected; no Entry ends up with the Tag twice
- [ ] Removing a Tag asks for confirmation, then removes it from every Entry
- [ ] A failure part-way leaves a valid Vault, and running it again finishes the job
- [ ] Every change is an ordinary Unsynced Change
- [ ] The form offers GitHub topics not already on the Entry; nothing is added without a click
- [ ] None of this is offered on the public site or through the MCP server
