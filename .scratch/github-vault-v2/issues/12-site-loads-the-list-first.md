# 12 — The site loads the list first

**What to build:** The public site shows its list almost at once and brings in the Descriptions afterwards. Search works straight away on what is there and covers Descriptions as soon as they arrive.

The Snapshot becomes a listing file and a Descriptions file, always built together. Measured on 2026-12-26 (compressed): 435 KB for everything, 11 KB for the listing.

Spec: stories 65–67, 70; "Public site".

**Blocked by:** 05 — Search everything, best match first

**Status:** ready-for-agent

- [ ] The list, filters and sorts work before the Descriptions have loaded
- [ ] Results update by themselves when the Descriptions arrive, and the page says when search doesn't cover them yet
- [ ] A detail link opened directly shows the Entry at once and a loading state for the Description only
- [ ] If the Descriptions fail to load, the list still works, a message says so, and the curator can retry
- [ ] A browser holding an older cached file never shows one Entry's Description under another
- [ ] Invalid data still stops the build before anything is produced
- [ ] The editor behaves as before
- [ ] The glossary's "Snapshot" is updated
- [ ] The listing's compressed size is noted in the Comments
