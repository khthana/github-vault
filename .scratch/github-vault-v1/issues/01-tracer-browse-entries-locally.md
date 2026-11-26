# 01 — Tracer bullet: browse Entries in the local editor

**What to build:** The curator runs a single command, the local editor starts, and every Entry in the Vault appears as a card in the browser showing Display Name, Repo Slug, Category and Summary.

The data flows end to end:
- The Vault module reads hand-written Entry files and the Category list file.
- The local server serves that data.
- The React UI renders it.

This slice also sets up the project:
- TypeScript, Vite + React, the Node local server and a test runner.
- The test harness pattern: each test uses a temp working directory initialised as a real git repo, and exercises the Vault module only through its public interface.

See the spec (`.scratch/github-vault-v1/spec.md`), `CONTEXT.md`, ADR-0001 and ADR-0002.

**Blocked by:** None — can start immediately

**Status:** ready-for-agent

- [ ] One command starts the local server (localhost only) and serves the UI in edit mode
- [ ] Vault module `listEntries`/`getEntry` read Entry files and derive the Repo Slug from `url`. Each file has YAML frontmatter (`url`, `displayName`, `category`, `summary`, `addedDate`) and its Markdown body is the Description
- [ ] Vault module `listCategories` reads the Category list file
- [ ] The UI lists all Entries as cards showing Display Name, Repo Slug, Category and Summary
- [ ] A few sample Entries and Categories exist, so the demo shows real cards
- [ ] Tests run against a temp git working directory and cover reading Entries and Categories through the public interface
