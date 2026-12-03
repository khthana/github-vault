# 08 — [Human] Create the GitHub repo and enable Pages

**What to build:** Put the Vault on GitHub for real:
1. Initialise git in the project folder.
2. Create a public GitHub repository and add it as the remote.
3. Set GitHub Pages to deploy from GitHub Actions.
4. Run the first Sync from the local editor.
5. Confirm the public site is live and matches the local Vault.

**Blocked by:** 05 — Unsynced Changes and Sync; 06 — Public read-only build and deploy

**Status:** done

- [x] The project folder is a git repo with an initial commit
- [x] A public GitHub repository is created and set as `origin`
- [x] The Pages source is set to GitHub Actions
- [x] The first Sync from the local editor succeeds and the Actions deploy goes green
- [x] The public site shows the same Entries as the local editor, with no editing controls

## Comments

- Done on 2026-12-03 at the curator's request, with the curator's `gh` login.
- Steps:
  - The repo was already a git repo with history.
  - Created the public repo `khthana/github-vault` and set it as `origin`.
  - Set the Pages source to GitHub Actions through the API (`build_type: workflow`).
- First Sync from the local editor (`POST /api/sync`):
  - The result was `synced`, publishing 6 changes: 3 Entries and 3 Categories, all already committed. That push also sent the whole history, including the deploy workflow.
  - Actions run 47039039499 was green (build, then deploy).
- Live at https://khthana.github.io/github-vault/:
  - `vault.json` lists the same 3 Entries as the local editor.
  - The served JS contains no `/api/`, "Add Entry" or "Unsynced".
- Follow-up: GitHub warns that `actions/checkout@v4`, `setup-node@v4`, `configure-pages@v5` and `upload-artifact@v4` target Node 20, which is deprecated. They still run, on Node 24. Bump them when newer major versions are available.
