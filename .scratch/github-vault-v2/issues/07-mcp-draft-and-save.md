# 07 — Draft and save an Entry from Claude Code

**What to build:** The curator runs one command in Claude Code with a GitHub URL. Claude reads the repository, drafts the Display Name, Summary, Description and Category in the style of the existing Entries, and shows the whole draft. After approval it is saved as an ordinary Unsynced Change, ready to review in the editor and Sync.

The Vault's GitHub access grows from "About text" to one injected GitHub source that also gives topics and README text. Each answer distinguishes "does not exist" from "could not find out". Do this first, keeping today's add behaviour unchanged.

Spec: stories 9–19; "Vault module", "MCP server", "GitHub authentication".

**Blocked by:** 06 — Search and read the Vault from Claude Code

**Status:** done

- [x] A tool looks up a repository by URL and returns whether it is already in the Vault, plus About text, topics and README
- [x] For a folder inside a repository, the folder's own README or `SKILL.md` is used, falling back to the repository's README
- [x] The README is cut to a stated length, says when it was cut, and is marked as untrusted content from the repository
- [x] Missing repository, rate limit and network failure give different messages
- [x] A GitHub token is optional and read from the environment; it never appears in output or errors
- [x] Tools add and edit an Entry; an edit changes only the fields given
- [x] A prompt drafts an Entry from a URL. It tells Claude to stop if the Entry exists, match the language and structure of existing Descriptions, leave out star counts and similar numbers, and show the draft and wait for approval before saving
- [x] No tool deletes, manages Categories or Syncs, and a test asserts this
- [x] ADR-0003 records what Claude may and may not do in the Vault, and that the approval step is an instruction and not enforced
- [x] The README documents the command and advises against auto-allowing the add and edit tools
- [x] Automated tests use a fake GitHub source; one real public repository is tried by hand, saving into a temporary clone

## Comments

- GitHub is faked at the HTTP level in the tests, so the wording of failures and the handling of the token are tested through the MCP client too.
- The README is cut to 20,000 characters. The result says so, and says whose README it is.
- A renamed repository is looked up in the Vault under both names, and the draft gets the new URL.
- `add_entry` needs a Summary and a Display Name. The editor fills in blank ones, but here that would save something the curator had not seen.
- If the repository is already in the Vault and GitHub can't be reached, the answer still says that it is in the Vault.
- A folder that doesn't exist is refused as `folder-not-found`. Branch names with a slash can't be read from a link, so those are refused too unless the shorter reading happens to exist.
- The editor never sends the token, so adding there works as before even if `GITHUB_TOKEN` is wrong.
- Not tried for real: a token, a README over 1 MB, and private or empty repositories.
- Tried in real Claude Code sessions, saving into a temporary clone: `modelcontextprotocol/servers/src/memory` was drafted in the style of the existing Entries, approved, and saved; the data then passed validation. For a repository already in the Vault, Claude stopped without drafting.
