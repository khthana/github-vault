# 11 — Tag upkeep

**What to build:** The curator sees every Tag with its Entry count, and can rename a Tag, merge it into another, or remove it from all Entries, each in one action. The Entry form also suggests the repository's GitHub topics when they are known.

Spec: stories 31, 36, 37; "Tags".

**Blocked by:** 08 — Tags; 09 — GitHub Facts

**Status:** done

- [x] The editor lists all Tags with counts
- [x] Renaming a Tag updates every Entry that has it; the new name is put in normal form
- [x] Renaming to a Tag already in use merges them, after the UI says how many Entries are affected; no Entry ends up with the Tag twice
- [x] Removing a Tag asks for confirmation, then removes it from every Entry
- [x] A failure part-way leaves a valid Vault, and running it again finishes the job
- [x] Every change is an ordinary Unsynced Change
- [x] The form offers GitHub topics not already on the Entry; nothing is added without a click
- [x] None of this is offered on the public site or through the MCP server

## Comments

**What the tests don't cover, checked by hand.** On a scratch copy of the Vault with made-up Tags, in headless Chrome at 1200 and 375 px, in light and dark: the list with counts, renaming, merging, removing, cancelling, and the topic suggestions in the add and edit forms. In the Entry files only the lines of the Tags changed. The public site's files hold neither the Tag list, its API calls nor any topics. The real Entries were not touched.

**Choices.**

- Merging is renaming to a Tag already in use, so there is one form for both. While the new name is typed, it says how the name will be written and how many Entries change, and the button reads "Merge" instead of "Rename".
- The Vault module merges only when asked to. The review showed that a Tag another program had just started using was merged without the warning, because the page's list was out of date. Now that is refused, and the form then shows the warning.
- After a failure the editor reads the Vault again, so it shows what did change.
- A failure part-way needs no repair: each Entry is changed on its own, and the rest keep the old Tag until the rename or removal is done again.
- A list filtered by the Tag follows it to its new name, and drops the filter when the Tag is removed.
- Topics come from the last weekly refresh; GitHub is not asked while the form is open. So a repository that is new to the Vault has no topic suggestions until the next refresh. When Claude drafts an Entry, it does see the topics.
- Topics are offered in the normal form of a Tag, and those over 40 characters are left out. They are read separately from the GitHub Facts, so they still don't reach the public site or the MCP tools' answers about Entries (ADR-0003).
- An Entry is written back to the file it was read from, and read again just before. A file with the wrong name (a Validation Problem) used to make a rename write to another file, and could overwrite the Entry in it. Renaming a Category had the same fault and is fixed too.
