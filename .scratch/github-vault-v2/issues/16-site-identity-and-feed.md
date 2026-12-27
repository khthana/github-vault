# 16 — Site icon, preview and feed

**What to build:** The site is recognisable in a browser tab and when its link is shared, and new Entries can be followed through an Atom feed.

Spec: stories 68, 69; "Public site".

**Blocked by:** 01 — Checks gate the deploy

**Status:** done

- [x] The site has an icon that is legible in light and dark tabs
- [x] It has a page description, a preview title and a preview image with an absolute address
- [x] The Atom feed holds the 50 newest Entries by Added Date, linking to each detail view, with stable ids across builds
- [x] The feed is valid, including Thai text and special characters, and browsers can discover it from the page
- [x] Absolute addresses come from the deploy workflow; a local site build without one still works
- [x] Icon, image and feed load under the project site's base path
- [x] The published page's preview is checked once after deploy

## Comments

- The published page was checked on 2026-12-27, after the deploy: its preview tags name the right absolute addresses, and the icon, preview image and feed load from there. The link was not posted in any app to see its preview card.
- `VAULT_SITE_URL` replaces `VAULT_BASE`: the base path is the path of the site's address. Without it, a local build is for the root of any address, with the icon and the page description but no feed and no preview image.
- An Entry's id in the feed is the address of its detail view with the Repo Slug in lowercase, since Repo Slugs ignore letter case. Correcting the URL of a renamed repository changes its Repo Slug, so feed readers show that Entry as new once more if it is among the 50 newest. Moving the site to another address changes every id.
- An Added Date is only a day, and an Entry holds no date of later edits, so both dates of a feed entry are midnight UTC on the Added Date.
- The review showed that a URL typed by hand without `https://`, or with spaces, gave an invalid link in the feed. The feed now writes the full address.
- The preview image is drawn from `src/build/preview.html`, and that file says how to make it again. It names no number of Entries, because it isn't rebuilt with the site.
- Checked in Chrome on a build served under `/github-vault/`: the feed parses as XML and its 50 entries match the listing; the icon, preview image and feed load; the icon is legible at 16 pixels on light and dark tabs.
