# 06 — Public read-only build and deploy

**What to build:** A build produces the public, read-only Vault site:
1. The data is validated.
2. It is bundled into a single snapshot.
3. The UI is built in read-only mode, with the editing code left out entirely.

A GitHub Actions workflow runs this build on every push to the default branch and deploys the result to GitHub Pages.

Invalid data fails the build loudly. This covers bad frontmatter, an unknown Category and a duplicate Repo Slug. A bad hand edit on github.com therefore can never publish a broken Vault.

**Blocked by:** 01 — Tracer bullet: browse Entries in the local editor

**Status:** ready-for-agent

- [ ] `validate()` reports bad frontmatter, unknown Category and duplicate Repo Slug, naming the offending file
- [ ] `buildSnapshot()` returns one JSON document with all Entries and Categories, and fails on invalid data
- [ ] The read-only build reads only the snapshot and contains no editing controls or edit-API code
- [ ] The build works under a Pages project sub-path (the base path is configurable)
- [ ] A GitHub Actions workflow runs install, validate, then builds the snapshot and read-only UI, then deploys to Pages, on every push to the default branch
- [ ] Tests cover `validate` and `buildSnapshot` through the Vault module
