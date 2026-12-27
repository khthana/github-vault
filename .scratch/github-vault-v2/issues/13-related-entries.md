# 13 — Related Entries

**What to build:** An Entry's detail view lists up to five Related Entries, each with the reason, so that the curator can compare alternatives. Claude Code gets the same list when it reads an Entry.

Signals, strongest first:
1. One Description links to the other's repository, in either direction.
2. Same repository, different folder.
3. Shared Tags, weighted by how rare each Tag is.

A shared Category only breaks ties.

Spec: stories 5, 39–44; "Related Entries".

**Blocked by:** 08 — Tags; 12 — The site loads the list first

**Status:** done

- [x] Each signal relates Entries in the order above, and a link works in both directions
- [x] A link to a sub-page of a repository (e.g. its issues) counts; a repository whose name merely starts the same does not
- [x] Sharing one rare Tag ranks above sharing one common Tag
- [x] A shared Category alone never relates two Entries
- [x] Each Related Entry shows its reason, e.g. "linked from the Description" or the shared Tags
- [x] The section is left out when there are none
- [x] On the public site the list is worked out at build time and shows before the Descriptions load
- [x] The MCP tool that reads an Entry includes them
- [x] The glossary gains "Related Entry"

## Comments

- Today 6 of the 158 Entries have a Related Entry, one each: two pairs by a link and one pair by the same repository. No Entry has Tags yet, so the third signal starts to work with ticket 17.
- Every reason that applies is shown, not only the strongest. A link the other way reads "its Description links here".
- What counts as a link is what the displayed Description makes a link, in Markdown or HTML. An address written only as code, such as `git clone https://github.com/owner/repo`, doesn't count.
- Between two Entries of one repository, a link counts only if it goes to what the other one describes, or to something inside its folder. Otherwise a link to the repository would count as a link to each of its folders.
- When a link goes to one folder of a repository, the Entry for that folder comes before the repository's other Entries.
- Listing size with gzip: 11 KB, as before. With about four made-up Tags on every Entry it was 23 KB, Tags included.
- Checked in headless Chrome on a copy of the real data with made-up Tags. On the site: the list shows while the Descriptions are held back and stays in place when they arrive, its links open the other Entry, Back returns, and nothing is cut off at 375 px. In the editor: the list follows a change to an Entry's Tags after a reload, and the section is gone when there are none.
