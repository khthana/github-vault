# 15 — Faster capture in the editor

**What to build:** While looking at a repository on GitHub, the curator clicks a bookmarklet and the editor opens with the URL filled in. The editor also stays in step with edits made elsewhere, such as through Claude Code.

Spec: stories 60–63; "Editor and local server".

**Blocked by:** None — can start immediately

**Status:** done

- [x] A link opens the add form with the URL filled in, and never saves anything by itself
- [x] The bookmarklet is offered in the editor, uses the editor's actual address and port, and is documented in the README, including that the editor must be running
- [x] It works from a real GitHub page, including a folder inside a repository
- [x] If the repository is already in the Vault, the form says so and links to the Entry
- [x] Returning to the editor's window reloads the data without disturbing an open form
- [x] The edit form saves only the fields that were changed, so a change made elsewhere to another field survives
- [x] The public site gains no editing code

## Comments

- The link is `#/add?url=…`. On the public site it only shows the list.
- The bookmarklet is under "Add from any GitHub page" at the bottom of the add form. It opens a new tab each time, so it never touches a form open in another tab.
- Tried in headless Chrome on a copy of the real data. The bookmarklet's code was run on real github.com pages: a repository, two folders inside one, and an issues page. Dragging it to the bookmarks bar and clicking it there can't be done in headless Chrome, and pop-up blocking was off, so that part is still to be seen on the curator's own browser.
- The form also names the Entries for other parts of the same repository, since a folder may have an Entry of its own.
- The link to an existing Entry closes the form, unless something besides the URL was typed.
- A link followed in a tab where an add or edit form is already open is ignored, even if nothing was typed yet, so that typed text is never lost. The bookmarklet isn't affected, since it opens a new tab.
- The link is taken out of the address once the form is open, so that Back or a page reload doesn't open the form again.
- A folder on a branch with a slash in its name is misread, as it always was when pasting such a URL. The README says so.
- If reloading fails, for example because the editor was stopped, what was loaded stays with a message above it. Before, the page and any open form were replaced by an error.
- If the same field was changed both in the form and elsewhere, the form's version is saved.
- Reading the Unsynced Changes and Sync now take turns. Otherwise, returning to the window during a Sync could run two git commands at once.
- Restarting the editor reloads the pages open on it, which loses an open form. That comes from the development server and was so before.
