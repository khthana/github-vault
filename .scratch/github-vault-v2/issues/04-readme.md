# 04 — README

**What to build:** Someone who opens the repository understands what the Vault is and can reach the site. The curator can set up a new machine by following it.

It is in English and short, uses the glossary's terms, and links to the glossary and ADRs instead of repeating them. Later tickets add their own sections (MCP server, bookmarklet, refresh).

Spec: story 75.

**Blocked by:** None — can start immediately

**Status:** ready-for-human

- [x] Says what the Vault is, with a link to the published site
- [x] Covers requirements, installation, starting the editor, and Sync
- [x] Lists every command with one line on what it does
- [x] Explains how data is stored and how to edit it by hand on github.com, including what happens when a file is invalid
- [x] Explains the one-time Pages setup
- [x] The setup steps were followed in a fresh clone and work
- [ ] The repository's website field on GitHub points to the published site, set after the curator agrees

## Comments

- **Waiting for the curator** (2026-12-27): setting the website field changes the public repository page, so it needs a yes. It is empty today.
- Followed in a fresh clone from GitHub, on Windows: install, the editor on the default port and on another one, and every command except the Notion import, which is a finished one-time step.
- The example Entry file in the README passes validation when saved as described, also with an empty Summary. Saved under a wrong name, it is reported as the README says.
- Sync was described from its code and tests, and not run against the real repository.
- Review corrected several claims: how to write a folder's `url`, keeping values quoted, what counts as a conflict, and the command for resolving one. It also found that live reload was open to the network, which is fixed in the code.
