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

**Status:** ready-for-agent

- [ ] URLs that differ only in case, trailing slash, `.git` suffix or a branch marker (`/tree/<branch>`, `/blob/<branch>`) normalise to the same Repo Slug
- [ ] A URL pointing inside a repository keeps its in-repo path in the Repo Slug (e.g. `owner/repo/plugins/playground`); a path to a file reduces to its containing folder; the same repo with different paths gives distinct Entries
- [ ] Adding a Repo Slug already in the Vault is refused with a typed error naming the existing Entry
- [ ] Malformed or non-GitHub URLs are refused with a typed error
- [ ] An unknown Category is refused with a typed error
- [ ] The Display Name defaults to the repository name when not given
- [ ] The Summary defaults to the About lookup result. If the lookup returns nothing or throws, the Entry is still created with an empty Summary
- [ ] The About lookup is an injected dependency: the real one uses the unauthenticated GitHub REST API, tests use a fake
- [ ] The Summary is limited to one line of at most 300 characters; line breaks become spaces; listing cards clamp it to two or three lines
- [ ] The Added Date is set automatically and written to the Entry file
- [ ] The UI has an add form with a Category picker and a Markdown Description editor with live preview; errors show inline
- [ ] Tests cover all of the above through the Vault module
