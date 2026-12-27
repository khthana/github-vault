# Claude may read the Vault and save approved drafts; the rest stays with the curator

The MCP server lets Claude Code search and read the Vault, look up a repository on GitHub, and add or edit an Entry. It deliberately offers no way to delete an Entry, manage Categories or Sync: those destroy, restructure or publish, and the curator can do them in the editor. A test asserts the list of tools, so widening it is a decision and not an accident.

Every draft is to be shown to the curator and approved before it is saved. This is an instruction to Claude and **the server cannot enforce it**: a tool call looks the same whether or not anyone approved it. What actually limits the damage is Claude Code's own permission prompt on the add and edit tools (so they should not be auto-allowed), and that a saved Entry is an Unsynced Change that nobody else sees until the curator presses Sync. Sync publishes every Unsynced Change, reviewed or not, so reviewing first is up to the curator. We considered a server-side approval step, such as a one-time code to type in, and rejected it as friction that repeats what the permission prompt already does.

Text from GitHub (About text, topics, README, its file name) is written by strangers and read by an assistant that can act, so it is returned apart from the Vault's own facts, in a block marked as untrusted that the text itself can't close. This lowers the risk of a hostile README steering Claude; it does not remove it, which is another reason for the narrow set of tools.

Drafting uses the curator's own Claude Code session. The app calls no AI service and holds no AI key. A GitHub token is optional, read from the environment, and never shown.
