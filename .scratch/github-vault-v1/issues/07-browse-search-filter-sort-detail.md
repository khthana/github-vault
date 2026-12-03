# 07 — Browse: search, filter, sort and Entry detail

**What to build:** These browsing features work the same in the local editor and on the public site:

- **Search** Entries by Display Name, Repo Slug and Summary, including Thai text.
- **Filter** by Category.
- **Sort** by name, or by Added Date with the newest first.
- Search, filter and sort can all be used together.
- **Detail view:** clicking an Entry opens it, with the Description rendered as safe Markdown and a button to the repository on GitHub.
- **Shareable URLs:** detail views and filter states each have a URL that works on GitHub Pages.
- **Mobile:** the layout works on a phone.

**Blocked by:** 01 — Tracer bullet: browse Entries in the local editor

**Status:** done

- [x] Case-insensitive substring search over Display Name, Repo Slug and Summary works for Thai text
- [x] The Category filter and the sort (name, or Added Date newest first) combine with search
- [x] The detail view renders the Description as sanitised Markdown (no script execution) and links to the GitHub repo
- [x] Hash-based (or otherwise Pages-compatible) routing makes detail views and filter states linkable
- [x] The layout is usable at phone width
- [x] Browsing behaves the same in edit mode and read-only mode

## Comments

- How it is built:
  - Search, filter, sort and routes are in `browseEntries`, `routeHash` and `parseRoute`. They live in a browser-safe part of the Vault module, so they sit on the agreed test seam (`browse.test.ts`, 10 tests).
  - The editor and the public site both render the same `VaultBrowser`. They differ only in the editor's Edit action on cards and the detail view.
- Search:
  - It folds letter case and normalises text to NFKC on both sides.
  - Thai SARA AM (ำ) therefore matches whether it was typed as one character or as NIKHAHIT + SARA AA. A test checks this, and it fails without NFKC.
- Sort: "Name" uses a locale-aware, case-insensitive comparison. "Newest first" sorts by Added Date, then by name within the same day.
- Routes:
  - `#/?q=…&category=…&sort=newest` for the list, `#/entry/<Repo Slug>?…` for an Entry. The detail link keeps the list state, so Back to the list keeps the search.
  - A link that is not recognised, or has a broken %-escape, falls back to the list.
  - While typing a search, the URL is replaced instead of adding a history step.
- In the editor:
  - Correcting an Entry's URL from its detail view moves the view to the new Repo Slug.
  - Deleting the Entry returns to the list.
- Description:
  - It is rendered by the existing `Markdown` component (marked + DOMPurify).
  - In-page links (`#anchor`) scroll within the Description instead of changing the route.
- Phone width: a 540px breakpoint, with one card per row and wrapping controls.
- Not verified in a real browser: the Chrome extension was not connected. I checked through HTTP smoke tests (every module compiles under Vite) and the site build.
