# 05 — Search everything, best match first

**What to build:** Searching finds an Entry by anything written about it, Description included. The most obvious match comes first, and each result shows the passage that matched. It behaves the same in the editor and on the public site.

- **Words:** the query is split on spaces and every word must match somewhere in the Entry, in any order and any field.
- **Ranking:** Display Name or repository name (exact, then prefix, then anywhere), then Summary, then Description. Ties go by name. Leave room for Tags between name and Summary (ticket 08).
- **Sort:** with none chosen, best match while searching and name otherwise. A chosen sort always wins.

Spec: stories 21–28; "Search and browsing".

**Blocked by:** None — can start immediately

**Status:** done

- [x] Words found only in a Description find the Entry, in Thai and English
- [x] Several words match across different fields, in any order
- [x] Results follow the ranking above
- [x] The passage is plain text around the first match, without Markdown syntax, with the matches highlighted; it is shown only when the Description is what matched
- [x] Passages are correct when folding changes a text's length (e.g. Thai SARA AM), and never cut a character in half
- [x] Highlighting cannot inject HTML from a Description
- [x] "Best match" is offered as a sort only while searching
- [x] Every v1 link still opens the same view; a chosen sort is kept in the link
- [x] Typing stays smooth with the real Vault: text is folded once per Entry and not on each keystroke
- [x] Tests are at the Vault module's public interface

## Comments

- When several words are searched, a name that holds the whole phrase comes before names that hold the words apart.
- An address linked from a Description can also be searched. If only the address matched, it is the passage.
- Descriptions are read with the same Markdown parser that displays them. One Description starts with a leftover `<empty-block/>` from Notion, which makes its page show raw Markdown; search reads past the tag, the page is unchanged.
- Measured in Chrome with the real Vault (158 Entries, development build): about 160 ms for the first letter typed, when Descriptions are read once, then 17 to 63 ms a letter.
- Thai has no spaces between words, so a search for "ความจำ" also finds "ความจำเป็น".
- Review found two defects, both fixed: a passage could leave out the word that brought the Entry up, and a match in the owner's name ranked as a match in the repository's name. An owner match now ranks between names and Summary; a Repo Slug typed in full still comes first.
