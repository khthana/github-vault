# 04 — Manage Categories

**What to build:** The curator manages the Category list from the local editor:
- See each Category with its Entry count.
- Add a Category.
- Rename a Category; every Entry in it follows automatically.
- Remove a Category. This is refused while any Entry still uses it, and the message gives the number of Entries.

**Blocked by:** 01 — Tracer bullet: browse Entries in the local editor

**Status:** ready-for-agent

- [ ] `listCategories` returns each Category with its Entry count
- [ ] `addCategory` refuses a name that already exists, compared case-insensitively
- [ ] `renameCategory` updates the Category list and rewrites every affected Entry; renaming onto an existing name is refused
- [ ] `removeCategory` is refused with a typed error (including the count) while the Category is in use, and succeeds when it is unused
- [ ] The UI has a Category management screen with counts, add, rename and remove, and shows errors clearly
- [ ] Tests cover all of the above through the Vault module
