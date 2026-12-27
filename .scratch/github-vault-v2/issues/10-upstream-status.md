# 10 — Upstream Status

**What to build:** The curator sees at a glance which repositories were archived, renamed or can no longer be found, lists just those, and corrects a renamed URL in one click.

An Entry's status is the first that applies: *missing* (the repository or the Entry's folder is not found), *renamed* (GitHub's current full name differs, ignoring case), *archived*, otherwise *active*. An Entry without GitHub Facts has no status.

Spec: stories 48–53, 58; "GitHub Facts".

**Blocked by:** 09 — GitHub Facts

**Status:** done

- [x] Archived, renamed and missing are marked on cards and detail views, and not by colour alone
- [x] Missing reads "not found on GitHub", because GitHub answers the same for deleted and private repositories
- [x] An attention filter lists exactly the missing, renamed and archived Entries, combines with the other filters, and has a link
- [x] In the editor, one click updates a renamed Entry's URL, keeping the folder path, Added Date, Description and Tags
- [x] If the new Repo Slug is already in the Vault, the message names that Entry and nothing changes
- [x] After the correction the facts still apply and the Entry is no longer marked renamed
- [x] Nothing is ever deleted or edited automatically
- [x] The public site shows the marks and the filter but no correction button
- [x] The MCP tools include the status
- [x] The glossary gains "Upstream Status"

## Comments

**In the real Vault, with the GitHub Facts of 2026-12-27.** 23 of 158 Entries need attention: 3 are missing, 14 renamed (one of them archived too) and 6 archived. `affaan-m/everything-claude-code` can't be corrected in one click, because `affaan-m/ECC` has an Entry; the curator decides which one to keep.

**What the tests don't cover, checked by hand.** On a scratch copy of the Vault, in headless Chrome at 1200 and 375 px, in light and dark: the marks, the filter and its link on the site and in the editor, and no correction button on the site. In the editor, three URLs were corrected (from the filtered list, the full list and a detail view); in each Entry file only the `url` line changed. The refused correction named the other Entry and linked to it. The real Entries were not touched. No Entry in the Vault has a missing folder, so that mark was checked with a made-up fact.

**Choices.**

- A mark is words with a border and a warning sign. A renamed one says the new name, and a missing one says whether it is the repository or only the folder.
- An Entry that is renamed and archived shows only "Renamed", as the order above says. It is marked archived once its URL is corrected.
- "Needs attention" shows how many there are, and is left out when there are none.
- A correction leaves the editor's open form alone. For the Entry open in that form the button is off, because the form has the URL too.
- While a URL is being updated, Edit waits. The review showed that a form opened in that moment held the old Repo Slug, so what was typed in it could not be saved. The corrected Entry is shown as soon as it is saved, before the Vault is read again.
- Corrections are ordinary edits: they wait as Unsynced Changes until the next Sync.
