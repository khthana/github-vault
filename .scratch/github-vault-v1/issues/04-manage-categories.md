# 04 — Manage Categories

**What to build:** The curator manages the Category list from the local editor:
- See each Category with its Entry count.
- Add a Category.
- Rename a Category; every Entry in it follows automatically.
- Remove a Category. This is refused while any Entry still uses it, and the message gives the number of Entries.

**Blocked by:** 01 — Tracer bullet: browse Entries in the local editor

**Status:** done

- [x] `listCategories` returns each Category with its Entry count
- [x] `addCategory` refuses a name that already exists, compared case-insensitively
- [x] `renameCategory` updates the Category list and rewrites every affected Entry; renaming onto an existing name is refused
- [x] `removeCategory` is refused with a typed error (including the count) while the Category is in use, and succeeds when it is unused
- [x] The UI has a Category management screen with counts, add, rename and remove, and shows errors clearly
- [x] Tests cover all of the above through the Vault module

## Comments

- Implemented. Decisions made during review:
  - `listCategories` returns each Category's name with its Entry count (`CategoryUsage`); "Category" itself stays the name, as in the glossary.
  - Category names must be one line and not blank (`invalid-category-name`). Duplicates are refused ignoring letter case (`duplicate-category`); a rename that changes letter case only is allowed, and renaming to the identical name changes nothing.
  - Rename lists the new name before moving any Entry and drops the old one only after all have moved, so a failure part-way never leaves an Entry in a Category missing from the list (at worst both names are listed).
  - `category-in-use` carries the count as a typed field (`details.entryCount`) as well as in the message ("used by 2 Entries").
  - Removing a Category in use stays clickable in the UI so the refusal message, with its count, is shown.
  - `categories.yml` is rewritten in full as a list of quoted names, so hand-written comments in it are not kept.
- The server's per-item routes are now shared by Entries and Categories: `/api/<entries|categories>/<URL-encoded id>`.
- Note for tickets 06/09: `listCategories` no longer returns plain names; use `.map((c) => c.name)`.
