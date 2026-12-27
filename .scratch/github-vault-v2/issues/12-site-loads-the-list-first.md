# 12 — The site loads the list first

**What to build:** The public site shows its list almost at once and brings in the Descriptions afterwards. Search works straight away on what is there and covers Descriptions as soon as they arrive.

The Snapshot becomes a listing file and a Descriptions file, always built together. Measured on 2026-12-26 (compressed): 435 KB for everything, 11 KB for the listing.

Spec: stories 65–67, 70; "Public site".

**Blocked by:** 05 — Search everything, best match first

**Status:** done

- [x] The list, filters and sorts work before the Descriptions have loaded
- [x] Results update by themselves when the Descriptions arrive, and the page says when search doesn't cover them yet
- [x] A detail link opened directly shows the Entry at once and a loading state for the Description only
- [x] If the Descriptions fail to load, the list still works, a message says so, and the curator can retry
- [x] A browser holding an older cached file never shows one Entry's Description under another
- [x] Invalid data still stops the build before anything is produced
- [x] The editor behaves as before
- [x] The glossary's "Snapshot" is updated
- [x] The listing's compressed size is noted in the Comments

## Comments

- Compressed with gzip on 2026-12-27, 158 Entries: the listing is 11 KB (56 KB uncompressed), the Descriptions 454 KB (1.9 MB).
- The files are `listing.json` and `descriptions-<version>.json`, and replace `vault.json`. The version comes from the Descriptions themselves and the listing names the file, so an older copy is never used with a newer listing. The Descriptions are also stored by Repo Slug, not by position.
- The browser always asks whether the listing changed. The Descriptions can come from its cache.
- "Try again" starts from the listing, because after a deploy it may name another Descriptions file, and doesn't use the browser's copy of the Descriptions, which may be damaged. The list stays on the page meanwhile.
- Someone whose browser still has the page from just before this deploy may see "Could not load the Vault" for up to ten minutes, since `vault.json` is gone. Reloading fixes it.
- Checked in headless Chrome with the real data, at desktop width: Descriptions held back, failing, and the connection lost, a retry that fails and one that works, a deploy with a warm cache, a deploy between the two files, and a damaged Descriptions file kept by the browser. The failure message was also checked at 375 px.
- When the Descriptions arrive during a search, the page is busy for about 0.2 s on a desktop computer and roughly a second on a slow phone, while they are read for the first time. Typed text isn't lost. It is the same cost ticket 05 recorded for the first search.
- The editor's search, detail view and edit form work as before.
