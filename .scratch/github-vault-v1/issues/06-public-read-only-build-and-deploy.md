# 06 — Public read-only build and deploy

**What to build:** A build produces the public, read-only Vault site:
1. The data is validated.
2. It is bundled into a single snapshot.
3. The UI is built in read-only mode, with the editing code left out entirely.

A GitHub Actions workflow runs this build on every push to the default branch and deploys the result to GitHub Pages.

Invalid data fails the build loudly. This covers bad frontmatter, an unknown Category and a duplicate Repo Slug. A bad hand edit on github.com therefore can never publish a broken Vault.

**Blocked by:** 01 — Tracer bullet: browse Entries in the local editor

**Status:** done

- [x] `validate()` reports bad frontmatter, unknown Category and duplicate Repo Slug, naming the offending file
- [x] `buildSnapshot()` returns one JSON document with all Entries and Categories, and fails on invalid data
- [x] The read-only build reads only the snapshot and contains no editing controls or edit-API code
- [x] The build works under a Pages project sub-path (the base path is configurable)
- [x] A GitHub Actions workflow runs install, validate, then builds the snapshot and read-only UI, then deploys to Pages, on every push to the default branch
- [x] Tests cover `validate` and `buildSnapshot` through the Vault module

## Comments

- Done:
  - `validate()` and `buildSnapshot()` live in the Vault module, covered by `validate.test.ts` (9 tests).
  - `npm run validate` and `npm run build:site` are the CLI entry points. Both print every problem with its file name and exit 1. In GitHub Actions they also add `::error file=` annotations.
- Validation also checks three things the spec didn't ask for, because the editor would otherwise break on hand-edited data:
  - an Entry file must be named after its Repo Slug
  - `addedDate` must be a real YYYY-MM-DD date
  - `categories.yml` must not list a Category twice (ignoring case)
- The read-only UI is chosen at build time through the `@app` alias in Vite's `site` mode, so `App.tsx`, `api.ts` and the edit forms are never bundled. I checked that the built JS contains no `/api/`, "Add Entry" or "Unsynced". The editor and the site share `EntryCards`.
- Base path:
  - `VAULT_BASE` sets Vite's `base`.
  - The workflow takes it from `actions/configure-pages` (`base_path` + `/`), so it is right for both project sites and user sites.
  - The site fetches `vault.json` relative to that base.
- Follow-ups:
  - The workflow triggers on `main`. Ticket 08 must keep `main` as the default branch.
  - One-time setup: Settings → Pages → Source: "GitHub Actions".
- Left as is: `buildSnapshot` reads the Entry files twice (once to validate, once to list them). This is acceptable for a deploy-time build.
