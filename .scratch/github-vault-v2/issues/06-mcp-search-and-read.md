# 06 — Search and read the Vault from Claude Code

**What to build:** In Claude Code, in any project, the curator can ask "what have I saved about X?" and get an answer from the Vault. Claude can search, open one Entry in full, and see the Categories. It knows from the server's instructions when the Vault is worth checking.

This is a local MCP server over stdio, a thin caller of the Vault module. It opens no port, doesn't need the editor to be running, and finds the Vault from its own location and not from the current directory. Read the official MCP TypeScript SDK's current documentation before choosing packages; it is now split into server and client packages.

Spec: stories 1–9; "MCP server".

**Blocked by:** 04 — README; 05 — Search everything, best match first

**Status:** done

- [x] A search tool takes words, Category and a limit, and returns short results: Display Name, Repo Slug, Category, Summary and matching passage, never whole Descriptions
- [x] Search results say how many Entries matched in total when the limit cuts the list
- [x] A tool returns one Entry in full; an unknown Repo Slug gives a clear tool error
- [x] A tool lists Categories with their Entry counts
- [x] The same search gives the same Entries in the same order as the editor
- [x] Vault errors arrive as tool errors with their code and message
- [x] Nothing but protocol messages is written to standard output
- [x] It starts from another project's directory on Windows
- [x] The README explains how to register it once for all projects, and how to remove it
- [x] Tests use a real MCP client connected in memory to a server on a temporary Vault
- [x] Tried in a real Claude Code session from another project. Registering it changes the curator's own settings, so ask first

## Comments

- Built on version 2 of the official SDK, which has separate server and client packages. The client is used by the tests only.
- Tried in a real Claude Code session in another folder, with a configuration for that one run, so the curator's settings were not changed. Asked for agent memory tools without naming the Vault, Claude searched in English and Thai, read five Entries and answered from them.
- The commands to register, check and remove it were tried with a temporary settings folder. Registering it on the curator's machine is left to the curator.
- One test starts the real process in another folder, beyond the in-memory seam. It covers what the in-memory tests can't: where the server finds the Vault, and what it writes to standard output.
- An unknown Category is an error here, while the editor shows an empty list, so that Claude can correct itself.
- One unreadable Entry file makes every tool fail and name the file, as in the editor.
- Review found three defects, all fixed: an Entry couldn't be read by its GitHub URL; a misspelt argument was ignored, which listed the whole Vault as if the search had worked; and a file with broken YAML was not named (also in the editor).
- With the real Vault, the longest Entry and the largest search are estimated at 8,000 to 13,000 tokens, under Claude Code's limit of 25,000 for one result.
