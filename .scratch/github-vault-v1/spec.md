# Spec: GitHub Vault v1

Status: ready-for-agent

## Problem Statement

I keep coming across GitHub repositories worth remembering, but I have nowhere good to keep them. Browser bookmarks and GitHub stars hold no notes of my own, can't be grouped the way I think about them, and aren't a page I can open from anywhere or share. I want one public catalogue of repositories, with my own short and long notes on each, that I can browse from any browser. I also want to curate it comfortably on my own machine, without running or paying for a server.

## Solution

GitHub Vault is a single GitHub repository that holds both the app and the data.

- **Read-only site.** Anyone can browse the Vault on GitHub Pages: a searchable, filterable list of Entries, plus a detail view that renders each Entry's Description.
- **Local editor.** On my machine, the same UI runs with editing turned on. I can add, edit and delete Entries and manage Categories. Changes stay local as Unsynced Changes until I press **Sync**.
- **Sync.** Sync commits the data files, pulls in anything changed elsewhere, and pushes. GitHub Actions then rebuilds and redeploys the public site.

There is no backend: git is the storage and the sync mechanism (ADR-0001). Each Entry is one Markdown file (ADR-0002).

## User Stories

### Adding Entries

1. As the curator, I want to add an Entry by pasting a GitHub repository URL, so that cataloguing a repo takes seconds.
2. As the curator, I want the Repo Slug derived from the URL automatically, so that I never type `owner/repo` by hand.
3. As the curator, I want URLs that differ only in casing, a trailing slash, a `.git` suffix or a branch marker (`/tree/<branch>`, `/blob/<branch>`) to be normalised to the same Repo Slug, so that sloppy pastes still work.
3a. As the curator, I want to add an Entry for one folder inside a repository (e.g. a single plugin or skill), so that several plugins or skills from the same repository can each be their own Entry.
4. As the curator, I want adding a repo already in the Vault to be rejected with a message naming the existing Entry, so that I never get duplicates.
5. As the curator, I want non-GitHub or malformed URLs rejected with a clear message, so that the Vault only contains GitHub repositories.
6. As the curator, I want the Display Name pre-filled from the repository name, so that I only change it when I want a nicer label.
7. As the curator, I want the Summary pre-filled from the repository's GitHub "About" text, so that most Entries need no typing.
8. As the curator, I want to still be able to add the Entry when the "About" lookup fails or returns nothing (offline, rate-limited, private or missing repo), so that a flaky network never blocks me.
9. As the curator, I want to choose exactly one Category for the Entry from my list, so that every Entry is classified.
10. As the curator, I want to write a Markdown Description with a live preview, so that I can see how it will look on the public site.
11. As the curator, I want the Added Date recorded automatically, so that I can later sort by recency without entering dates.

### Editing and deleting Entries

12. As the curator, I want to edit an Entry's Display Name, Summary, Category and Description, so that my notes stay current.
13. As the curator, I want to correct an Entry's URL when the upstream repo is renamed or transferred, so that the link stays right.
14. As the curator, I want an Entry whose URL I corrected to keep its Added Date and Description, so that it stays the same Entry.
15. As the curator, I want a URL correction to be rejected if the new Repo Slug belongs to another Entry, so that uniqueness holds.
16. As the curator, I want to delete an Entry after a confirmation step, so that I don't lose notes by mis-clicking.
17. As the curator, I want the Summary limited to one line of at most 300 characters (line breaks become spaces), with listing cards clamping it to two or three lines, so that cards stay tidy without forcing me to cut my notes.

### Managing Categories

18. As the curator, I want to add a Category, so that I can classify new kinds of repos.
19. As the curator, I want to rename a Category and have every Entry in it follow automatically, so that renaming is one action.
20. As the curator, I want removing a Category that still has Entries to be refused, with a message saying how many Entries use it, so that no Entry is ever left without a Category.
21. As the curator, I want to remove an unused Category, so that the list stays clean.
22. As the curator, I want Category names to be unique, ignoring letter case, so that I don't end up with both `Tool` and `tool`.
23. As the curator, I want to see how many Entries each Category has, so that I know what I'm about to rename or remove.

### Sync

24. As the curator, I want edits to be written to disk immediately but not published, so that I can review before publishing.
25. As the curator, I want to see the number and list of Unsynced Changes (added, edited and deleted Entries; Category changes), so that I know what Sync will publish.
26. As the curator, I want one Sync button that commits, pulls with rebase and pushes, so that publishing is one action.
27. As the curator, I want the commit message generated from the changes (e.g. `Add facebook/react; Edit vercel/next.js`), so that the git history is readable without effort.
28. As the curator, I want Sync to commit only Vault data files, so that unrelated code I'm editing in the same repo is never swept in.
29. As the curator, I want Sync to merge cleanly when I edited different Entries on different machines (or on github.com), so that working from more than one place just works.
30. As the curator, I want Sync to stop and name the conflicting files when the same Entry changed in two places, so that nothing is silently overwritten.
31. As the curator, I want a clear message when Sync fails for other reasons (no remote, authentication, network), so that I know what to fix.
32. As the curator, I want Sync with no Unsynced Changes to still pull remote changes, so that my local Vault catches up.
33. As the curator, I want the editor to reflect pulled changes after Sync, so that I'm never looking at stale data.

### Browsing the public site

34. As a visitor, I want to see all Entries as cards showing Display Name, Repo Slug, Category and Summary, so that I can scan the Vault quickly.
35. As a visitor, I want to search by Display Name, Repo Slug and Summary, Thai text included, so that I can find a repo I half remember.
36. As a visitor, I want to filter by Category, so that I can browse one kind of repo at a time.
37. As a visitor, I want to sort by name or by Added Date (newest first), so that I can find recent additions.
38. As a visitor, I want to combine search, Category filter and sort, so that I can narrow results precisely.
39. As a visitor, I want a detail view with the rendered Description and a button to the GitHub repo, so that I can read the curator's notes and then visit the repo.
40. As a visitor, I want detail views and filter states to have shareable URLs, so that I can link someone to a specific Entry.
41. As a visitor, I want the site to work on a phone, so that I can browse it anywhere.
42. As a visitor, I want no editing controls anywhere on the public site, so that the read-only nature is obvious.
43. As a visitor, I want Markdown in Descriptions rendered safely (no script execution), so that browsing the Vault is safe.

### Importing from Notion (one-time)

48. As the curator, I want to import my existing GitHub notes from the three Notion databases (RAG GitHub; Claude Code: Coding Tools & Skills (GitHub); Claude : Design / Knowledge / Research (Github)) in one run, so that I don't retype about 160 Entries.
49. As the curator, I want each Notion row's Name, URL, Text and page body to become the Entry's Display Name, URL, Summary and Description, so that nothing I wrote is lost.
50. As the curator, I want rows with the same Repo Slug merged into one Entry, so that the duplication that motivated this app disappears.
51. As the curator, I want a merged Entry's Descriptions concatenated under headings naming their source rows when they differ, so that no note is silently dropped.
52. As the curator, I want a merged Entry to take the earliest Notion creation date as its Added Date and the Category of the most recently edited row, so that the merge is predictable.
53. As the curator, I want Categories created from the database plus its sub-type (e.g. `AI-Coding :: Tools & Frameworks`, `Claude :: Research`, `RAG`), falling back to the database prefix alone when the sub-type is empty, so that my existing grouping carries over.
54. As the curator, I want rows without a URL or with a non-GitHub URL skipped, so that the Vault only holds GitHub Entries.
55. As the curator, I want URLs that were accidentally pasted twice back-to-back repaired automatically, so that those rows still import.
56. As the curator, I want an import report listing merged, skipped and repaired rows, so that I can review the result before Sync.
57. As the curator, I want the import to only read from Notion, so that my Notion workspace is never changed.

### Running and deploying

44. As the curator, I want to start the local editor with a single command, so that curating is effortless.
45. As the curator, I want every push to the default branch to rebuild and redeploy the public site through GitHub Actions, so that I never deploy by hand.
46. As the curator, I want the build to fail loudly when a data file is invalid (bad frontmatter, unknown Category, duplicate Repo Slug), so that a hand edit on github.com can't publish a broken Vault.
47. As the curator, I want data files to stay readable and hand-editable, so that I can fix things directly on github.com if I'm away from my machine.

## Implementation Decisions

- **Language and stack.** TypeScript throughout. Vite + React for the UI and Node for the local server, in a single repository that also holds the data (ADR-0001). The UI is in English; user-authored content may be in any language, including Thai.
- **Storage format** (ADR-0002):
  - Each Entry is one Markdown file named after its Repo Slug, lowercased, with `/` replaced by `__` (e.g. `owner__repo`, or `owner__repo__plugins__playground` for an in-repo path).
  - The Repo Slug is `owner/repo`, optionally followed by an in-repo path; branch markers (`tree/<branch>`, `blob/<branch>`) are stripped. A path that points at a file (e.g. `.../SKILL.md`, `README.md`) keeps the containing folder's path.
  - The YAML frontmatter holds `url`, `displayName`, `category`, `summary` and `addedDate` (ISO date). The Markdown body is the Description.
  - The Category list is a YAML file of names.
  - The Repo Slug is derived from `url` and is not stored separately.
- **Vault module (the core and the single test seam).** A deep module that owns every domain rule and works against a working directory. Its interface:
  - **Entries:** `listEntries`, `getEntry(slug)`, `addEntry({url, displayName?, summary?, category, description?})`, `editEntry(slug, changes)` (including a URL correction that renames the file), `deleteEntry(slug)`.
  - **Categories:** `listCategories` (with Entry counts), `addCategory`, `renameCategory(old, new)` (rewrites affected Entries), `removeCategory` (refused while in use).
  - **Status:** `unsyncedChanges()`, which reports added, edited and deleted Entries plus Category changes, from git status limited to data paths.
  - **Sync:** `sync()` runs, in order: stage data paths only, commit with a generated message if anything is staged, `pull --rebase`, then `push`. It returns a result of either success (with counts) or one of: conflict (with file list, rebase aborted so the working tree is left clean and edits preserved), no-remote, auth or network failure.
  - **Validation and snapshot:** `validate()` and `buildSnapshot()`. `buildSnapshot()` returns one JSON document with all Entries and Categories for the static site, and fails on invalid data.
  - **Errors:** domain errors are typed (e.g. duplicate Repo Slug, invalid GitHub URL, unknown Category, Category in use) so the UI can show precise messages.
- **About lookup.** Fetching the GitHub "About" text is a dependency injected into the Vault module (one function from Repo Slug to optional text). The real implementation calls the unauthenticated GitHub REST API. Any failure yields "no summary"; it never fails `addEntry`.
- **Git access.** The module shells out to the system `git` and relies on the user's existing credentials. It needs no tokens of its own.
- **Notion import.**
  - A one-time command, separate from the editor UI, reads the three Notion data sources through the Notion CLI (`ntn`, already authenticated on the curator's machine). It fetches rows plus each page's Markdown body.
  - The Notion reading is an injected source (rows in, plain objects out) so the merge logic is testable without Notion.
  - Entries are written through a Vault module operation `importEntries(records)`, which may set the Added Date explicitly (the only path that can) and creates missing Categories.
  - The run is idempotent on an empty Vault and refuses to overwrite existing Entries, reporting them as conflicts instead.
  - Category mapping: the RAG GitHub database maps to `RAG`; Claude Code: Coding Tools & Skills (GitHub) maps to `AI-Coding`; Claude : Design / Knowledge / Research (Github) maps to `Claude`. Each is suffixed with ` :: <ประเภทย่อย>` when the sub-type is set.
  - The report is written as a Markdown file for review and is not a Vault data file.
- **Local server.** A thin Node HTTP layer that maps JSON routes one-to-one onto Vault module operations. It serves the UI with editing enabled and listens on localhost only.
- **UI modes.** One React codebase:
  - **Edit mode:** in the local build it reads and writes through the local server.
  - **Read-only mode:** the Pages build reads only the snapshot JSON emitted at build time. Editing controls are excluded from this build entirely, not just hidden.
- **Public site behaviour.**
  - Search, Category filter and sort all run client-side over the snapshot.
  - Search is case-insensitive substring matching that works for Thai text.
  - Routing is hash-based (or otherwise Pages-compatible) so detail views and filter states are linkable without server rewrites.
  - Markdown is rendered with HTML sanitisation.
- **Deployment.** A GitHub Actions workflow on push to the default branch: install, validate data, build the snapshot and the read-only UI, then deploy to GitHub Pages. The repository is public.

## Testing Decisions

- **What a good test is.** Tests exercise the Vault module only through its public interface and assert observable outcomes: returned values, files on disk, git history and remote state. They must not assert internal helpers or call sequences, so the internals can be refactored freely.
- **Single seam: the Vault module.**
  - Each test creates a temp working directory initialised as a real git repo, plus a temp **bare** repo acting as "GitHub", with real `git` commands.
  - Multi-machine and github.com scenarios use a second clone of the bare repo: a non-overlapping edit merges cleanly, and the same Entry edited in both clones yields a conflict result listing that file with the working tree left clean.
  - The About lookup is replaced by a fake (returns text, returns nothing, throws).
- **Behaviours to cover:**
  - URL normalisation and Repo Slug uniqueness.
  - Display Name and Summary defaults.
  - About lookup failure tolerance.
  - URL correction that preserves Added Date and Description and rejects collisions.
  - In-repo path Repo Slugs (branch markers stripped, file paths reduced to their folder), so the same repo with different paths gives distinct Entries.
  - Notion import against a fake source: field mapping, merge rules (earliest Added Date, most recently edited Category, concatenated Descriptions), skip rules, doubled-URL repair, Category creation and fallback, refusal to overwrite existing Entries, and report contents.
  - Category rename cascading to Entries, removal refused while in use, case-insensitive uniqueness.
  - `unsyncedChanges` ignoring non-data files.
  - The generated commit message.
  - Sync success, no-op Sync that still pulls, conflict, and no-remote.
  - `validate` and `buildSnapshot` rejecting bad frontmatter, unknown Category and duplicate slugs.
- **Not covered automatically in v1:** the HTTP layer (thin pass-through) and the React UI. Both are verified manually.
- **Prior art.** None; the repository is empty. These tests set the pattern.

## Out of Scope

- Tags or multiple Categories per Entry.
- Live GitHub data (stars, last commit, language) and any GitHub API use beyond the one-time About lookup.
- Automatic detection of renamed, transferred, archived or deleted repositories (a later "check links" feature).
- Private or hidden Entries, authentication, and multiple curators. The Vault is fully public with a single curator.
- Fetching or storing README contents.
- Interface translation or Thai UI.
- Desktop packaging (Electron/Tauri) and a CLI.
- Editing from the public site.
- Automated UI and HTTP tests.
- Ongoing or two-way sync with Notion. The import is one-time; after it, the Vault is the source of truth for GitHub Entries.
- Importing non-GitHub Notion rows (courses, prompts, Hugging Face papers).

## Further Notes

- The domain vocabulary is defined in `CONTEXT.md`; decisions are in `docs/adr/0001` and `docs/adr/0002`.
- The folder is not yet a git repository and has no GitHub remote. Initialising git and creating the public GitHub repo, then enabling Pages via Actions, are prerequisites. `sync()` must report no-remote clearly until then.
- The unauthenticated GitHub API allows 60 requests per hour, which is plenty for adding Entries one at a time.
