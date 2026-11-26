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

**Status:** ready-for-agent

- [ ] Case-insensitive substring search over Display Name, Repo Slug and Summary works for Thai text
- [ ] The Category filter and the sort (name, or Added Date newest first) combine with search
- [ ] The detail view renders the Description as sanitised Markdown (no script execution) and links to the GitHub repo
- [ ] Hash-based (or otherwise Pages-compatible) routing makes detail views and filter states linkable
- [ ] The layout is usable at phone width
- [ ] Browsing behaves the same in edit mode and read-only mode
