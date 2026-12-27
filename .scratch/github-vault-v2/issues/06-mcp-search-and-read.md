# 06 — Search and read the Vault from Claude Code

**What to build:** In Claude Code, in any project, the curator can ask "what have I saved about X?" and get an answer from the Vault. Claude can search, open one Entry in full, and see the Categories. It knows from the server's instructions when the Vault is worth checking.

This is a local MCP server over stdio, a thin caller of the Vault module. It opens no port, doesn't need the editor to be running, and finds the Vault from its own location and not from the current directory. Read the official MCP TypeScript SDK's current documentation before choosing packages; it is now split into server and client packages.

Spec: stories 1–9; "MCP server".

**Blocked by:** 04 — README; 05 — Search everything, best match first

**Status:** ready-for-agent

- [ ] A search tool takes words, Category and a limit, and returns short results: Display Name, Repo Slug, Category, Summary and matching passage, never whole Descriptions
- [ ] Search results say how many Entries matched in total when the limit cuts the list
- [ ] A tool returns one Entry in full; an unknown Repo Slug gives a clear tool error
- [ ] A tool lists Categories with their Entry counts
- [ ] The same search gives the same Entries in the same order as the editor
- [ ] Vault errors arrive as tool errors with their code and message
- [ ] Nothing but protocol messages is written to standard output
- [ ] It starts from another project's directory on Windows
- [ ] The README explains how to register it once for all projects, and how to remove it
- [ ] Tests use a real MCP client connected in memory to a server on a temporary Vault
- [ ] Tried in a real Claude Code session from another project. Registering it changes the curator's own settings, so ask first
