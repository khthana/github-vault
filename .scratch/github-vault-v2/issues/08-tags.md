# 08 — Tags

**What to build:** An Entry can have any number of Tags, or none. The curator adds them in the form or through Claude Code, clicks one to see every Entry that has it across Categories, and combines Tags with search, Category and sort. Tags appear on cards and detail views, on the public site too.

- **Storage:** an optional list in the frontmatter, left out when empty.
- **Normal form:** trimmed, NFKC, lowercased, inner spaces become hyphens, a leading `#` dropped, duplicates removed, order kept. Any script is allowed, up to 40 characters per Tag.

Spec: stories 3, 4, 6, 11, 29, 30, 32–35, 38; "Tags".

**Blocked by:** 07 — Draft and save an Entry from Claude Code

**Status:** ready-for-agent

- [ ] Tags can be set when adding and editing an Entry, and are saved in normal form
- [ ] Untagged Entries are not rewritten, and editing one adds no empty Tag field
- [ ] A hand-edited Tag that is repeated or not in normal form is a Validation Problem naming the file
- [ ] The form suggests Tags already in use
- [ ] Clicking a Tag filters by it; several Tags narrow the list; active Tags are visible and can be removed
- [ ] Links carry the chosen Tags, and earlier links still work
- [ ] Search matches Tags, ranked after the name and before the Summary
- [ ] The MCP search tool filters by Tag, results and Entries show Tags, the add and edit tools accept them, Tags are listed with counts, and the draft prompt proposes them, preferring ones in use
- [ ] The glossary gains "Tag", kept distinct from Category
- [ ] Usable by keyboard and at phone width
