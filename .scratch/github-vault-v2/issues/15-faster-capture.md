# 15 — Faster capture in the editor

**What to build:** While looking at a repository on GitHub, the curator clicks a bookmarklet and the editor opens with the URL filled in. The editor also stays in step with edits made elsewhere, such as through Claude Code.

Spec: stories 60–63; "Editor and local server".

**Blocked by:** None — can start immediately

**Status:** ready-for-agent

- [ ] A link opens the add form with the URL filled in, and never saves anything by itself
- [ ] The bookmarklet is offered in the editor, uses the editor's actual address and port, and is documented in the README, including that the editor must be running
- [ ] It works from a real GitHub page, including a folder inside a repository
- [ ] If the repository is already in the Vault, the form says so and links to the Entry
- [ ] Returning to the editor's window reloads the data without disturbing an open form
- [ ] The edit form saves only the fields that were changed, so a change made elsewhere to another field survives
- [ ] The public site gains no editing code
