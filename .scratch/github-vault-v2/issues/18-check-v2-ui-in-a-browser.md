# 18 — Check the v2 UI in a real browser

**What to build:** Evidence that everything v2 added to the UI works in a real browser, with whatever is broken fixed. Same approach as ticket 03: published site and local editor, desktop and phone widths, a temporary clone for anything that edits.

If no controllable browser is available, stop and ask the curator to connect one.

Spec: stories 71, 74; "Testing Decisions".

**Blocked by:** 10 — Upstream Status; 11 — Tag upkeep; 13 — Related Entries; 15 — Faster capture in the editor; 16 — Site icon, preview and feed

**Status:** done

- [x] Search with passages in English and Thai, sorts, Tag filters and the attention filter, alone and combined
- [x] Links from v1 and v2 open the right view directly
- [x] The list appears before the Descriptions on a slow connection, and the failure message works
- [x] Detail view: GitHub Facts, Upstream Status and Related Entries
- [x] Editor: Tags in the form, Tag upkeep, correcting a renamed URL, and the bookmarklet
- [x] Both widths, keyboard use, and no console errors, apart from the two listed under "Left"
- [x] The public site shows no editing controls
- [x] The checks from ticket 03 still pass
- [x] Problems found are fixed, or listed in the Comments with the reason they were left

## Comments

- Checked on 2026-12-27 in headless Chrome, at 1200 px and 375 px. The v2 site wasn't fully deployed yet, so the site was a local build served under `/github-vault/`. The site as published that day, which lacks tickets 10, 11 and 16, got a short check of its list, search and detail view. The editor ran on temporary clones, whose only remote was a repository on the same disk.
- The real Entries have no Tags yet, so made-up ones were added in the clones, one of them in Thai and one 40 characters long. So was one Entry with a wide table, long code, a wide image, a long name, and a script that must not run.
- All 159 Entries (158 real) were opened at both widths. None is wider than the page.
- Fixed:
  - A long word without spaces in a Summary, such as a URL, was cut off on its card. Now it goes on to the next line, on the detail view too.
  - On a phone, the Done button of the Categories, Tags and Unsynced Changes panels stood next to the title instead of at the right.
  - When the editor refused to save an Entry, the message was often out of sight, far above the button, and the keyboard was nowhere. It looked as if nothing had happened. Now the page goes to the field the message is about, or else to the message.
  - The same could happen in the Categories and Tags panels, whose message is above the list. Now the page scrolls to it.
  - On a phone, a message that quotes a long URL or name made the page wider than the screen.
- The first two were found while checking, the other three by the review and further checks after it. The checks were then run again on the final code, apart from opening every Entry, whose view those three fixes don't touch.
- Left:
  - The browser itself logs a 400 when the editor refuses something, as ticket 03 says. The message on the page is the real answer.
  - What ticket 03 left about the focus after closing a panel is still so. The Tags panel does look after the focus while it is open.
  - Two editors running at once share Vite's live-reload port, so the second logs an error in the console. Everything in it still works.
- The bookmarklet's code was run on real github.com pages: a folder and an issues page. Clicking it in the bookmarks bar is still for the curator to try, as ticket 15 says.
- After the deploy, the published site got a short check with everything in v2: the list, a detail view, a Thai search and the attention filter, with nothing in the console.
- Not checked: other browsers, and a real phone.
