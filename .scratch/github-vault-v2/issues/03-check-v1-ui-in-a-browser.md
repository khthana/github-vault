# 03 — Check the v1 UI in a real browser

**What to build:** Evidence that the existing UI works in a real browser, with whatever is broken fixed. v1's ticket 07 was only checked through HTTP and the build. This gives v2 a known-good starting point.

Check the published site and the local editor, at desktop and phone widths. Use a temporary clone of the Vault for anything that edits, so the real data and the real remote are never touched.

If no controllable browser is available, stop and ask the curator to connect one; do not mark this done from build output.

Spec: story 74; "Testing Decisions".

**Blocked by:** None — can start immediately

**Status:** ready-for-agent

- [ ] Published site: list, search (English and Thai), Category filter, sort, detail view, Back, and opening a shared link directly
- [ ] Editor, in a temporary clone: add, edit, correct a URL, delete, manage Categories, and the Unsynced Changes list
- [ ] Both widths: nothing overflows or overlaps, and controls can be reached by keyboard
- [ ] Long Thai Descriptions, code blocks, tables and images render without breaking the page
- [ ] No errors in the browser console
- [ ] Problems found are fixed, or listed in the Comments with the reason they were left
