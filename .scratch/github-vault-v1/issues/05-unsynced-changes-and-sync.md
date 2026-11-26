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

**Status:** done

- [x] `unsyncedChanges()` reports added, edited and deleted Entries and Category changes, and ignores non-data files
- [x] `sync()` stages only Vault data paths; unrelated working-tree changes are never committed
- [x] The commit message is generated from the changes
- [x] The result is either success (with counts) or one of: conflict (with file list), no remote, authentication failure, network failure
- [x] On conflict, the rebase is aborted, the working tree is clean, and no local edits are lost
- [x] Sync with no Unsynced Changes still pulls remote changes
- [x] The UI has an Unsynced Changes indicator and list, a Sync button, a result and error display, and refreshes data after Sync
- [x] Tests use a temp bare repo as "GitHub" and a second clone to stand in for another machine or for edits on github.com. They cover a clean merge, a conflict, a no-op pull and a missing remote

## Comments

- Implemented. Decisions made during review:
  - Unsynced Changes are measured against the last state shared with GitHub (the merge-base of HEAD and the remote-tracking branch), not just uncommitted files. So a commit that could not be pushed (conflict, network) still shows as unsynced, and changes fetched but not yet pulled don't show as local ones. Before the first Sync, everything is unsynced.
  - A URL correction shows as the old Repo Slug deleted and the new one added.
  - Category changes are listed by name (added or removed); any other change to the list (e.g. reordering) shows as "Edit the Category list".
  - Changes are listed (and named in the commit) as added, edited, then deleted Entries, then Category changes. More than 5 changes: the subject names 3 plus "and N more"; the body lists all.
  - Sync first checks the folder is a git repository on a branch with a reachable remote. These failures return a result before anything is committed: no repository, no remote, detached HEAD, auth or network failure.
  - On conflict, the local commit is kept (the working tree is clean) and the rebase is aborted. The message says to combine the versions with git, then Sync again. Resolving conflicts inside the editor is not part of v1.
  - Pull uses `--autostash`, so unrelated uncommitted work (e.g. code) survives. If it can't be restored, Sync still succeeds but returns a warning that the work is in `git stash`.
  - Paths are passed to git on stdin, so a first Sync of hundreds of Entries doesn't hit the Windows command-line limit.
  - git runs with `GIT_TERMINAL_PROMPT=0` so it never waits on an invisible password prompt. The curator's own SSH and credential setup is left untouched.
  - `published` counts Unsynced Changes; `pulled` counts changed data files.
- Not tested: classifying auth and network failures, which depends on git's message text. The four required scenarios plus a first Sync to an empty repo, a detached HEAD and a non-git folder are tested.
- The data-file format (parse and serialize) moved to its own module so Sync can read file versions from git.
