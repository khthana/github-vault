# 02 — Add an Entry

**What to build:** The curator pastes a GitHub repository URL into the local editor and gets a new Entry, which appears in the list immediately.

- The Repo Slug is derived from the URL and normalised.
- Duplicates and non-GitHub URLs are rejected with clear messages.
- The Display Name defaults to the repository name.
- The Summary is seeded from the repository's GitHub "About" text. Adding still works if that lookup fails.
- A Category must be chosen.
- The Added Date is recorded automatically.
- The Description is written in Markdown with a live preview.

**Blocked by:** 01 — Tracer bullet: browse Entries in the local editor

**Status:** done

- [x] URLs that differ only in case, trailing slash, `.git` suffix or a branch marker (`/tree/<branch>`, `/blob/<branch>`) normalise to the same Repo Slug
- [x] A URL pointing inside a repository keeps its in-repo path in the Repo Slug (e.g. `owner/repo/plugins/playground`); a path to a file reduces to its containing folder; the same repo with different paths gives distinct Entries
- [x] Adding a Repo Slug already in the Vault is refused with a typed error naming the existing Entry
- [x] Malformed or non-GitHub URLs are refused with a typed error
- [x] An unknown Category is refused with a typed error
- [x] The Display Name defaults to the repository name when not given
- [x] The Summary defaults to the About lookup result. If the lookup returns nothing or throws, the Entry is still created with an empty Summary
- [x] The About lookup is an injected dependency: the real one uses the unauthenticated GitHub REST API, tests use a fake
- [x] The Summary is limited to one line of at most 300 characters; line breaks become spaces; listing cards clamp it to two or three lines
- [x] The Added Date is set automatically and written to the Entry file
- [x] The UI has an add form with a Category picker and a Markdown Description editor with live preview; errors show inline
- [x] Tests cover all of the above through the Vault module

## Comments

- Implemented. Decisions made during review:
  - The stored URL is the cleaned link (https, no `www.`, `.git`, query, fragment or unrelated sub-page); `/blob/` file links are stored as their folder's `/tree/` link.
  - URLs with a port, credentials, a non-http scheme, malformed owner/repo names (e.g. a URL pasted twice) or GitHub's own pages (`orgs`, `settings`, …) are refused as `invalid-url`.
  - Display Name defaults to the repository name, even for an in-repo folder Entry.
  - Added Date uses the local date.
- Known limitation: branch names containing `/` are read as one segment, so a `tree/feature/x/...` link gets the wrong folder.
- Deferred: showing the About text in the form *before* saving (story 7 wording "pre-filled"). Today the Summary field says it will default to the About text, and the result shows on the card after adding.
- Ticket 09 note: the doubled-URL repair must run before `readGitHubLink`, which now refuses such URLs.
