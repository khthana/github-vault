# 16 — Site icon, preview and feed

**What to build:** The site is recognisable in a browser tab and when its link is shared, and new Entries can be followed through an Atom feed.

Spec: stories 68, 69; "Public site".

**Blocked by:** 01 — Checks gate the deploy

**Status:** ready-for-agent

- [ ] The site has an icon that is legible in light and dark tabs
- [ ] It has a page description, a preview title and a preview image with an absolute address
- [ ] The Atom feed holds the 50 newest Entries by Added Date, linking to each detail view, with stable ids across builds
- [ ] The feed is valid, including Thai text and special characters, and browsers can discover it from the page
- [ ] Absolute addresses come from the deploy workflow; a local site build without one still works
- [ ] Icon, image and feed load under the project site's base path
- [ ] The published page's preview is checked once after deploy
