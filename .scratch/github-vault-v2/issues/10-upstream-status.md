# 10 — Upstream Status

**What to build:** The curator sees at a glance which repositories were archived, renamed or can no longer be found, lists just those, and corrects a renamed URL in one click.

An Entry's status is the first that applies: *missing* (the repository or the Entry's folder is not found), *renamed* (GitHub's current full name differs, ignoring case), *archived*, otherwise *active*. An Entry without GitHub Facts has no status.

Spec: stories 48–53, 58; "GitHub Facts".

**Blocked by:** 09 — GitHub Facts

**Status:** ready-for-agent

- [ ] Archived, renamed and missing are marked on cards and detail views, and not by colour alone
- [ ] Missing reads "not found on GitHub", because GitHub answers the same for deleted and private repositories
- [ ] An attention filter lists exactly the missing, renamed and archived Entries, combines with the other filters, and has a link
- [ ] In the editor, one click updates a renamed Entry's URL, keeping the folder path, Added Date, Description and Tags
- [ ] If the new Repo Slug is already in the Vault, the message names that Entry and nothing changes
- [ ] After the correction the facts still apply and the Entry is no longer marked renamed
- [ ] Nothing is ever deleted or edited automatically
- [ ] The public site shows the marks and the filter but no correction button
- [ ] The MCP tools include the status
- [ ] The glossary gains "Upstream Status"
