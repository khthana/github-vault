# 08 — Tags

**What to build:** An Entry can have any number of Tags, or none. The curator adds them in the form or through Claude Code, clicks one to see every Entry that has it across Categories, and combines Tags with search, Category and sort. Tags appear on cards and detail views, on the public site too.

- **Storage:** an optional list in the frontmatter, left out when empty.
- **Normal form:** trimmed, NFKC, lowercased, inner spaces become hyphens, a leading `#` dropped, duplicates removed, order kept. Any script is allowed, up to 40 characters per Tag.

Spec: stories 3, 4, 6, 11, 29, 30, 32–35, 38; "Tags".

**Blocked by:** 07 — Draft and save an Entry from Claude Code

**Status:** done

- [x] Tags can be set when adding and editing an Entry, and are saved in normal form
- [x] Untagged Entries are not rewritten, and editing one adds no empty Tag field
- [x] A hand-edited Tag that is repeated or not in normal form is a Validation Problem naming the file
- [x] The form suggests Tags already in use
- [x] Clicking a Tag filters by it; several Tags narrow the list; active Tags are visible and can be removed
- [x] Links carry the chosen Tags, and earlier links still work
- [x] Search matches Tags, ranked after the name and before the Summary
- [x] The MCP search tool filters by Tag, results and Entries show Tags, the add and edit tools accept them, Tags are listed with counts, and the draft prompt proposes them, preferring ones in use
- [x] The glossary gains "Tag", kept distinct from Category
- [x] Usable by keyboard and at phone width

## Comments

- **Normal form differs from plain NFKC in one way:** NFKC takes Thai SARA AM (ำ) apart into two characters that look the same but are not what a keyboard types. It is put back together, and so is its Lao counterpart, or a hand-typed `ทำงาน` would be a Validation Problem that nobody could see.
- On a card, a click on a Tag narrows the current list, and a second click undoes it. On an Entry's detail view it opens every Entry with that Tag, in all Categories and without the search.
- A Tag the form is still holding as typed text is saved too.
- An untidy hand-edited Tag is still read in normal form, so spelling doesn't split it in the editor while it waits to be fixed.
- Tags are listed by their own MCP tool, `list_tags`. An unknown Tag in a search finds nothing and is not an error, since there is no list of allowed Tags.
- Checked in headless Chrome with a copy of the real Vault: filtering, Back, removing and adding by keyboard, a v1 link, and no sideways scrolling at 375 px.
- Saving all 158 Entries unchanged rewrites 3 files, which were written without quotes. The code before this ticket rewrites the same 3.
- The site now asks GitHub whether the snapshot changed on every visit. Otherwise a visitor from just before a deploy could get the new page with the old data, which showed as a blank page.
- Searching ranks a match in the owner's name above a match in a Tag, because the Repo Slug counts as part of the name.
