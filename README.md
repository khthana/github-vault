# GitHub Vault

A personal catalogue of GitHub repositories worth remembering, each with the curator's own notes.

**Browse it: <https://khthana.github.io/github-vault/>**

This repository holds both the app and the data:

- **The public site** is read-only. Anyone can search, filter and read the Entries.
- **The local editor** is the same UI with editing turned on. It runs on the curator's machine.
- **Sync** publishes the curator's changes to GitHub, which then rebuilds the site.
- **The MCP server** lets [Claude Code](https://code.claude.com/docs) search and read the Vault from any project, draft new Entries, and fill in old ones.

[CONTEXT.md](CONTEXT.md) defines the project's terms, such as Entry, Category and Repo Slug.

## Set up a machine

You need:

- [Node.js](https://nodejs.org/) 22.12 or newer in the 22 line, or any 24 or 26 release
- [git](https://git-scm.com/), with your name and email configured
- permission to push to the repository, for Sync only. `gh auth login` with the [GitHub CLI](https://cli.github.com/) is one way to sign in.

Then:

```sh
git clone https://github.com/khthana/github-vault.git
cd github-vault
npm ci
npm run dev
```

If PowerShell says that running scripts is disabled, use `npm.cmd` instead of `npm`.

Open the address it prints, normally <http://127.0.0.1:5173>. Press Ctrl+C in the terminal to stop the editor.

To use another port, set `PORT` first: `$env:PORT = 5180; npm run dev` in PowerShell, or `PORT=5180 npm run dev` in other shells.

The editor answers only your own machine, and refuses requests from other websites open in your browser.

## Edit and Sync

Coming back to the editor's window reloads the Vault, so what Claude Code or another program changed in the meantime shows up. A form you have open is left as it is, and saving an edit changes only the fields you changed.

Saving in the editor writes files on your machine and publishes nothing. The button at the top right counts your **Unsynced Changes**. Click it to see them, then press **Sync**.

Sync commits the changed data files, brings in changes made elsewhere, and sends everything to GitHub. Three things to know:

- **Other work is left alone, but commits are not held back.** Uncommitted changes to code are never included. Commits you already made on the branch are sent along with your Unsynced Changes.
- **It never overwrites.** If the same part of an Entry, or of the Category list, changed in two places, Sync stops and names the file. Your version is kept in a local commit. Run `git pull --rebase --autostash`, combine the two versions, finish the rebase, then Sync again. Edits to different parts are combined automatically.
- **Publishing is not instant.** The site changes once the checks on GitHub have passed.

### Tidy up Tags

Press **Tags** at the top of the editor to see every Tag, with how many Entries have it.

- **Rename** changes it on every Entry that has it. If the new name is already in use, the two are merged; the editor says so, and how many Entries that changes, before you confirm. A merge can't be split again, except by editing the Entries.
- **Remove** takes it from every Entry, after asking.

Each changed Entry is an Unsynced Change like any other.

The Entry form suggests Tags already in use. If the weekly refresh has seen the repository, it also suggests its GitHub topics. Nothing is added until you click it.

### Add from a GitHub page

A bookmarklet opens the add form with the URL of the GitHub page you are looking at. To set it up, press **Add Entry** in the editor, open **Add from any GitHub page** at the bottom of the form, and drag the button to your bookmarks bar.

Then click it on a repository's page, or on a folder inside one. It only fills in the URL: nothing is saved until you press **Add Entry**. If the repository is already in the Vault, the form says so and links to the Entry.

- **The editor must be running** (`npm run dev`). Otherwise the new tab can't open the page.
- **Check the URL if you are on another branch.** A folder on a branch with a slash in its name, such as `feature/login`, is misread, because GitHub's address doesn't say where the branch name ends.
- **It belongs to one address.** If you start the editor on another port, drag the button from there again.

## Related Entries

An Entry's own page lists up to five other Entries close to it, each with the reason. The strongest reason comes first:

1. One Description links to the other's repository. To relate two Entries yourself, write a link to one in the Description of the other; it works in both directions.
2. Both are about the same repository, for example two of its folders.
3. They share Tags. A Tag that few Entries have counts for more than a common one.

Sharing only a Category doesn't relate two Entries. Claude Code gets the same list when it reads an Entry.

## GitHub Facts

Each Entry shows its repository's stars, main language, license and last push. The Entry's own page also shows the date they were checked. An Entry you just added has none until the next refresh, and one whose repository GitHub can't find shows only that and, on its own page, the date.

A GitHub Actions workflow refreshes the facts every Monday and publishes the site again. On your machine, the next Sync brings them in. They are kept in `github-facts.json`, which is generated: don't edit it. The refresh never changes your Entries, and Sync never publishes this file.

- **Refresh now:** on GitHub, open **Actions → Refresh GitHub Facts → Run workflow**.
- **If GitHub can't be reached** for a repository, it keeps its previous facts and their date. If that happens for more than a quarter of them, the run fails and writes nothing.
- **If the dates stop moving,** look at that same page. GitHub pauses scheduled workflows in a public repository after a long time without activity, and shows a button there to turn them on again.

### Repositories that need attention

The facts also give each Entry an **Upstream Status**: what became of its repository. An Entry is marked when its repository was **archived** or **renamed**, or when it is **not found on GitHub**: the repository itself, or the folder the Entry is about. A repository that is not found may be deleted, moved or private, because GitHub answers the same for all of these. If several apply, only the most serious is shown: not found, then renamed, then archived.

Tick **Needs attention** above the list to see just these Entries. It works together with search and the other filters, and has a link, [`#/?attention=yes`](https://khthana.github.io/github-vault/#/?attention=yes).

For a renamed repository, press **Update URL** in the editor. It puts the new name in the Entry's URL and keeps everything else, the folder and Added Date included. If the new name already has an Entry, nothing is changed and the editor links to that Entry, so that you can decide which one to keep. The rest is up to you too: nothing is ever changed or deleted automatically.

### Try a refresh first

To see what a refresh would change without writing anything, run `npm run refresh:dry-run`. Without a token, GitHub allows 60 requests an hour, which is too few for a Vault of more than about 60 Entries. Set `GITHUB_TOKEN` first; a token with no permissions is enough. `npm run refresh`, which writes the file, runs only in the workflow: a copy made on your machine would get in the way of Sync.

## Use the Vault from Claude Code

Register the MCP server once and it works in every project on your machine. In this repository's folder, after `npm ci`, run:

```sh
claude mcp add --scope user github-vault -- node "$PWD/src/mcp/start.mjs"
```

This works in PowerShell, Git Bash, and macOS and Linux shells, but not in the older Command Prompt. New Claude Code sessions can then answer questions such as "what have I saved about agent memory?", and check the Vault by themselves when you ask for a recommendation. The editor doesn't need to be running.

Claude reads the files on your machine, Unsynced Changes included. It can search, read, add and edit Entries, and Sync the ones you agree to publish. It can't delete an Entry, manage Categories, or rename or remove a Tag on all Entries.

- **Check it:** `claude mcp get github-vault`
- **Remove it:** `claude mcp remove --scope user github-vault`
- **If you move this folder,** remove it and register it again.

### Draft an Entry

In Claude Code, or the **Code** tab of the Claude Desktop app, type `/mcp__github-vault__draft_entry` followed by a GitHub URL, of a repository or of a folder in one. Claude reads the README (for a folder, the folder's own README or `SKILL.md` if it has one), drafts every field, and shows you the draft. It saves only after you approve, as an Unsynced Change, and then asks whether to Sync it.

- **How it writes** is set in [`src/mcp/prompts.ts`](src/mcp/prompts.ts): formal Thai prose of about 3,000 to 6,000 characters, with sections that depend on whether the repository is a tool, a list or a skill. It links only to other Entries in the Vault. Start a new Claude session after changing it.
- **If no Category fits,** Claude says so and doesn't save until you choose one or add a new one in the editor. After adding one, Sync in the editor too. New Tags need no such step: the draft marks them as new.
- **Sync publishes only what you agreed to.** If there is any other Unsynced Change, or a local commit with other files, nothing is published and Claude shows you what it was. Sync in the editor instead, which publishes everything.
- **Don't auto-allow the tools `add_entry`, `edit_entry`, `fill_empty_fields` and `sync`.** Waiting for your approval is an instruction to Claude, not something the server can enforce. Claude Code's own permission prompt is the real safeguard.
- **GitHub allows 60 requests an hour** without a token, and a draft takes two to four. To raise that, set `GITHUB_TOKEN` in the environment you start Claude Code from. A token with no permissions is enough for public repositories.

### Fill the Gaps in old Entries

Type `/mcp__github-vault__fill_gaps` to go through the Entries that have no Summary, Description or Tags. Claude shows a batch of proposals and waits. Approve them all, correct some, or turn some down; it saves what you approved and shows the next batch.

- **One kind at a time:** add `summary`, `description` or `tags` after the command.
- **Nothing you wrote is replaced.** The tool it saves with, `fill_empty_fields`, refuses a field that already has something in it.
- **Stop whenever you like.** What you approved is saved, as Unsynced Changes. Run the command again later to go on with what is still missing, what you turned down included.
- **Tags come from your own text.** GitHub is asked only about Entries without a Summary or Description, which are drafted from the README. Those lookups count towards the limit above.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local editor |
| `npm run validate` | Checks every data file and lists what is wrong |
| `npm test` | Runs the tests |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run build:site` | Builds the public site into `dist/site` |
| `npm run refresh:dry-run` | Asks GitHub about every repository and prints what a refresh would change |
| `npm run refresh` | Refreshes the GitHub Facts. It runs only in the weekly workflow. |
| `npm run import:notion` | Imports Entries from the curator's Notion. This was a one-time step and is already done. |

## How the data is stored

Each Entry is one Markdown file in [`entries/`](entries). The Categories are listed in [`categories.yml`](categories.yml). The GitHub Facts are generated, in `github-facts.json`.

```markdown
---
url: "https://github.com/facebook/react"
displayName: "React"
category: "AI-Coding"
tags:
  - "ui"
  - "web-framework"
summary: "One line shown in the list"
addedDate: "2026-12-27"
---

The Description, in Markdown.
```

### Edit by hand on github.com

You can change these files directly on GitHub when you are away from your machine. Follow these rules:

- **`url`** is the full address, starting with `https://github.com/`. For a folder inside a repository, copy it from the browser with the branch in it: `https://github.com/owner/repo/tree/main/plugins/playground`.
- **File name:** the Repo Slug in lowercase, with `/` written as `__`. The Repo Slug is `owner/repo`, plus the folder's path if there is one, without the branch. The examples above are `facebook__react.md` and `owner__repo__plugins__playground.md`.
- **Keep the double quotes** around every value, each Tag included. Without them, a `#` or a number can be read as something else and silently change your text.
- **`category`** must be one of the names in `categories.yml`.
- **`tags`** is a list with one Tag per line. Write each in lowercase with hyphens for spaces, without a `#`, at most 40 characters and only once. Leave the whole field out if there are none.
- **`addedDate`** is a real date, written `YYYY-MM-DD`.
- **All other fields are required.** Only `summary` may be empty.
- **No two Entries share a Repo Slug.**

If a file breaks a rule, nothing is published and the site stays as it was. The failed run under the repository's **Actions** tab names the file and the problem. Fix it and the next run publishes. On your machine, `npm run validate` reports the same problems.

Sync brings your changes from github.com back to your machine.

## How the site is published

Every push and pull request is checked: the data, the types and the tests. On the `main` branch, when all of them pass, the site is built and published to GitHub Pages.

The site has an Atom feed of the 50 newest Entries by Added Date, at `feed.xml` under the site's address. Feed readers also find it from the site's address alone. The feed and the preview image shown with a shared link need the site's full address. The workflow passes it in as `VAULT_SITE_URL`; a site you build on your machine without it has neither.

A new copy of this repository needs one setting, once: **Settings → Pages → Source: GitHub Actions**.

## Why it works this way

- [ADR-0001](docs/adr/0001-git-as-backend-static-pages-reader.md): git is the backend, and GitHub Pages is a read-only reader
- [ADR-0002](docs/adr/0002-one-markdown-file-per-entry.md): one Markdown file per Entry
- [ADR-0003](docs/adr/0003-claude-drafts-the-curator-approves.md): Claude drafts, the curator approves
- [ADR-0004](docs/adr/0004-github-facts-have-their-own-writer.md): GitHub Facts have their own writer
