# 13 — Related Entries

**What to build:** An Entry's detail view lists up to five Related Entries, each with the reason, so that the curator can compare alternatives. Claude Code gets the same list when it reads an Entry.

Signals, strongest first:
1. One Description links to the other's repository, in either direction.
2. Same repository, different folder.
3. Shared Tags, weighted by how rare each Tag is.

A shared Category only breaks ties.

Spec: stories 5, 39–44; "Related Entries".

**Blocked by:** 08 — Tags; 12 — The site loads the list first

**Status:** ready-for-agent

- [ ] Each signal relates Entries in the order above, and a link works in both directions
- [ ] A link to a sub-page of a repository (e.g. its issues) counts; a repository whose name merely starts the same does not
- [ ] Sharing one rare Tag ranks above sharing one common Tag
- [ ] A shared Category alone never relates two Entries
- [ ] Each Related Entry shows its reason, e.g. "linked from the Description" or the shared Tags
- [ ] The section is left out when there are none
- [ ] On the public site the list is worked out at build time and shows before the Descriptions load
- [ ] The MCP tool that reads an Entry includes them
- [ ] The glossary gains "Related Entry"
