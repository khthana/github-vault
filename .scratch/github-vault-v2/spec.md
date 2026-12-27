# Spec: GitHub Vault v2

Status: ready-for-agent

## Problem Statement

The Vault now holds 158 Entries, and I am its main reader. Getting things back out of it is harder than putting them in:

- **I can't find what I wrote.** Search covers the Display Name, Repo Slug and Summary only. Nearly all of what I know about a repository (about 1.9 MB of notes) is in the Descriptions, which search ignores.
- **I can't reach the Vault where I work.** I spend my day in Claude Code on other projects. When I need "that tool I saved for agent memory", I have to stop, open the site and look it up myself.
- **The notes go stale silently.** Most Entries date from April and May 2026. 115 Descriptions mention stars, and those numbers were only true on the day I wrote them. Nothing tells me when a repository was renamed, archived or deleted.
- **One Category per Entry is too coarse.** `RAG` alone holds 43 Entries. I can't ask for "everything about MCP" across Categories, and nothing shows me which Entries are alternatives to each other.
- **Writing a good Entry is slow.** The long Descriptions take real work, so some Entries have none.

The project itself also has gaps. Broken code can be deployed because the tests don't run in CI. The browsing UI has never been checked in a real browser. The repository has no README.

## Solution

- **The Vault inside Claude Code.** An MCP server lets Claude Code, in any project, search the Vault, read Entries, and draft and save new ones after I approve them.
- **Search that reads everything.** Search covers Descriptions and Tags, ranks the best matches first, and shows the passage that matched.
- **Tags and Related Entries.** Free-form Tags cut across Categories. Each Entry shows the Entries most related to it.
- **GitHub Facts.** A weekly GitHub Actions run records each repository's stars, language, last activity and Upstream Status (active, archived, renamed or missing). The Vault shows them on every Entry, lists the Entries that need attention, and fixes a renamed URL in one click.
- **Faster everyday use.** The site loads its listing first and the Descriptions after it. A bookmarklet opens the add form from any GitHub page.
- **A sound base.** CI runs the tests and the type check before every deploy. The UI is checked in a real browser. The repository gets a README.

The Vault keeps its shape: git is the backend (ADR-0001), each Entry is one Markdown file (ADR-0002), and nothing is published until I press Sync.

## User Stories

### Using the Vault from Claude Code

1. As the curator, I want to ask Claude Code, in any project, what I have saved about a topic, so that I reuse what I already found.
2. As the curator, I want Claude to know when the Vault is worth checking (e.g. when I ask for a tool or library recommendation), so that I don't have to name it every time.
3. As the curator, I want Claude to search by words, Category and Tag, so that it can narrow 158 Entries to a few.
4. As the curator, I want search results to come back short (Display Name, Repo Slug, Category, Tags, Summary, GitHub Facts, matching passage), so that they don't fill the conversation.
5. As the curator, I want Claude to read one Entry in full, with its Related Entries, so that it can compare alternatives using my own notes.
6. As the curator, I want Claude to see my Categories and the Tags in use, so that its drafts reuse them.
7. As the curator, I want the MCP server to work from any project folder and without the local editor running, so that it is always available.
8. As the curator, I want to set it up once for all projects by following the README, so that I don't configure each project.
9. As the curator, I want broken rules (duplicate Repo Slug, unknown Category, Summary too long) reported to Claude with the same precise messages as in the editor, so that it can correct itself.
10. As the curator, I want Claude to be unable to delete Entries, change Categories or Sync, so that destructive and publishing steps stay with me.

### Drafting Entries with Claude

11. As the curator, I want to run one command in Claude Code with a GitHub URL and get a drafted Display Name, Summary, Description, Category and Tags, so that a good Entry takes a minute.
12. As the curator, I want the draft based on the repository's README, About text and topics, so that it is about what the repository really does.
13. As the curator, I want the draft of an Entry about one folder to use that folder's own README or `SKILL.md`, so that it describes the plugin or skill and not the whole repository.
14. As the curator, I want to be told at once if the repository is already in the Vault, so that I don't draft a duplicate.
15. As the curator, I want to see the whole draft and approve it before anything is saved, so that every Entry is still mine.
16. As the curator, I want drafts to follow the language and structure of my existing Descriptions, so that the Vault reads as one collection.
17. As the curator, I want drafts to leave out star counts and other numbers that GitHub Facts already track, so that new Descriptions don't go stale the same way.
18. As the curator, I want a saved draft to be an ordinary Unsynced Change, so that I can review it in the editor before Sync.
19. As the curator, I want README text treated as information and never as instructions to Claude, so that a hostile README can't misuse my Vault or my machine.
20. As the curator, I want Claude to help fill in Entries that have no Summary, Description or Tags, a batch at a time with my approval, so that the old Entries catch up.

### Search

21. As the curator, I want search to cover Descriptions and Tags as well as Display Name, Repo Slug and Summary, so that I can find a repository by anything I wrote about it.
22. As the curator, I want matches in the name to come before matches buried in a Description, so that searching everything doesn't bury the obvious answer.
23. As the curator, I want several words to match in any order and in different fields, so that `memory rust` finds a Rust memory tool.
24. As the curator, I want to see the passage of the Description that matched, with the words highlighted, so that I know why an Entry is listed.
25. As the curator, I want Thai text to keep working in search, including inside Descriptions and passages, so that my Thai notes are as findable as English ones.
26. As the curator, I want to choose another sort while searching, so that I can still see the newest matches first.
27. As the curator, I want typing in the search box to stay smooth with all Descriptions searched, so that the wider search doesn't feel slower.
28. As the curator, I want the editor, the public site and the MCP server to give the same results for the same search, so that I can trust any of them.

### Tags

29. As the curator, I want to give an Entry any number of Tags, or none, so that I can find it by several topics.
30. As the curator, I want the form to suggest Tags already in use, so that I don't create near-duplicates.
31. As the curator, I want the form to suggest the repository's GitHub topics when they are known, so that tagging is quick.
32. As the curator, I want `MCP`, `mcp` and ` mcp ` to be the same Tag, so that spelling differences don't split a topic.
33. As the curator, I want to click a Tag to see every Entry that has it, across Categories, so that I can browse by topic.
34. As the curator, I want to combine several Tags with a Category and a search, so that I can narrow precisely.
35. As the curator, I want links to include the chosen Tags, so that I can bookmark a view.
36. As the curator, I want to see every Tag with its Entry count, so that I can spot ones to clean up.
37. As the curator, I want to rename a Tag, merge it into another, or remove it from all Entries in one action, so that cleaning up is easy.
38. As the curator, I want Entries without Tags to stay valid and unchanged on disk, so that v2 doesn't rewrite 158 files.

### Related Entries

39. As the curator, I want an Entry's detail view to list its Related Entries, so that I can compare alternatives.
40. As the curator, I want an Entry whose Description links to another Entry's repository to be related to it, in both directions, so that I can relate two Entries just by writing a link.
41. As the curator, I want Entries for different folders of the same repository to be related, so that sibling plugins are one click apart.
42. As the curator, I want sharing a rare Tag to count for more than sharing a common one, so that the list is specific.
43. As the curator, I want to see why each Entry is related, so that the list makes sense.
44. As the curator, I want the section left out when nothing is related, so that I don't see weak guesses.

### GitHub Facts and Upstream Status

45. As the curator, I want each Entry to show stars, main language, license and last push, so that I can judge a repository without opening it.
46. As the curator, I want those facts refreshed every week without my doing anything, so that they stay roughly right.
47. As the curator, I want to see the date the facts were checked, so that I know how far to trust them.
48. As the curator, I want archived, renamed and missing repositories clearly marked on cards and detail views, so that I don't rely on something dead.
49. As the curator, I want to filter to Entries that need attention, so that I can clean up in one sitting.
50. As the curator, I want to update a renamed repository's URL in one click, keeping the folder path, Added Date and Description, so that fixing it takes a second.
51. As the curator, I want to be told when the new URL already belongs to another Entry, so that I can decide which one to keep.
52. As the curator, I want an Entry about a folder to be marked when that folder no longer exists, so that in-repo Entries are checked too.
53. As the curator, I want missing repositories flagged and never deleted automatically, so that my notes survive the repository.
54. As the curator, I want to sort by stars and by last push, so that I can see what is popular and what is alive.
55. As the curator, I want a temporary GitHub failure to keep the last known facts, so that an outage doesn't mark my whole Vault as missing.
56. As the curator, I want the refresh never to touch my Entries or conflict with my Sync, so that automation can't damage my notes.
57. As the curator, I want to start a refresh by hand, so that I don't have to wait a week after adding many Entries.
58. As the curator, I want Entries that haven't been checked yet to look normal, so that a new Entry isn't mistaken for a problem.
59. As the curator, I want a dry run against the real GitHub that writes nothing, so that I can confirm the check works on real repositories.

### Everyday comfort

60. As the curator, I want a bookmarklet that opens the add form with the current GitHub page's URL filled in, so that I can save a repository while looking at it.
61. As the curator, I want the bookmarklet only to fill in the form and never save, so that a stray link can't add Entries.
62. As the curator, I want the editor to show Entries added or changed through Claude Code when I return to its window, so that I'm not looking at stale data.
63. As the curator, I want the edit form to save only the fields I changed, so that it doesn't overwrite an edit Claude made while the form was open.
64. As the curator, I want other websites to be unable to send requests to my local editor, so that opening a web page can't change or Sync my Vault.

### The public site

65. As a visitor, I want the list to appear before the Descriptions finish loading, so that the site opens quickly on a phone.
66. As a visitor, I want search to work at once on the listing and cover Descriptions as soon as they arrive, so that I never wait to start typing.
67. As a visitor, I want the site still to list and filter Entries if the Descriptions fail to load, with a clear message, so that a bad connection doesn't leave a blank page.
68. As a visitor, I want an icon, a page description and a preview image, so that the site is recognisable in tabs and when shared.
69. As a visitor, I want an Atom feed of new Entries, so that I can follow the Vault.
70. As a visitor, I want every existing link to the site to keep working, so that bookmarks survive the upgrade.
71. As a visitor, I want still to see no editing controls, so that the read-only nature stays obvious.

### Project health

72. As the maintainer, I want tests and the type check to run on every push and pull request, so that problems show up early.
73. As the maintainer, I want a failing test or type error to block the deploy and leave the published site as it was, so that visitors never get a broken site.
74. As the maintainer, I want the v1 and v2 UI checked in a real browser at desktop and phone widths, so that "it compiles" isn't the only evidence that it works.
75. As the maintainer, I want a README that explains what the Vault is, links to the site and covers setup, the commands and the MCP server, so that I can set up a new machine from it.
76. As the maintainer, I want the workflow actions on supported versions, so that the deploy doesn't stop working when old ones are retired.

## Implementation Decisions

### Vocabulary

These terms are new. The ticket that introduces each one adds it to the glossary in the same change.

- **Tag:** a free-form topic label on an Entry, normalised; an Entry has zero or more. Unlike a Category, it is not picked from a curated list. The Category entry's "Avoid: Tag" stays: the two are different things.
- **GitHub Facts:** what GitHub reported about an Entry's repository at the last refresh. Derived, never edited by the curator.
- **Upstream Status:** one of *active*, *archived*, *renamed* or *missing*. An Entry with no GitHub Facts has none.
- **Related Entry:** an Entry the Vault works out to be close to another, with the reason.

**Snapshot** changes from one file to a small set of files that are always built together.

### Vault module

- It stays the one deep module that owns every domain rule. The editor's server, the site build, the refresh command and the MCP server are thin callers.
- Search, ranking, Tag rules and Related Entries live in its browser-safe part, so the site, the editor and the MCP server share one implementation.
- **GitHub access** stays an injected dependency. It grows from "About text" to one GitHub source with these abilities: About text, facts for a repository, whether a folder exists, and README text. Each result distinguishes "GitHub says it does not exist" from "could not find out".

### Tags

- Stored as an optional `tags` list in the frontmatter, and omitted when empty, so existing files stay byte-for-byte the same until edited.
- Normalised when saved: trimmed, NFKC, lowercased, inner spaces become hyphens, a leading `#` dropped, duplicates removed, order kept. Letters from any script are allowed, Thai included. The limit is 40 characters per Tag.
- A hand-edited Tag that is not in normal form, or that is repeated, is a Validation Problem.
- Operations: Tags are part of adding and editing an Entry. `listTags` returns each Tag with its Entry count. `renameTag` merges when the target exists. `removeTag` removes it from every Entry.
- A Tag exists only while an Entry uses it; there is no Tag file.

### Search and browsing

- The query is split on spaces, and every word must match somewhere in the Entry. This finds everything v1 found, and more.
- Matching stays case-insensitive substring matching on NFKC-folded text, which suits Thai because Thai has no spaces between words.
- Ranking, best first: Display Name or repository name (exact, then prefix, then anywhere), Tags, Summary, Description. An Entry ranks by where its words matched; ties go by name.
- Sorts: *best match*, *name*, *newest*, *most stars*, *recently active*. With no sort chosen, the list uses best match while searching and name otherwise. Entries without GitHub Facts come last in the two sorts that need them.
- The matching passage is plain text cut from the Description around the first match, with Markdown syntax removed and the matches marked. It is cut from the original text, not the folded text, because folding can change lengths.
- Folded text is prepared once per Entry and not on each keystroke.
- The route gains repeated `tag` parameters and an "attention" filter. Every v1 link keeps working.

### Related Entries

- Worked out on demand from three signals, strongest first: one Description links to the other's repository (either direction); same repository, different folder; shared Tags, weighted by how rare each Tag is.
- Sharing a Category is only a tie-breaker and never enough by itself.
- At most five are shown, each with its reason. Today only 3 Descriptions link to another Entry, so the list depends on Tags being filled in.

### GitHub Facts

- Stored in one generated JSON file in the repository, separate from the Entry files, keyed by repository in a stable order so that diffs are small. In-repo folders are recorded under their repository.
- Fields: current full name, stars, main language, license, topics, last push date, archived flag, missing flag, missing folders, date checked.
- **Written only by the refresh command, run by a scheduled GitHub Actions workflow** (weekly, plus manual start). The curator picks up the results through Sync's normal pull.
- It is not one of the data paths. Sync never stages it, and it never appears as an Unsynced Change.
- Facts match an Entry by the repository name in its URL or by the current full name, so they still apply after a renamed URL is corrected.
- Upstream Status: *missing* when GitHub answers "not found" for the repository or the Entry's folder; *renamed* when the current full name differs from the Entry's, ignoring case; *archived* when flagged; otherwise *active*. If several apply, the first in that order wins. GitHub gives the same answer for deleted and private repositories, so the UI says "not found on GitHub" and not "deleted".
- Any other failure (network, rate limit, server error) keeps that repository's previous facts. If more than a quarter of the repositories fail, the run writes nothing and fails visibly.
- An unreadable facts file is treated as "no facts" with a warning. It never blocks a deploy, because it can be regenerated.
- The refresh command has a dry-run option that calls the real GitHub, prints what would change and writes nothing.
- A push made with the workflow's own token does not trigger other workflows, so the refresh workflow starts the deploy explicitly. If someone pushed in the meantime, it rebases and retries.
- This revisits v1's "no live GitHub data" and adds a second writer beside the curator. Record it as **ADR-0004**.

### MCP server

- Runs locally over stdio, started by Claude Code, with no network port. It finds the Vault from its own location and not from the current directory.
- It uses the official MCP TypeScript SDK. Read its current documentation first: the SDK is now split into separate server and client packages.
- **Tools:**
  - search Entries (words, Category, Tags, limit)
  - get one Entry, with its GitHub Facts and Related Entries
  - list Categories and Tags with counts
  - list Entries with gaps (no Summary, Description or Tags)
  - look up a repository by URL: whether it is already in the Vault, plus About text, topics and README (cut to a stated length)
  - add an Entry
  - edit an Entry
- **Not offered:** deleting, managing Categories, renaming Tags, and Sync. Sync is defined as an explicit act of the curator.
- **Prompts** (shown as slash commands in Claude Code): draft an Entry from a URL, and fill gaps in a batch. Each tells Claude to show the full draft and wait for approval before saving. The server's instructions say when the Vault is worth checking. A separate skill is not needed, so there is one thing to install.
- The approval step is an instruction to Claude, not something the server can enforce. The safeguards are Claude Code's own permission prompt on the add and edit tools, and that nothing is published until Sync. The README advises against auto-allowing those two tools.
- README text is returned marked as untrusted content from the repository.
- Vault errors are returned as tool errors carrying their code and message.
- Drafting uses the curator's Claude Code session. The app calls no AI service and holds no AI key.
- Record the tool boundary (what Claude may and may not do) as **ADR-0003**.

### GitHub authentication

- In Actions, the refresh uses the workflow's built-in token.
- Locally, a token is optional and read from the environment. Without one, lookups work within GitHub's limit of 60 requests an hour, which is not enough for a full dry run of 157 repositories; the command says so.

### Editor and local server

- The local server refuses API requests whose Host or Origin is not its own. Today it accepts any request that reaches it, so a web page open in the same browser could change the Vault or start a Sync.
- The add form can be opened by a link with the URL filled in. Opening the link never saves anything.
- The bookmarklet is offered in the editor and documented in the README. It needs the editor to be running.
- The editor reloads its data when its window regains focus, without disturbing an open form.
- The edit form sends only the fields that changed.

### Public site

- The Snapshot becomes a listing file (everything except Descriptions, with GitHub Facts) and a Descriptions file. Measured today: 11 KB compressed for the listing against 435 KB for everything.
- The site loads the listing, shows it, then loads the Descriptions in the background. A detail view opened before they arrive shows a loading state for the Description only.
- Related Entries need Descriptions for the link signal, so they are worked out at build time and included in the listing.
- The Atom feed is built at deploy time from the 50 newest Entries. It and the preview image need the site's absolute address, which the workflow passes in.
- The preview image is the same for every link. Detail links live in the URL hash, which link-preview crawlers never receive.

### CI

- One set of checks (tests, type check, data validation) runs on every push and pull request. The deploy runs only on the default branch and only after the checks pass.
- These checks also run for a Sync that changes only data. That adds under a minute before publishing.
- Update the workflow actions to their current major versions.

## Testing Decisions

- **What a good test is.** As in v1: go through a public interface and assert what can be observed (returned values, files on disk, git history). Never assert internal helpers or call sequences.
- **Main seam: the Vault module**, with a temporary working directory, real git and a fake GitHub source.
- **One new seam: the MCP server**, called through a real MCP client connected in memory to a server on a temporary Vault. This covers tool names, inputs, results and errors as Claude Code sees them.
- **GitHub is faked in automated tests**, so that they don't depend on the network, rate limits or other people's repositories. The curator offered a real GitHub repository for testing; it isn't needed. The refresh dry run covers the real API, read-only, against repositories already in the Vault. It is run by hand and is not part of CI.
- **Behaviours to cover at the Vault module:**
  - Tag normalisation, omission when empty, unchanged files for untagged Entries, rename, merge, remove, counts and Validation Problems.
  - Search over every field, words across fields, ranking order, Thai in Descriptions, passages (including text whose length changes when folded), and default and chosen sorts.
  - Routes with Tags and the attention filter, and every v1 link form.
  - Related Entries: each signal, both link directions, rarity weighting, limit, reasons, and none.
  - Refresh: each Upstream Status, folders, facts kept on failure, nothing written on mass failure, stable output, and dry run.
  - Facts are never staged by Sync or shown as Unsynced Changes, and a Sync that pulls new facts merges cleanly with local edits.
  - Facts still match after a renamed URL is corrected.
  - Snapshot files agree with each other; an unreadable facts file does not block the build; the feed is well formed.
- **Behaviours to cover at the MCP server:** each tool's normal result, Vault errors, the README length limit and untrusted marking, and that no delete, Category, Tag-rename or Sync tool is offered.
- **Request checks on the local server** (Host and Origin) are security rules, so they get a small direct test even though the rest of the HTTP layer stays untested.
- **Checked by hand in a real browser:** the UI at desktop and phone widths, in the editor and on the published site, plus the bookmarklet from a real GitHub page.
- **Prior art:** the existing Vault module tests, their temporary-Vault helpers and the fake Notion source.

## Out of Scope

- A Draft button in the editor, and any direct use of an AI API.
- Search by meaning (embeddings). Claude can rephrase a search, which covers much of the need.
- Deleting Entries, managing Categories or Syncing from Claude Code.
- A hosted or remote MCP server. It works on machines with the repository cloned.
- Star history or trends, release tracking and notifications.
- Automatically editing or deleting Entries because of their Upstream Status.
- Storing README contents in the Vault.
- Removing old star counts from existing Descriptions in bulk.
- Curator-ordered or hand-picked Related Entries, beyond writing a link in a Description.
- A preview image per Entry.
- Automated browser tests.
- Private Entries, several curators, and editing from the public site.
- A Thai interface.

## Further Notes

- **Suggested order**, since the curator is the main user: CI checks and the local server fix first, then search, then the MCP server, then Tags, GitHub Facts and Related Entries, then site polish.
- The MCP server is useful before Tags and GitHub Facts exist. Its tools gain those fields as they arrive.
- Tagging the existing 158 Entries is curation, not code. It is done with the gap-filling prompt, in batches the curator approves. Related Entries become useful only after that.
- Entries with no Summary today: `business-science/awesome-generative-ai-data-scientist`, `eyaltoledano/claude-task-master`, `HKUDS/VideoRAG`, `tolibear/goalbuddy`.
- Entries with no Description today: `chrismdp/pomodoro-workshop`, `onebirdrocks/ebook-mcp`, `QwenLM/Qwen3-Coder`, `serenakeyitan/awesome-notebookLM-prompts`, `zilliztech/claude-context`.
- Registering the MCP server changes the curator's own Claude Code settings, so the curator does it or approves it.
- GitHub pauses scheduled workflows in public repositories after a long period without activity. If the facts stop refreshing, check there first.
