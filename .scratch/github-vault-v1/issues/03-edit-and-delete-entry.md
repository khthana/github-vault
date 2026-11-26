# 03 — Edit and delete an Entry

**What to build:** The curator can edit any Entry's Display Name, Summary, Category, Description and URL, and can delete an Entry after confirming.

Correcting the URL (for example after an upstream rename) changes the Repo Slug and the Entry's file name, but it stays the same Entry: the Added Date and Description are kept.

**Blocked by:** 02 — Add an Entry

**Status:** done

- [x] `editEntry` updates Display Name, Summary, Category and Description
- [x] Editing the URL changes the Repo Slug and renames the Entry file; the Added Date and Description are unchanged
- [x] A URL correction whose new Repo Slug belongs to another Entry is refused with a typed error
- [x] Changing to an unknown Category is refused
- [x] `deleteEntry` removes the Entry file
- [x] The UI has an edit form (reusing the add form) and a delete action with an in-page confirmation step, not a browser `confirm()` dialog
- [x] Tests cover edits, URL correction, slug collision and delete through the Vault module

## Comments

- Implemented. Decisions made during review:
  - Clearing the Display Name on edit falls back to the repository name, as on add.
  - Clearing the Summary on edit leaves it empty; the GitHub About text is only used when adding.
  - Editing or deleting a Repo Slug not in the Vault is refused with the typed error `entry-not-found`.
  - A URL correction writes the new file and then removes the old one. If the removal fails, the new file is removed again, so an Entry is never left in two files.
  - Edit fields that are not text (e.g. a malformed request body) are ignored rather than crashing the server.
  - The server addresses one Entry at `/api/entries/<URL-encoded Repo Slug>` (PUT to edit, DELETE to delete).
  - Delete is confirmed in the page with a "Delete / Keep it" step inside the edit form.
- The add form became one shared form for adding and editing.
