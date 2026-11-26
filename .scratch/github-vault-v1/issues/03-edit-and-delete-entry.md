# 03 — Edit and delete an Entry

**What to build:** The curator can edit any Entry's Display Name, Summary, Category, Description and URL, and can delete an Entry after confirming.

Correcting the URL (for example after an upstream rename) changes the Repo Slug and the Entry's file name, but it stays the same Entry: the Added Date and Description are kept.

**Blocked by:** 02 — Add an Entry

**Status:** ready-for-agent

- [ ] `editEntry` updates Display Name, Summary, Category and Description
- [ ] Editing the URL changes the Repo Slug and renames the Entry file; the Added Date and Description are unchanged
- [ ] A URL correction whose new Repo Slug belongs to another Entry is refused with a typed error
- [ ] Changing to an unknown Category is refused
- [ ] `deleteEntry` removes the Entry file
- [ ] The UI has an edit form (reusing the add form) and a delete action with an in-page confirmation step, not a browser `confirm()` dialog
- [ ] Tests cover edits, URL correction, slug collision and delete through the Vault module
