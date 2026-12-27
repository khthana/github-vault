# 05 — Search everything, best match first

**What to build:** Searching finds an Entry by anything written about it, Description included. The most obvious match comes first, and each result shows the passage that matched. It behaves the same in the editor and on the public site.

- **Words:** the query is split on spaces and every word must match somewhere in the Entry, in any order and any field.
- **Ranking:** Display Name or repository name (exact, then prefix, then anywhere), then Summary, then Description. Ties go by name. Leave room for Tags between name and Summary (ticket 08).
- **Sort:** with none chosen, best match while searching and name otherwise. A chosen sort always wins.

Spec: stories 21–28; "Search and browsing".

**Blocked by:** None — can start immediately

**Status:** ready-for-agent

- [ ] Words found only in a Description find the Entry, in Thai and English
- [ ] Several words match across different fields, in any order
- [ ] Results follow the ranking above
- [ ] The passage is plain text around the first match, without Markdown syntax, with the matches highlighted; it is shown only when the Description is what matched
- [ ] Passages are correct when folding changes a text's length (e.g. Thai SARA AM), and never cut a character in half
- [ ] Highlighting cannot inject HTML from a Description
- [ ] "Best match" is offered as a sort only while searching
- [ ] Every v1 link still opens the same view; a chosen sort is kept in the link
- [ ] Typing stays smooth with the real Vault: text is folded once per Entry and not on each keystroke
- [ ] Tests are at the Vault module's public interface
