# 05 — Unsynced Changes and Sync

**What to build:** The local editor shows how many Unsynced Changes there are and what they are: added, edited and deleted Entries, and Category changes.

A Sync button publishes them, in this order:
1. Stage Vault data files only.
2. Commit with a generated message, e.g. `Add facebook/react; Edit vercel/next.js`.
3. `pull --rebase`.
4. `push`.

How Sync handles each situation:
- **Edits elsewhere to different Entries** merge cleanly.
- **The same Entry changed in two places** stops Sync and names the conflicting files. The working tree is left clean and the local edits are kept.
- **Missing remote, authentication or network failures** each give a clear message.
- **Nothing to commit:** Sync still pulls.

After Sync, the editor reloads its data.

**Blocked by:** 02 — Add an Entry

**Status:** ready-for-agent

- [ ] `unsyncedChanges()` reports added, edited and deleted Entries and Category changes, and ignores non-data files
- [ ] `sync()` stages only Vault data paths; unrelated working-tree changes are never committed
- [ ] The commit message is generated from the changes
- [ ] The result is either success (with counts) or one of: conflict (with file list), no remote, authentication failure, network failure
- [ ] On conflict, the rebase is aborted, the working tree is clean, and no local edits are lost
- [ ] Sync with no Unsynced Changes still pulls remote changes
- [ ] The UI has an Unsynced Changes indicator and list, a Sync button, a result and error display, and refreshes data after Sync
- [ ] Tests use a temp bare repo as "GitHub" and a second clone to stand in for another machine or for edits on github.com. They cover a clean merge, a conflict, a no-op pull and a missing remote
