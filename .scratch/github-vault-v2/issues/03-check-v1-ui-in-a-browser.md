# 03 — Check the v1 UI in a real browser

**What to build:** Evidence that the existing UI works in a real browser, with whatever is broken fixed. v1's ticket 07 was only checked through HTTP and the build. This gives v2 a known-good starting point.

Check the published site and the local editor, at desktop and phone widths. Use a temporary clone of the Vault for anything that edits, so the real data and the real remote are never touched.

If no controllable browser is available, stop and ask the curator to connect one; do not mark this done from build output.

Spec: story 74; "Testing Decisions".

**Blocked by:** None — can start immediately

**Status:** done

- [x] Published site: list, search (English and Thai), Category filter, sort, detail view, Back, and opening a shared link directly
- [x] Editor, in a temporary clone: add, edit, correct a URL, delete, manage Categories, and the Unsynced Changes list
- [x] Both widths: nothing overflows or overlaps, and controls can be reached by keyboard
- [x] Long Thai Descriptions, code blocks, tables and images render without breaking the page
- [x] No errors in the browser console, apart from the two listed under "Left"
- [x] Problems found are fixed, or listed in the Comments with the reason they were left

## Comments

- Checked on 2026-12-27 in headless Chrome, at 1200 px and 375 px. Browsing: the published site as deployed, then a local build of the site with the fixes. All 158 Entries were opened at both widths. Editing: two temporary clones, whose only remote was a local repository, so Sync was tried without reaching GitHub.
- The real Descriptions have two tables, a few small images and no code blocks, so a made-up Entry with a wide table, long code, wide images and a long name without spaces was added in the clones.
- Fixed, on the site and in the editor:
  - Back from an Entry far down the list left the reader somewhere else in the list, and the keyboard at the top. Now the card of the Entry that was opened is in view and has the focus, also after going on to its Related Entries.
  - In the dark theme, links in Descriptions could hardly be seen, and white text on light blue buttons (and on the editor's light red one) was hard to read. Scrollbars and drop-down lists stayed light. The light theme's accent colour is slightly darker, for the text on Category chips.
  - A long Display Name without spaces made the page wider than a phone.
  - A wide table broke words into pieces instead of scrolling, and had no lines between its cells.
  - A wide image with a height of its own was squeezed out of proportion.
- Fixed, in the editor only:
  - Edit on a card far down the list opened the form out of sight above, as if nothing had happened. Now the page goes to the form. When it closes, the page goes back to the Entry, also if its URL or its place in the list changed. After a delete it goes to the next card.
  - The code asked for the focus on "Delete" in the question before deleting, without effect. It is on "Keep it", the safe answer, so the code now says that instead.
- Left:
  - The console shows a 404 for `favicon.ico`. Ticket 16 adds the icon.
  - The browser itself logs a 400 when the editor refuses something, such as a duplicate Entry. The message on the page is the real answer.
  - After Done or Cancel in the other panels, after adding an Entry, after renaming or removing a Category, and after deleting an Entry from its detail view, no control has the focus. Tab carries on from the same place, so everything can still be reached.
  - A Sync while the clone's `src` has uncommitted changes makes Vite reload the page, because git sets those changes aside for a moment. The Sync itself works. It only concerns someone changing the editor's code.
  - Nine Descriptions show some Markdown as plain text, because of how their text was written or imported. In `affaan-m/ecc`, `chrismdp/airskills` and `edenspiekermann/skills/skills/audit-design-system` it is whole sections. In `addyosmani/agent-skills`, `anthropics/claude-agent-sdk-demos`, `hkuds/clawteam`, `jolehuit/clother`, `nicholasspisak/second-brain` and `vudovn/antigravity-kit` it is a few stray `**`. The text is the curator's, so it was not changed here. `chrismdp/airskills` was corrected later the same day, with the curator's approval (ticket 01).
- Not checked: other browsers, and a real phone.
